# Ichiban Sushi CLI

A command line ordering app for an Ichiban Sushi menu. You browse the menu by category, add items to a cart, check out under a customer name, and review the orders from the current session.

## Run

Requirements:

- Node.js 18 or newer..
- An internet connection, because the menu is loaded from GitHub when the app starts.

No packages need to be installed. The app uses only Node.js built-in modules.

```sh
node index.js
```

## Screens

| Menu option               | What it does                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| 1. Menu List per Category | Lists the 8 categories. Pick one to see its items, then enter an item ID and a quantity.          |
| 2. View Cart & Checkout   | Shows the cart with subtotals and a total. You can check out, remove one item, or clear the cart. |
| 3. Transaction History    | Lists every order paid since the program started.                                                 |
| 0. Exit                   | Prints a goodbye message and quits.                                                               |

## Navigation keys

Every sub menu prints its navigation keys under the options. The keys are case insensitive.

| Key | Where                | What it does                             |
| --- | -------------------- | ---------------------------------------- |
| `b` | Every sub menu       | Goes back to the previous menu.          |
| `m` | Every sub menu       | Goes back to the main menu.              |
| `c` | Quantity prompt      | Cancels adding the item.                 |
| `c` | Customer name prompt | Cancels the checkout and keeps the cart. |

The `b` and `m` keys do not clash with item IDs. Item IDs are numbers, so the item screen treats `8` as an item and `b` as a command.

> [!NOTE]
> The cart and the transaction history live in memory. Closing the program erases both.

## Receipt printing

A checkout saves the order first, then prints the receipt. The printer is a game of chance.

- The first 3 attempts each succeed 20% of the time.
- The 4th attempt always succeeds.
- A failed attempt shows the order ID and the attempt number, then asks you to press Enter to retry.
- Each attempt shows a loading bar before the result. The wait is 300ms on the first attempt and grows by 200ms per attempt.

```text
Printing receipt [##########----------]
          RECEIPT NOT PRINTED
Order ID : TRX-57932
Attempt 1 failed. The printer ink is empty.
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
    B -->|1| C[Category list]
    B -->|2| D[Cart]
    B -->|3| E[Transaction history]
    B -->|0| X([Exit])
    B -->|other input| B

    C -->|b or m| B
    C -->|valid number| F[Item list]
    C -->|invalid number| C

    F -->|b| C
    F -->|m| B
    F -->|unknown item ID| F
    F -->|valid item ID| G[Quantity prompt]
    G -->|c| F
    G -->|not a positive number| F
    G -->|valid quantity| H[Add to cart]
    H --> F

    D -->|cart is empty| B
    D -->|b or m| B
    D -->|1| I[Customer name prompt]
    D -->|2| J[Item number prompt]
    D -->|3| K[Clear cart]
    D -->|other input| D
    J --> D
    K --> B

    I -->|c| D
    I -->|name| L[Save transaction and empty cart]
    L --> M{Print attempt}
    M -->|attempt 1 to 3| N{20% chance}
    N -->|success| P[Print receipt]
    N -->|fail| Q[Show attempt number, wait for Enter]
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

| Method                       | Purpose                                                                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trim(text)`                 | Removes spaces from both ends of a string. It throws a `TypeError` when the input is not a string.                                                      |
| `each(list, callback)`       | Calls `callback(item, index)` for every item in a list.                                                                                                 |
| `printGacha(lines, attempt)` | Prints the receipt lines, or throws an `Error` when the "ink is empty". It fails 80% of the time on attempts 1 to 3 and always succeeds from attempt 4. |
| `sleep(ms)`                  | Returns a Promise that resolves after `ms` milliseconds, using `setTimeout`.                                                                            |
| `showLoading(durationMs)`    | Draws a 20 character loading bar for `durationMs` and clears the line when done. It redraws every 50ms with a carriage return `\r`.                     |

### The app object

`app` holds the state and every action of the app. The state is the cart, the transaction list, the pending message, and the `backToMain` flag. The last line of the file calls `app.start()`.

| Property or method              | Purpose                                                                                                                                                                       |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cart`                          | The items the customer wants right now. Each entry has `id`, `name`, `price`, and `qty`.                                                                                      |
| `transactions`                  | The list of paid orders.                                                                                                                                                      |
| `message`                       | A pending status line, such as `[+] Added 2x Tamago Sushi to cart.`                                                                                                           |
| `backToMain`                    | A flag that tells `showCategories` to return as soon as the item screen ends, so `m` jumps to the main menu in one step.                                                      |
| `menu`                          | The item array loaded from `menu.json` by `fetchMenu()`.                                                                                                                      |
| `categories`                    | The unique category names, built from `menu` by `buildCategories()`.                                                                                                          |
| `ask(question)`                 | Prints a question and returns a Promise with the typed answer, already passed through `my.trim`. Callers use `await`.                                                         |
| `clearScreen()`                 | Writes the ANSI escape codes `\x1b[2J\x1b[3J\x1b[H`, which erase the screen and scrollback and move the cursor to the top. It does nothing when the output is not a terminal. |
| `showMessage()`                 | Prints `message` if it is set, then empties it so it shows only once.                                                                                                         |
| `formatRupiah(amount)`          | Turns `19800` into `Rp 19.800` using the Indonesian number format.                                                                                                            |
| `isValidCartItem(item)`         | Checks each field type of a cart item with `typeof`.                                                                                                                          |
| `getCartTotal()`                | Sums `price * qty` over the cart with a `for` loop.                                                                                                                           |
| `showNavigation(...options)`    | Prints a divider, then each navigation line. The rest parameter collects the lines.                                                                                           |
| `buildCategories()`             | Fills `categories` from `menu`, so each category name appears once in menu order.                                                                                             |
| `fetchMenu()`                   | Loads `menu.json` from GitHub with `fetch` and returns the item array.                                                                                                        |
| `start()`                       | Loads the menu, then draws the main menu and runs the `switch` on the chosen option.                                                                                          |
| `showCategories()`              | Draws the category list and opens the item screen.                                                                                                                            |
| `showItemsByCategory(category)` | Draws the items of one category, validates the item ID and quantity, and adds to the cart.                                                                                    |
| `addToCart(item, qty)`          | Adds to the quantity of an item already in the cart, or pushes a new entry.                                                                                                   |
| `showCart()`                    | Draws the cart and handles checkout, remove item, and clear cart.                                                                                                             |
| `validateCart()`                | Returns a Promise that rejects when a cart item is not valid.                                                                                                                 |
| `printReceipt(transaction)`     | Runs the print attempts, shows the loading bar, and retries on failure.                                                                                                       |
| `checkout(total)`               | Asks for the customer name, saves the transaction, and prints the receipt.                                                                                                    |
| `showTransactionHistory()`      | Draws the list of paid orders.                                                                                                                                                |
