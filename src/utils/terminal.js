export function clearScreen() {
  if (process.stdout.isTTY) {
    process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
  }
}

export function printHeader() {
  console.log("\n========================================");
  console.log("       🍣 ICHIBAN SUSHI CLI 🍣          ");
  console.log("========================================");
}
