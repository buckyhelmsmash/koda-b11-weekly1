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
- Each attempt shows a spinner for at least 300ms before the result. The wait is 300ms on the first attempt and grows by 200ms per attempt.

```text
⠹ Printing receipt
========================================
          RECEIPT NOT PRINTED
Attempt 1 failed. The printer ink is empty.
========================================
```

A failed print never loses the order, because the order is saved before the first attempt.

## Flowchart

```mermaid
flowchart TD
    A([Start]) --> S[Fetch menu from GitHub]
    S -->|request fails| T{Print load error}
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
    D -->|other input| D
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

### Menu data

The menu is stored in `menu.json`, shaped like a web API response. The item array sits in `data`, with `status` and `message` at the top and the counts in `meta`.

```js
{ id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 }
```

The menu has 90 items in 8 categories. The IDs run from 1 to 91 and skip 55. The program never changes this array.

`app.fetchMenu()` loads `menu.json` from GitHub with `fetch`, using the raw URL of a pinned commit. It checks `response.ok`, throws `Request failed with status <code>` when the request fails, and returns `body.data`. `start()` runs it once before the main menu appears and stores the result in `app.menu`. If the request fails, the app prints `[!] Could not load the menu` and stops. The app needs an internet connection to start.

`app.buildCategories()` fills `app.categories` from `app.menu` with `forEach` and `includes`, so each category name appears once in menu order. `start()` runs it right after the fetch.

### The my object

`my` holds the self made helpers. It is a homemade copy of built-in tools and small utilities that do not belong to the ordering flow.

| Method                                          | Purpose                                                                                                                                                 |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trim(text)`                                    | Removes spaces from both ends of a string. It throws a `TypeError` when the input is not a string.                                                      |
| `each(list, callback)`                          | Calls `callback(item, index)` for every item in a list.                                                                                                 |
| `printGacha(lines, attempt)`                    | Prints the receipt lines, or throws an `Error` when the "ink is empty". It fails 80% of the time on attempts 1 to 3 and always succeeds from attempt 4. |
| `sleep(ms)`                                     | Returns a Promise that resolves after `ms` milliseconds, using `setTimeout`.                                                                            |
| `showLoading(message, durationMs, spinnerName)` | Shows a spinner for `durationMs` and clears the line when done. It redraws at the interval of the spinner from `cli-spinners` and defaults to `dots`.   |

### The app object

`app` holds the state and every action of the app. The state is the cart, the transaction list, the pending message, and the `backToMain` flag. The last line of the file calls `app.start()`.

| Property or method                 | Purpose                                                                                                                                                                       |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cart`                             | The items the customer wants right now. Each entry has `id`, `name`, `price`, and `qty`.                                                                                      |
| `transactions`                     | The list of paid orders.                                                                                                                                                      |
| `message`                          | A pending status line, such as `[+] Added 2x Tamago Sushi to cart.`                                                                                                           |
| `backToMain`                       | A flag that tells `showCategories` to return as soon as the item screen ends, so "Back to Main Menu" jumps to the main menu in one step.                                      |
| `menu`                             | The item array loaded from `menu.json` by `fetchMenu()`.                                                                                                                      |
| `categories`                       | The unique category names, built from `menu` by `buildCategories()`.                                                                                                          |
| `printHeader()`                    | Prints the banner at the top of the main menu and the category list.                                                                                                          |
| `clearScreen()`                    | Writes the ANSI escape codes `\x1b[2J\x1b[3J\x1b[H`, which erase the screen and scrollback and move the cursor to the top. It does nothing when the output is not a terminal. |
| `showMessage()`                    | Prints `message` if it is set, then empties it so it shows only once.                                                                                                         |
| `formatRupiah(amount)`             | Turns `19800` into `Rp 19.800` using the Indonesian number format.                                                                                                            |
| `isValidCartItem(item)`            | Checks each field type of a cart item with `typeof`.                                                                                                                          |
| `getCartTotal()`                   | Sums `price * qty` over the cart with a `for` loop.                                                                                                                           |
| `buildCategories()`                | Fills `categories` from `menu`, so each category name appears once in menu order.                                                                                             |
| `fetchMenu()`                      | Loads `menu.json` from GitHub with `fetch` and returns the item array.                                                                                                        |
| `start()`                          | Loads the menu, then shows the main menu and runs the action of the chosen option.                                                                                            |
| `showCategories()`                 | Shows the category list and opens the item screen.                                                                                                                            |
| `showItemsByCategory(category)`    | Draws the items of one category and asks for a quantity when an item is picked.                                                                                               |
| `askQuantityAndAdd(itemId, items)` | Asks for a quantity with a number prompt and adds the item to the cart.                                                                                                       |
| `addToCart(item, qty)`             | Adds to the quantity of an item already in the cart, or pushes a new entry.                                                                                                   |
| `showCart()`                       | Draws the cart and handles checkout, remove item, and clear cart.                                                                                                             |
| `removeItemFromCart()`             | Shows a list of cart items and removes the chosen one. "Cancel" leaves the cart unchanged.                                                                                    |
| `validateCart()`                   | Returns a Promise that rejects when a cart item is not valid.                                                                                                                 |
| `printReceipt(lines)`              | Runs the print attempts, shows the loading bar, and retries on failure.                                                                                                       |
| `checkout(total)`                  | Asks for the customer name, saves the transaction, and prints the receipt.                                                                                                    |
| `showTransactionHistory()`         | Draws the list of paid orders.                                                                                                                                                |
