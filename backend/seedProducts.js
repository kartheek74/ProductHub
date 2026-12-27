
const mongoose = require("mongoose");
const Product = require("./models/Product");

const sampleProducts = [
  { name: "Dell Inspiron Laptop", price: 55000, description: "15-inch laptop with 16GB RAM", category: "Electronics" },
  { name: "Samsung Monitor", price: 12000, description: "24-inch Full HD monitor", category: "Electronics" },
  { name: "iPhone 16", price: 75000, description: "Apple smartphone", category: "Electronics" },
  { name: "Samsung Galaxy Tablet", price: 28000, description: "Android tablet", category: "Electronics" },
  { name: "LG Smart TV", price: 42000, description: "43-inch 4K smart television", category: "Electronics" },

  { name: "Logitech Keyboard", price: 1500, description: "Wireless keyboard", category: "Accessories" },
  { name: "HP Wireless Mouse", price: 800, description: "Ergonomic wireless mouse", category: "Accessories" },
  { name: "Sony Headphones", price: 3500, description: "Noise cancelling headphones", category: "Accessories" },
  { name: "Logitech Webcam", price: 2500, description: "Full HD webcam", category: "Accessories" },
  { name: "USB-C Hub", price: 1800, description: "Multi-port USB-C adapter", category: "Accessories" },

  { name: "Office Chair", price: 6500, description: "Adjustable ergonomic chair", category: "Furniture" },
  { name: "Study Table", price: 4500, description: "Wooden study table", category: "Furniture" },
  { name: "Bookshelf", price: 3200, description: "Five-shelf storage unit", category: "Furniture" },
  { name: "Computer Desk", price: 7000, description: "Modern computer desk", category: "Furniture" },
  { name: "Sofa Set", price: 25000, description: "Three-seater sofa", category: "Furniture" },

  { name: "Cotton T-Shirt", price: 599, description: "Comfortable casual T-shirt", category: "Clothing" },
  { name: "Denim Jeans", price: 1499, description: "Regular-fit denim jeans", category: "Clothing" },
  { name: "Winter Jacket", price: 2999, description: "Warm winter jacket", category: "Clothing" },
  { name: "Sports Shoes", price: 2499, description: "Lightweight running shoes", category: "Clothing" },
  { name: "Formal Shirt", price: 1299, description: "Men's formal shirt", category: "Clothing" },

  { name: "Mixer Grinder", price: 3200, description: "750W kitchen mixer grinder", category: "Home Appliances" },
  { name: "Microwave Oven", price: 9500, description: "20L microwave oven", category: "Home Appliances" },
  { name: "Refrigerator", price: 22000, description: "Double-door refrigerator", category: "Home Appliances" },
  { name: "Electric Kettle", price: 1200, description: "1.5L electric kettle", category: "Home Appliances" },
  { name: "Air Purifier", price: 8500, description: "Indoor air purifier", category: "Home Appliances" }
];

async function seedProducts() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/mern_internship");

    // Remove only previously seeded sample products
    await Product.deleteMany({
      category: {
        $in: [
          "Electronics",
          "Accessories",
          "Furniture",
          "Clothing",
          "Home Appliances"
        ]
      }
    });

    await Product.insertMany(sampleProducts);

    console.log("25 sample products inserted successfully!");
  } catch (error) {
    console.log("Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
