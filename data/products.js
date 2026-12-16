const item = (id, title, price, category, image, rating, description) => ({
  id, title, price, category, rating, description, image: `/products/${image}`,
});

export const categories = ["All", "Electronics", "Clothing", "Home"];
export const MAX_PRICE = 1000;

export const products = [
  item(1, "Running Shoes", 99, "Clothing", "shoes.jpg", 4.5, "Lightweight running shoes with a cushioned sole for daily training."),
  item(2, "Wireless Headphones", 199, "Electronics", "headphones.svg", 4.6, "Over-ear wireless headphones with clear sound and long battery life."),
  item(3, "Backpack", 129, "Clothing", "backpack.jpg", 4.3, "Durable everyday backpack with a padded laptop sleeve."),
  item(4, "Smartwatch", 249, "Electronics", "smartwatch.jpg", 4.4, "Track workouts, heart rate and notifications from your wrist."),
  item(5, "Sunglasses", 149, "Clothing", "sunglasses.jpg", 4.2, "Classic black sunglasses with UV protection."),
  item(6, "Digital Camera", 499, "Electronics", "camera.jpg", 4.7, "Compact digital camera for sharp photos and smooth video."),
  item(7, "T-shirt", 29, "Clothing", "tshirt.jpg", 4.1, "Soft cotton T-shirt with a relaxed, comfortable fit."),
  item(8, "Smartphone", 699, "Electronics", "smartphone.jpg", 4.5, "Fast smartphone with a bright edge-to-edge display and all-day battery."),
  item(9, "Table Lamp", 59, "Home", "lamp.svg", 4.0, "A simple table lamp that gives warm light to your desk or bedside."),
  item(10, "Coffee Mug", 15, "Home", "mug.svg", 4.8, "Sturdy ceramic mug for your morning coffee or tea."),
];
