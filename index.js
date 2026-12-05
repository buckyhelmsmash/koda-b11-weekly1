const readline = require("readline");

const ichibanSushiMenu = [

  { id: 1, name: "Tamago Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 2, name: "Kani Sushi", category: "Nigiri & Inari", price: 19800 },
  { id: 3, name: "Tobiko Sushi", category: "Nigiri & Inari", price: 28600 },
  { id: 4, name: "Corn Mayo Inari", category: "Nigiri & Inari", price: 28600 },
  { id: 5, name: "Chuka Wakame Sushi", category: "Nigiri & Inari", price: 33000 },
  { id: 6, name: "Japanese Salad Inari", category: "Nigiri & Inari", price: 34100 },
  { id: 7, name: "Roasted Salmon Sushi", category: "Nigiri & Inari", price: 38500 },


  { id: 8, name: "Tekka Maki", category: "Sushi Rolls", price: 36300 },
  { id: 9, name: "Fish Cake Roll", category: "Sushi Rolls", price: 38500 },
  { id: 10, name: "Chicken Mentai Roll", category: "Sushi Rolls", price: 38500 },
  { id: 11, name: "Dory Mentai Roll", category: "Sushi Rolls", price: 38500 },
  { id: 12, name: "Spicy Chicken Roll", category: "Sushi Rolls", price: 39600 },
  { id: 13, name: "Tuna Mentai Roll", category: "Sushi Rolls", price: 39600 },
  { id: 14, name: "Katsu Spicy Cheese Roll", category: "Sushi Rolls", price: 39600 },
  { id: 15, name: "Dory Spicy Cheese Roll", category: "Sushi Rolls", price: 39600 },
  { id: 16, name: "Katsu Roll", category: "Sushi Rolls", price: 40700 },
  { id: 17, name: "Spicy Namazu Kani Mayo Roll", category: "Sushi Rolls", price: 41800 },
  { id: 18, name: "Spicy Creamy Namazu Roll", category: "Sushi Rolls", price: 41800 },
  { id: 19, name: "Salmon Skin Roll", category: "Sushi Rolls", price: 47300 },
  { id: 20, name: "Salmon Roll", category: "Sushi Rolls", price: 48400 },
  { id: 21, name: "Top Gun Roll", category: "Sushi Rolls", price: 48400 },
  { id: 22, name: "Beef Teriyaki Fried Roll", category: "Sushi Rolls", price: 49500 },
  { id: 23, name: "California Roll", category: "Sushi Rolls", price: 53900 },
  { id: 24, name: "Beef Volcano Roll", category: "Sushi Rolls", price: 55000 },
  { id: 25, name: "Volcano Roll", category: "Sushi Rolls", price: 56100 },
  { id: 26, name: "Tuna Tartar Roll", category: "Sushi Rolls", price: 56100 },
  { id: 27, name: "Deep Fried Roll", category: "Sushi Rolls", price: 59400 },
  { id: 28, name: "Unagi Dragon Ball Roll", category: "Sushi Rolls", price: 62700 },
  { id: 29, name: "Salmon Kani Mayo Roll", category: "Sushi Rolls", price: 63800 },
  { id: 30, name: "Spicy Creamy Salmon Volcano Roll", category: "Sushi Rolls", price: 64900 },
  { id: 31, name: "Pizza Sushi Sausage Chicken Crunch", category: "Sushi Rolls", price: 67000 },


  { id: 32, name: "Sushi Attack Ichikuma", category: "Platters & Bundles", price: 66000 },
  { id: 33, name: "Sushi Attack Ichimura", category: "Platters & Bundles", price: 66000 },
  { id: 34, name: "Sushi Attack Nimura", category: "Platters & Bundles", price: 66000 },
  { id: 35, name: "Sushi Attack Ganbatte", category: "Platters & Bundles", price: 77000 },
  { id: 36, name: "Sushi Platter Ookiikuma 88K", category: "Platters & Bundles", price: 97000 },
  { id: 37, name: "Sushi Platter Ookiikuma Ebi", category: "Platters & Bundles", price: 99000 },
  { id: 38, name: "Sushi Platter Ookiikuma 99K", category: "Platters & Bundles", price: 109000 },
  { id: 39, name: "Sushi Platter Ookiikuma Salmon", category: "Platters & Bundles", price: 163900 },
  { id: 40, name: "Sushi Cake (Hampers)", category: "Platters & Bundles", price: 275000 },


  { id: 41, name: "Spicy Dry Ramen", category: "Ramen", price: 40700 },
  { id: 42, name: "Chicken Katsu Ramen", category: "Ramen", price: 44000 },
  { id: 43, name: "Chicken Katsu Hotplate Ramen", category: "Ramen", price: 44000 },
  { id: 44, name: "Chicken Teriyaki Ramen", category: "Ramen", price: 44000 },
  { id: 45, name: "Beef Dry Ramen", category: "Ramen", price: 44000 },
  { id: 46, name: "Beef Hotplate Ramen", category: "Ramen", price: 48400 },
  { id: 47, name: "Beef Teriyaki Ramen", category: "Ramen", price: 48400 },
  { id: 48, name: "Spicy Ramen", category: "Ramen", price: 53900 },
  { id: 49, name: "Spicy Beef Ramen With Tori Paitan", category: "Ramen", price: 53900 },
  { id: 50, name: "Chicken Curry Paitan Ramen", category: "Ramen", price: 53900 },
  { id: 51, name: "Beef Paitan Ramen", category: "Ramen", price: 53900 },


  { id: 52, name: "Ichi Mentai Don", category: "Donburi", price: 36300 },
  { id: 53, name: "Karaage Mentai Donburi", category: "Donburi", price: 36300 },
  { id: 54, name: "Omelette Curry Donburi", category: "Donburi", price: 36300 },
  { id: 56, name: "Chicken Teriyaki Donburi", category: "Donburi", price: 38500 },
  { id: 57, name: "Chicken Katsu Donburi", category: "Donburi", price: 38500 },
  { id: 58, name: "Chicken Katsu Toji Donburi", category: "Donburi", price: 38500 },
  { id: 59, name: "Chicken Katsu Curry Donburi", category: "Donburi", price: 42900 },
  { id: 60, name: "Hokkaido Dory Donburi", category: "Donburi", price: 44000 },
  { id: 61, name: "Hokkaido Chicken Donburi", category: "Donburi", price: 44000 },
  { id: 62, name: "Gyu Toji Donburi", category: "Donburi", price: 45100 },
  { id: 63, name: "Namazu Donburi", category: "Donburi", price: 45100 },
  { id: 64, name: "Hokkaido Beef Donburi", category: "Donburi", price: 48400 },


  { id: 65, name: "Chicken Yakiniku Bento", category: "Bento Sets", price: 44000 },
  { id: 66, name: "Chicken Katsu Curry Bento", category: "Bento Sets", price: 48400 },
  { id: 67, name: "Beef Teriyaki Bento", category: "Bento Sets", price: 53900 },
  { id: 68, name: "Salmon Yakiniku Bento", category: "Bento Sets", price: 56100 },


  { id: 69, name: "Skin Gyoza (Ori)", category: "Sides & Appetizers", price: 14300 },
  { id: 70, name: "Miso Soup", category: "Sides & Appetizers", price: 14300 },
  { id: 71, name: "Skin Gyoza (Nori)", category: "Sides & Appetizers", price: 17600 },
  { id: 72, name: "Skin Gyoza (Spicy)", category: "Sides & Appetizers", price: 17600 },
  { id: 73, name: "Gyoza Spicy Soup", category: "Sides & Appetizers", price: 20900 },
  { id: 74, name: "Crispy Spicy Crab Stick", category: "Sides & Appetizers", price: 28600 },
  { id: 75, name: "Agedashi Tofu", category: "Sides & Appetizers", price: 29700 },
  { id: 76, name: "Takoyaki Ori", category: "Sides & Appetizers", price: 30800 },
  { id: 77, name: "Spicy Tori Karaage", category: "Sides & Appetizers", price: 36300 },
  { id: 78, name: "Spicy Gyoza", category: "Sides & Appetizers", price: 36300 },
  { id: 79, name: "Wakame Salad", category: "Sides & Appetizers", price: 37400 },
  { id: 80, name: "Gyoza Fried", category: "Sides & Appetizers", price: 39600 },
  { id: 81, name: "Gyoza Steamed", category: "Sides & Appetizers", price: 39600 },
  { id: 82, name: "Ebi Tempura", category: "Sides & Appetizers", price: 50600 },
  { id: 83, name: "Tempura Moriawase", category: "Sides & Appetizers", price: 51700 },


  { id: 84, name: "Ocha", category: "Beverages", price: 11000 },
  { id: 85, name: "Air Mineral (330 ml)", category: "Beverages", price: 12100 },
  { id: 86, name: "Tehbotol Sosro Kotak", category: "Beverages", price: 13200 },
  { id: 87, name: "Lemon Tea", category: "Beverages", price: 15400 },
  { id: 88, name: "Lemonade", category: "Beverages", price: 15400 },
  { id: 89, name: "Orange Juice", category: "Beverages", price: 15400 },
  { id: 90, name: "Blackcurrant", category: "Beverages", price: 15400 },
  { id: 91, name: "Milo", category: "Beverages", price: 16500 },
];

const categories = []
ichibanSushiMenu.forEach(menu => {
  if (!categories.includes(menu.category)) {
    categories.push(menu.category)
  }
})

let cart = []
let trasaction = []
let message = ""

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const ask = (question) => new Promise(resolve => rl.question(question, answer => resolve(answer.trim())))

const clearScreen = () => {
  if(process.stdout.isTTY) process.stdout.write("\x1b[2J\x1b[3J\x1b[H")
}

const showMessage = () => {
  if (message) {
    console.log(`\n${message}`)
    message = ''
  }
}

const start = async () => {
  clearScreen()
  console.log("\n========================================")
  console.log("       🍣 ICHIBAN SUSHI CLI 🍣          ")
  console.log("========================================")
  console.log("1. Menu List per Category")
  console.log("2. View Cart & Checkout")
  console.log("3. Transaction History")
  console.log("0. Exit")
  console.log("----------------------------------------")
  showMessage()

  const choice = await ask("Select Option (number): ")
  switch (choice) {
    case "0":
      console.log("\nArigatou gozaimasu! Goodbye!")
      rl.close()
    case "1":
      console.log(categories)
    default:
      message = "Invalide Option. Please choose the Option Number 0-3 !!!"
  }
}

start()
