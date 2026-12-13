# Ichiban Sushi CLI

A command line ordering app for an Ichiban Sushi menu. You browse the menu by category, add items to a cart, check out under a customer name, and review the orders from the current session.

## Run

Requirements:

- Node.js 18 or newer.
- An internet connection, because the menu is loaded from GitHub when the app starts.

Install the dependencies once, then start the app.

```sh
npm install
node index.js
```

On start, the app shows a spinner while it fetches the menu. When the menu is loaded, it prints `[+] Menu loaded successfully.` and opens the main menu after 500ms. If the request fails, it prints `[!] Could not load the menu` with the error message and stops.

## Controls

The app uses [Inquirer](https://github.com/SBoudrias/Inquirer.js) for its prompts, so there are no numbers to type.

| Key             | What it does                             |
| --------------- | ---------------------------------------- |
| `Up` and `Down` | Moves the highlight through the options. |
| `Enter`         | Picks the highlighted option.            |
| `0` to `9`      | Types a quantity or a customer name.     |
| `Ctrl+C`        | Quits the app at any prompt.             |

Each list ends with a back option, such as "Back to Categories" or "Back to Main Menu". Move the highlight to it and press Enter.

## Screens

| Screen              | What it does                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| Main menu           | Picks between the menu, the cart, the transaction history, and exit.                              |
| Category list       | Lists the 8 categories. Pick one to see its items.                                                |
| Item list           | Lists the items of one category with their prices. Pick one, then type a quantity of 1 or more.   |
| Cart                | Shows the cart with subtotals and a total. You can check out, remove one item, or clear the cart. |
| Transaction history | Lists every order paid since the program started.                                                 |

The quantity prompt rejects empty input, zero, negative numbers, and decimals.

> [!NOTE]
> The cart and the transaction history live in memory. Closing the program erases both.

## Receipt printing

A checkout saves the order first, then prints the receipt. The printer is a game of chance.

- The first 3 attempts each succeed 20% of the time.
- The 4th attempt always succeeds.
- A failed attempt shows a failure box and asks you to press Enter to retry.
- Each attempt shows a spinner before the result. The wait is 300ms on the first attempt and grows by 200ms per attempt.

```text
⠹ Printing receipt
========================================
          RECEIPT NOT PRINTED
Attempt 1 failed. The printer ink is empty.
========================================
```

A failed print never loses the order, because the order is saved before the first attempt.

## Project structure

The app is a screen router. Each screen is a function that draws itself, asks for input, and returns the name of the next screen. A small loop in `index.js` calls the next screen until the user exits.

```
index.js              router loop and menu loading
src/
  state/
    index.js          shared state: menu, categories, cart, transactions
    menu.js           loadMenu, builds the category list
    cart.js           cart rules: total, validation, add, remove, clear
    transaction.js    saveTransaction
  screens/
    main.js           main menu
    categories.js     category list
    items.js          item list and quantity prompt
    cart.js           cart screen and remove item screen
    checkout.js       customer name prompt and checkout flow
    receipt.js        receipt printing with retries
    history.js        transaction history
  utils/
    my.js             homemade helpers
    format.js         formatRupiah
    terminal.js       clearScreen, printHeader
```

### Screen contract

Every screen has the same shape. It receives the data from the previous screen and returns the next screen with its data.

```js
export async function categoriesScreen(data) {
  const category = await select({ ... });
  return { screen: "items", data: { category } };
}
```

The router loop in `index.js`:

```js
let next = { screen: "main", data: {}, message: "" };

while (next.screen !== "exit") {
  next = await screens[next.screen]({ ...next.data, message: next.message });
}
```

The router merges the returned message into the data it hands to the next screen, so a screen only receives what the previous screen chose to pass on.

### Passing data between screens

| Data               | How it travels | Why                                         |
| ------------------ | -------------- | ------------------------------------------- |
| Menu, categories   | Shared state   | Loaded once, read by many screens           |
| Cart, transactions | Shared state   | Changed by several screens, read by several |
| Selected category  | Return value   | Only the next screen needs it               |
| Status message     | Return value   | One time, goes to exactly one screen        |

A status message such as `[+] Added 2x Tamago Sushi to cart.` rides along in the return value, so it prints once and is gone on the next screen.

### State files

`src/state/index.js` exports one object that every file imports. Screens change the cart or transactions through the functions in `cart.js` and `transaction.js`, which import the same object.

| File             | Function                       | Purpose                                                                    |
| ---------------- | ------------------------------ | -------------------------------------------------------------------------- |
| `menu.js`        | `loadMenu()`                   | Fetches `menu.json` from GitHub, fills `state.menu` and `state.categories` |
| `cart.js`        | `getCartTotal()`               | Sums `price * qty` over the cart with a `for` loop                         |
| `cart.js`        | `addToCart(item, qty)`         | Adds to the quantity of an item already in the cart, or pushes a new entry |
| `cart.js`        | `removeCartItemAt(index)`      | Removes the cart item at that index and returns it                         |
| `cart.js`        | `clearCart()`                  | Empties the cart                                                           |
| `cart.js`        | `validateCart()`               | Returns a Promise that rejects when a cart item is not valid               |
| `transaction.js` | `saveTransaction(name, total)` | Builds the transaction, pushes it to `state.transactions`, returns it      |
| `cart.js`        | `isValidCartItem(item)`        | Checks each field type of a cart item with `typeof`                        |

### The my object

`my` lives in `src/utils/my.js` and holds the self made helpers.

| Method                                          | Purpose                                                                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trim(text)`                                    | Removes spaces from both ends of a string. It throws a `TypeError` when the input is not a string.                                                      |
| `each(list, callback)`                          | Calls `callback(item, index)` for every item in a list.                                                                                                 |
| `printGacha(lines, attempt)`                    | Prints the receipt lines, or throws an `Error` when the "ink is empty". It fails 80% of the time on attempts 1 to 3 and always succeeds from attempt 4. |
| `sleep(ms)`                                     | Returns a Promise that resolves after `ms` milliseconds, using `setTimeout`.                                                                            |
| `showLoading(message, durationMs, spinnerName)` | Shows a spinner for `durationMs` and clears the line when done. It redraws at the interval of the spinner from `cli-spinners` and defaults to `dots`.   |

### Menu data

The menu is stored in `menu.json`, shaped like a web API response. The item array sits in `data`, with `status` and `message` at the top and the counts in `meta`.

```js
{ id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 }
```

The menu has 90 items in 8 categories. The IDs run from 1 to 91 and skip 55. The program never changes this array.

`loadMenu()` loads `menu.json` from GitHub with `fetch`, using the raw URL of a pinned commit. It checks `response.ok`, throws `Request failed with status <code>` when the request fails, and stores `body.data` in `state.menu`. It then fills `state.categories` with `forEach` and `includes`, so each category name appears once in menu order.

## Flowchart

```mermaid
flowchart TD
    A([Start]) --> S[Fetch menu from GitHub]
    S -->|request fails| T[Print load error]
    T --> X([Exit])
    S -->|request ok| U[Build categories]
    U --> B[Main menu]
    B -->|menu| C[Category list]
    B -->|cart| D[Cart]
    B -->|history| E[Transaction history]
    B -->|exit| X

    C -->|Back to Main Menu| B
    C -->|category| F[Item list]
    F -->|Back to Categories| C
    F -->|Back to Main Menu| B
    F -->|item| G[Quantity prompt]
    G -->|invalid quantity| G
    G -->|valid quantity| H[Add to cart]
    H --> F

    D -->|cart is empty| B
    D -->|Back to Main Menu| B
    D -->|Checkout| I[Customer name prompt]
    D -->|Remove Item| J[Remove item list]
    D -->|Clear Cart| K[Empty the cart]
    J --> D
    K --> B

    I -->|C| D
    I -->|name| L[Save transaction and empty cart]
    L --> M{Print attempt}
    M -->|attempt 1 to 3| N{20% chance}
    N -->|success| P[Print receipt]
    N -->|fail| Q[Show failure box, wait for Enter]
    Q --> M
    M -->|attempt 4 or later| P
    P --> R[Wait for Enter]
    R --> B
```
