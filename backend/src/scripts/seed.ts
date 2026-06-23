import { upsertDishes } from "../services/dishService";
import type { Dish } from "../types/dish";

const dishes: Dish[] = [
  {
    dishId: "margherita-pizza",
    dishName: "Margherita Pizza",
    imageUrl:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "spaghetti-carbonara",
    dishName: "Spaghetti Carbonara",
    imageUrl:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "butter-chicken",
    dishName: "Butter Chicken",
    imageUrl:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1200&q=80",
    isPublished: false
  },
  {
    dishId: "sushi-platter",
    dishName: "Sushi Platter",
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "classic-cheeseburger",
    dishName: "Classic Cheeseburger",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    isPublished: false
  },
  {
    dishId: "chicken-biryani",
    dishName: "Chicken Biryani",
    imageUrl:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "greek-salad",
    dishName: "Greek Salad",
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "ramen-bowl",
    dishName: "Ramen Bowl",
    imageUrl:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=80",
    isPublished: false
  },
  {
    dishId: "paneer-tikka",
    dishName: "Paneer Tikka",
    imageUrl:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "fish-tacos",
    dishName: "Fish Tacos",
    imageUrl:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80",
    isPublished: false
  },
  {
    dishId: "avocado-toast",
    dishName: "Avocado Toast",
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "chocolate-pancakes",
    dishName: "Chocolate Pancakes",
    imageUrl:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80",
    isPublished: false
  },
  {
    dishId: "thai-green-curry",
    dishName: "Thai Green Curry",
    imageUrl:
      "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  },
  {
    dishId: "caesar-salad",
    dishName: "Caesar Salad",
    imageUrl:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=1200&q=80",
    isPublished: false
  },
  {
    dishId: "strawberry-waffles",
    dishName: "Strawberry Waffles",
    imageUrl:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80",
    isPublished: true
  }
];

const seed = async (): Promise<void> => {
  await upsertDishes(dishes);
  console.log(`Seeded ${dishes.length} dishes into Firestore.`);
};

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed to seed dishes:", error);
    process.exit(1);
  });
