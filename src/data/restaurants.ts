export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  isVeg: boolean;
  isRecommended?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  lat: number;
  lng: number;
  icon: string; // emoji
  color: string; // hsl string
  deliveryTime: string;
  menu: MenuItem[];
}

const mcdonaldsMenu: MenuItem[] = [
  { id: "mcd-1", name: "McAloo Tikki Burger", price: 59, description: "Crispy aloo tikki patty with fresh lettuce and mayo", category: "Burgers", isVeg: true, isRecommended: true },
  { id: "mcd-2", name: "McChicken Burger", price: 129, description: "Tender chicken patty with creamy mayo and lettuce", category: "Burgers", isVeg: false, isRecommended: true },
  { id: "mcd-3", name: "Big Mac", price: 199, description: "Two beef patties, special sauce, lettuce, cheese, pickles", category: "Burgers", isVeg: false },
  { id: "mcd-4", name: "McVeggie Burger", price: 99, description: "Veggie patty with fresh veggies and creamy sauce", category: "Burgers", isVeg: true },
  { id: "mcd-5", name: "Chicken McNuggets (6pc)", price: 149, description: "Crispy golden chicken nuggets", category: "Sides", isVeg: false, isRecommended: true },
  { id: "mcd-6", name: "French Fries (L)", price: 119, description: "Crispy golden fries, perfectly salted", category: "Sides", isVeg: true },
  { id: "mcd-7", name: "Hash Browns (2pc)", price: 69, description: "Crispy shredded potato bites", category: "Sides", isVeg: true },
  { id: "mcd-8", name: "McFlurry Oreo", price: 139, description: "Soft serve blended with crushed Oreo cookies", category: "Desserts", isVeg: true },
  { id: "mcd-9", name: "Chocolate Shake", price: 149, description: "Rich creamy chocolate milkshake", category: "Beverages", isVeg: true },
  { id: "mcd-10", name: "Coke (L)", price: 99, description: "Chilled Coca-Cola", category: "Beverages", isVeg: true },
  { id: "mcd-11", name: "Hot Fudge Sundae", price: 59, description: "Vanilla soft serve with hot fudge", category: "Desserts", isVeg: true },
  { id: "mcd-12", name: "Spicy Chicken Wings (4pc)", price: 129, description: "Crispy and spicy chicken wings", category: "Sides", isVeg: false },
];

const pizzaHutMenu: MenuItem[] = [
  { id: "ph-1", name: "Margherita Pizza", price: 199, description: "Classic mozzarella with fresh basil on tomato sauce", category: "Pizzas", isVeg: true, isRecommended: true },
  { id: "ph-2", name: "Pepperoni Feast", price: 349, description: "Loaded pepperoni with extra mozzarella cheese", category: "Pizzas", isVeg: false, isRecommended: true },
  { id: "ph-3", name: "Veggie Supreme", price: 299, description: "Capsicum, mushroom, onion, olive, sweet corn", category: "Pizzas", isVeg: true },
  { id: "ph-4", name: "Chicken Supreme", price: 379, description: "Herbed chicken, capsicum, onion with creamy sauce", category: "Pizzas", isVeg: false },
  { id: "ph-5", name: "Garlic Breadsticks (8pc)", price: 139, description: "Freshly baked with garlic butter and herbs", category: "Sides", isVeg: true, isRecommended: true },
  { id: "ph-6", name: "Spicy Chicken Wings (6pc)", price: 199, description: "Tossed in spicy peri-peri sauce", category: "Sides", isVeg: false },
  { id: "ph-7", name: "Choco Lava Cake", price: 99, description: "Warm molten chocolate cake", category: "Desserts", isVeg: true },
  { id: "ph-8", name: "Pepsi (L)", price: 89, description: "Chilled Pepsi", category: "Beverages", isVeg: true },
  { id: "ph-9", name: "BBQ Chicken Pizza", price: 349, description: "Smoky BBQ chicken with onions and capsicum", category: "Pizzas", isVeg: false },
  { id: "ph-10", name: "Paneer Tikka Pizza", price: 299, description: "Tandoori paneer with onion and capsicum", category: "Pizzas", isVeg: true },
];

const dominosMenu: MenuItem[] = [
  { id: "dm-1", name: "Cheese Burst Pizza", price: 249, description: "Loaded with molten cheese in every bite", category: "Pizzas", isVeg: true, isRecommended: true },
  { id: "dm-2", name: "Farmhouse Pizza", price: 279, description: "Capsicum, mushroom, onion, tomato deluxe", category: "Pizzas", isVeg: true, isRecommended: true },
  { id: "dm-3", name: "Non-Veg Supreme", price: 399, description: "Pepperoni, chicken tikka, and sausage", category: "Pizzas", isVeg: false },
  { id: "dm-4", name: "Pepper BBQ Chicken", price: 349, description: "BBQ chicken with crunchy onions and capsicum", category: "Pizzas", isVeg: false },
  { id: "dm-5", name: "Stuffed Garlic Bread", price: 109, description: "Cheese-stuffed garlic bread sticks", category: "Sides", isVeg: true },
  { id: "dm-6", name: "Taco Mexicana Veg", price: 99, description: "Crunchy taco with Mexican fillings", category: "Sides", isVeg: true },
  { id: "dm-7", name: "Butterscotch Mousse", price: 69, description: "Creamy butterscotch mousse cake", category: "Desserts", isVeg: true },
  { id: "dm-8", name: "Cold Coffee", price: 99, description: "Rich cold coffee with ice cream", category: "Beverages", isVeg: true },
  { id: "dm-9", name: "Margarita", price: 149, description: "Simple, classic cheese and tomato", category: "Pizzas", isVeg: true },
  { id: "dm-10", name: "Chicken Dominator", price: 449, description: "5 types of chicken on a single pizza", category: "Pizzas", isVeg: false, isRecommended: true },
];

const burgerKingMenu: MenuItem[] = [
  { id: "bk-1", name: "Whopper", price: 189, description: "Flame-grilled beef patty with fresh veggies", category: "Burgers", isVeg: false, isRecommended: true },
  { id: "bk-2", name: "Veg Whopper", price: 149, description: "Crispy veg patty with fresh lettuce and tomato", category: "Burgers", isVeg: true, isRecommended: true },
  { id: "bk-3", name: "Chicken Royale", price: 169, description: "Crispy chicken with creamy mayo", category: "Burgers", isVeg: false },
  { id: "bk-4", name: "BK Veggie Burger", price: 89, description: "Simple veggie patty with lettuce", category: "Burgers", isVeg: true },
  { id: "bk-5", name: "Onion Rings (8pc)", price: 99, description: "Crispy battered onion rings", category: "Sides", isVeg: true },
  { id: "bk-6", name: "Chicken Fries (6pc)", price: 129, description: "Chicken strips shaped like fries", category: "Sides", isVeg: false },
  { id: "bk-7", name: "Hershey's Sundae", price: 69, description: "Vanilla ice cream with Hershey's chocolate", category: "Desserts", isVeg: true },
  { id: "bk-8", name: "Iced Tea", price: 79, description: "Refreshing lemon iced tea", category: "Beverages", isVeg: true },
  { id: "bk-9", name: "Double Patty Whopper", price: 269, description: "Two flame-grilled patties, double the taste", category: "Burgers", isVeg: false, isRecommended: true },
  { id: "bk-10", name: "Fiery Chicken Burger", price: 139, description: "Spicy chicken patty with jalapeño", category: "Burgers", isVeg: false },
];

const kfcMenu: MenuItem[] = [
  { id: "kfc-1", name: "Hot & Crispy Chicken (2pc)", price: 249, description: "Signature crispy fried chicken", category: "Chicken", isVeg: false, isRecommended: true },
  { id: "kfc-2", name: "Zinger Burger", price: 179, description: "Crispy chicken fillet with spicy mayo", category: "Burgers", isVeg: false, isRecommended: true },
  { id: "kfc-3", name: "Chicken Popcorn", price: 169, description: "Bite-sized crispy chicken bites", category: "Chicken", isVeg: false },
  { id: "kfc-4", name: "Veg Zinger", price: 149, description: "Crispy veg patty with fresh lettuce", category: "Burgers", isVeg: true },
  { id: "kfc-5", name: "Hot Wings (5pc)", price: 179, description: "Fiery hot chicken wings", category: "Chicken", isVeg: false, isRecommended: true },
  { id: "kfc-6", name: "Coleslaw", price: 69, description: "Creamy cabbage and carrot slaw", category: "Sides", isVeg: true },
  { id: "kfc-7", name: "Chocolate Brownie", price: 89, description: "Rich dark chocolate brownie", category: "Desserts", isVeg: true },
  { id: "kfc-8", name: "Pepsi (L)", price: 89, description: "Chilled Pepsi", category: "Beverages", isVeg: true },
  { id: "kfc-9", name: "Rice Bowl Chicken", price: 199, description: "Steamed rice with crispy chicken and gravy", category: "Chicken", isVeg: false },
  { id: "kfc-10", name: "Tandoori Zinger", price: 199, description: "Tandoori-flavored crispy chicken burger", category: "Burgers", isVeg: false },
];

const subwayMenu: MenuItem[] = [
  { id: "sub-1", name: "Veggie Delite (6in)", price: 149, description: "Fresh veggies with your choice of sauce", category: "Subs", isVeg: true },
  { id: "sub-2", name: "Chicken Teriyaki (6in)", price: 269, description: "Glazed chicken with teriyaki sauce", category: "Subs", isVeg: false, isRecommended: true },
  { id: "sub-3", name: "Paneer Tikka (6in)", price: 219, description: "Tandoori paneer with mint mayo", category: "Subs", isVeg: true, isRecommended: true },
  { id: "sub-4", name: "Tuna Sub (6in)", price: 299, description: "Flaked tuna with mayo and veggies", category: "Subs", isVeg: false },
  { id: "sub-5", name: "Cookie (2pc)", price: 69, description: "Freshly baked chocolate chip cookies", category: "Desserts", isVeg: true },
  { id: "sub-6", name: "Cold Coffee", price: 99, description: "Chilled coffee blend", category: "Beverages", isVeg: true },
  { id: "sub-7", name: "Aloo Patty Sub (6in)", price: 169, description: "Spiced potato patty with fresh veggies", category: "Subs", isVeg: true },
  { id: "sub-8", name: "Chicken Slice (6in)", price: 229, description: "Chicken ham with fresh veggies", category: "Subs", isVeg: false },
];

const tacoBellMenu: MenuItem[] = [
  { id: "tb-1", name: "Crunchy Taco", price: 79, description: "Crispy corn shell with seasoned filling", category: "Tacos", isVeg: false, isRecommended: true },
  { id: "tb-2", name: "Mexican Aloo Tikki Burrito", price: 129, description: "Flour tortilla with spiced potato tikki", category: "Burritos", isVeg: true, isRecommended: true },
  { id: "tb-3", name: "Chicken Quesadilla", price: 179, description: "Grilled tortilla with chicken and cheese", category: "Tacos", isVeg: false },
  { id: "tb-4", name: "Veg Naked Burrito Bowl", price: 199, description: "Rice bowl with beans, corn, and salsa", category: "Burritos", isVeg: true },
  { id: "tb-5", name: "Nachos Supreme", price: 149, description: "Tortilla chips with cheese sauce and salsa", category: "Sides", isVeg: true, isRecommended: true },
  { id: "tb-6", name: "Churros (3pc)", price: 99, description: "Cinnamon sugar coated fried dough", category: "Desserts", isVeg: true },
  { id: "tb-7", name: "Iced Tea", price: 79, description: "Refreshing peach iced tea", category: "Beverages", isVeg: true },
  { id: "tb-8", name: "Crispy Potato Taco", price: 69, description: "Crunchy shell with crispy potato filling", category: "Tacos", isVeg: true },
];

const belgianWaffleMenu: MenuItem[] = [
  { id: "bw-1", name: "Classic Belgian Waffle", price: 149, description: "Golden crispy waffle with butter and maple syrup", category: "Waffles", isVeg: true, isRecommended: true },
  { id: "bw-2", name: "Chocolate Overload Waffle", price: 199, description: "Waffle drizzled with dark and milk chocolate", category: "Waffles", isVeg: true, isRecommended: true },
  { id: "bw-3", name: "Red Velvet Waffle", price: 219, description: "Red velvet waffle with cream cheese", category: "Waffles", isVeg: true },
  { id: "bw-4", name: "Nutella Waffle", price: 189, description: "Crispy waffle loaded with Nutella", category: "Waffles", isVeg: true },
  { id: "bw-5", name: "Strawberry Cheesecake Waffle", price: 229, description: "Waffle with strawberry compote and cheesecake cream", category: "Waffles", isVeg: true },
  { id: "bw-6", name: "Oreo Milkshake", price: 149, description: "Thick shake with crushed Oreo cookies", category: "Beverages", isVeg: true },
  { id: "bw-7", name: "Hot Chocolate", price: 129, description: "Rich Belgian hot chocolate", category: "Beverages", isVeg: true },
  { id: "bw-8", name: "Banana Caramel Waffle", price: 199, description: "Waffle with fresh banana and caramel sauce", category: "Waffles", isVeg: true, isRecommended: true },
];

const starbucksMenu: MenuItem[] = [
  { id: "sb-1", name: "Caffè Americano", price: 225, description: "Rich espresso with hot water", category: "Beverages", isVeg: true, isRecommended: true },
  { id: "sb-2", name: "Caramel Frappuccino", price: 345, description: "Blended coffee with caramel and whipped cream", category: "Beverages", isVeg: true, isRecommended: true },
  { id: "sb-3", name: "Java Chip Frappuccino", price: 365, description: "Mocha sauce with chocolate chips blended with coffee", category: "Beverages", isVeg: true },
  { id: "sb-4", name: "Matcha Green Tea Latte", price: 295, description: "Sweetened matcha with steamed milk", category: "Beverages", isVeg: true },
  { id: "sb-5", name: "Chicken Pesto Sandwich", price: 295, description: "Grilled chicken with basil pesto", category: "Sides", isVeg: false },
  { id: "sb-6", name: "Blueberry Muffin", price: 195, description: "Freshly baked blueberry muffin", category: "Desserts", isVeg: true },
  { id: "sb-7", name: "Chocolate Truffle Cake", price: 245, description: "Decadent chocolate truffle slice", category: "Desserts", isVeg: true },
  { id: "sb-8", name: "Cold Brew", price: 275, description: "Slow-steeped cold brew coffee", category: "Beverages", isVeg: true, isRecommended: true },
];

const chaiPointMenu: MenuItem[] = [
  { id: "cp-1", name: "Ginger Chai", price: 79, description: "Strong ginger-infused masala tea", category: "Beverages", isVeg: true, isRecommended: true },
  { id: "cp-2", name: "Masala Chai", price: 69, description: "Classic Indian spiced tea", category: "Beverages", isVeg: true, isRecommended: true },
  { id: "cp-3", name: "Vada Pav", price: 49, description: "Spiced potato fritter in a bun", category: "Sides", isVeg: true },
  { id: "cp-4", name: "Samosa (2pc)", price: 59, description: "Crispy pastry with spiced potato filling", category: "Sides", isVeg: true },
  { id: "cp-5", name: "Bun Maska", price: 39, description: "Soft bun with generous butter", category: "Sides", isVeg: true },
  { id: "cp-6", name: "Kulhad Chai", price: 89, description: "Clay pot brewed authentic chai", category: "Beverages", isVeg: true },
  { id: "cp-7", name: "Iced Chai", price: 99, description: "Chilled spiced tea with ice", category: "Beverages", isVeg: true },
  { id: "cp-8", name: "Cheese Toast", price: 69, description: "Toasted bread with melted cheese", category: "Sides", isVeg: true },
];

const mtrMenu: MenuItem[] = [
  { id: "mtr-1", name: "Masala Dosa", price: 95, description: "Crispy dosa with spiced potato filling", category: "Dosa", isVeg: true, isRecommended: true },
  { id: "mtr-2", name: "Rava Idli (4pc)", price: 75, description: "Soft semolina idli with chutney", category: "Breakfast", isVeg: true, isRecommended: true },
  { id: "mtr-3", name: "Bisi Bele Bath", price: 110, description: "Spiced rice with lentils and veggies", category: "Rice", isVeg: true },
  { id: "mtr-4", name: "Filter Coffee", price: 45, description: "Authentic South Indian filter coffee", category: "Beverages", isVeg: true, isRecommended: true },
  { id: "mtr-5", name: "Kesari Bath", price: 55, description: "Saffron-flavored semolina sweet", category: "Desserts", isVeg: true },
  { id: "mtr-6", name: "Set Dosa (3pc)", price: 85, description: "Soft spongy dosas served with chutney", category: "Dosa", isVeg: true },
  { id: "mtr-7", name: "Vada (2pc)", price: 65, description: "Crispy urad dal fritters", category: "Breakfast", isVeg: true },
  { id: "mtr-8", name: "Thali Meals", price: 195, description: "Complete meal with rice, sambar, rasam, veggies", category: "Rice", isVeg: true },
];

const meghanaMenu: MenuItem[] = [
  { id: "meg-1", name: "Andhra Chicken Biryani", price: 249, description: "Spicy Andhra-style chicken biryani", category: "Biryani", isVeg: false, isRecommended: true },
  { id: "meg-2", name: "Chicken 65", price: 199, description: "Deep fried spicy chicken bites", category: "Starters", isVeg: false, isRecommended: true },
  { id: "meg-3", name: "Paneer Biryani", price: 199, description: "Aromatic biryani with cottage cheese", category: "Biryani", isVeg: true },
  { id: "meg-4", name: "Mutton Biryani", price: 299, description: "Tender mutton in fragrant rice", category: "Biryani", isVeg: false },
  { id: "meg-5", name: "Gobi Manchurian", price: 149, description: "Indo-Chinese cauliflower in spicy sauce", category: "Starters", isVeg: true },
  { id: "meg-6", name: "Chicken Fried Rice", price: 179, description: "Wok-tossed rice with chicken and veggies", category: "Rice", isVeg: false },
  { id: "meg-7", name: "Gulab Jamun (2pc)", price: 59, description: "Soft milk dumplings in sugar syrup", category: "Desserts", isVeg: true },
  { id: "meg-8", name: "Buttermilk", price: 39, description: "Spiced chilled buttermilk", category: "Beverages", isVeg: true },
];

const trufflesMenu: MenuItem[] = [
  { id: "tr-1", name: "Classic Beef Burger", price: 220, description: "Juicy beef patty with fresh veggies", category: "Burgers", isVeg: false, isRecommended: true },
  { id: "tr-2", name: "Grilled Chicken Steak", price: 280, description: "Herb-marinated chicken breast with mushroom sauce", category: "Mains", isVeg: false, isRecommended: true },
  { id: "tr-3", name: "Penne Arrabiata", price: 190, description: "Spicy tomato pasta with herbs", category: "Pasta", isVeg: true },
  { id: "tr-4", name: "Death by Chocolate", price: 170, description: "Layered chocolate cake with brownie base", category: "Desserts", isVeg: true, isRecommended: true },
  { id: "tr-5", name: "Loaded Nachos", price: 180, description: "Tortilla chips with cheese and salsa", category: "Sides", isVeg: true },
  { id: "tr-6", name: "BBQ Chicken Wings", price: 220, description: "Sticky BBQ glazed chicken wings", category: "Sides", isVeg: false },
  { id: "tr-7", name: "Cold Coffee Frappe", price: 140, description: "Blended iced coffee with cream", category: "Beverages", isVeg: true },
  { id: "tr-8", name: "Margherita Thin Crust", price: 210, description: "Thin crispy crust with fresh mozzarella", category: "Pizzas", isVeg: true },
];

const empireMenu: MenuItem[] = [
  { id: "emp-1", name: "Empire Special Biryani", price: 220, description: "Signature chicken biryani with boiled egg", category: "Biryani", isVeg: false, isRecommended: true },
  { id: "emp-2", name: "Tandoori Chicken (Full)", price: 350, description: "Whole chicken marinated in spices and grilled", category: "Starters", isVeg: false, isRecommended: true },
  { id: "emp-3", name: "Butter Chicken", price: 240, description: "Creamy tomato-based chicken curry", category: "Mains", isVeg: false },
  { id: "emp-4", name: "Paneer Butter Masala", price: 199, description: "Rich creamy paneer in tomato gravy", category: "Mains", isVeg: true },
  { id: "emp-5", name: "Rumali Roti", price: 25, description: "Thin handkerchief-style bread", category: "Sides", isVeg: true },
  { id: "emp-6", name: "Chicken Shawarma", price: 120, description: "Middle Eastern style chicken wrap", category: "Starters", isVeg: false },
  { id: "emp-7", name: "Phirni", price: 69, description: "Chilled rice pudding dessert", category: "Desserts", isVeg: true },
  { id: "emp-8", name: "Lime Soda", price: 49, description: "Fresh lime with soda water", category: "Beverages", isVeg: true },
];

const vidyarthiBhavanMenu: MenuItem[] = [
  { id: "vb-1", name: "Benne Masala Dosa", price: 80, description: "Butter-rich crispy dosa with potato filling", category: "Dosa", isVeg: true, isRecommended: true },
  { id: "vb-2", name: "Khara Bath", price: 50, description: "Spiced semolina upma", category: "Breakfast", isVeg: true },
  { id: "vb-3", name: "Kesari Bath", price: 50, description: "Sweet saffron semolina pudding", category: "Desserts", isVeg: true },
  { id: "vb-4", name: "Coffee", price: 30, description: "Traditional South Indian filter coffee", category: "Beverages", isVeg: true, isRecommended: true },
  { id: "vb-5", name: "Plain Dosa", price: 55, description: "Thin crispy dosa with chutneys", category: "Dosa", isVeg: true },
  { id: "vb-6", name: "Idli Vada Combo", price: 65, description: "Soft idli with crispy vada", category: "Breakfast", isVeg: true },
];

export const restaurants: Restaurant[] = [
  // McDonald's outlets
  { id: "mcd-koramangala", name: "McDonald's", cuisine: ["Burgers", "Fast Food"], rating: 4.1, lat: 12.9352, lng: 77.6245, icon: "🍔", color: "hsl(45, 100%, 50%)", deliveryTime: "25-30 min", menu: mcdonaldsMenu },
  { id: "mcd-indiranagar", name: "McDonald's", cuisine: ["Burgers", "Fast Food"], rating: 4.0, lat: 12.9784, lng: 77.6408, icon: "🍔", color: "hsl(45, 100%, 50%)", deliveryTime: "20-25 min", menu: mcdonaldsMenu },
  { id: "mcd-mg-road", name: "McDonald's", cuisine: ["Burgers", "Fast Food"], rating: 4.2, lat: 12.9757, lng: 77.6066, icon: "🍔", color: "hsl(45, 100%, 50%)", deliveryTime: "25-30 min", menu: mcdonaldsMenu },

  // Pizza Hut
  { id: "ph-koramangala", name: "Pizza Hut", cuisine: ["Pizzas", "Italian"], rating: 4.0, lat: 12.9340, lng: 77.6200, icon: "🍕", color: "hsl(0, 85%, 55%)", deliveryTime: "30-35 min", menu: pizzaHutMenu },
  { id: "ph-whitefield", name: "Pizza Hut", cuisine: ["Pizzas", "Italian"], rating: 3.9, lat: 12.9698, lng: 77.7500, icon: "🍕", color: "hsl(0, 85%, 55%)", deliveryTime: "35-40 min", menu: pizzaHutMenu },

  // Domino's
  { id: "dm-hsr", name: "Domino's Pizza", cuisine: ["Pizzas", "Italian"], rating: 4.1, lat: 12.9116, lng: 77.6389, icon: "🍕", color: "hsl(210, 85%, 50%)", deliveryTime: "20-25 min", menu: dominosMenu },
  { id: "dm-btm", name: "Domino's Pizza", cuisine: ["Pizzas", "Italian"], rating: 4.0, lat: 12.9166, lng: 77.6101, icon: "🍕", color: "hsl(210, 85%, 50%)", deliveryTime: "25-30 min", menu: dominosMenu },
  { id: "dm-jayanagar", name: "Domino's Pizza", cuisine: ["Pizzas", "Italian"], rating: 4.2, lat: 12.9250, lng: 77.5838, icon: "🍕", color: "hsl(210, 85%, 50%)", deliveryTime: "20-25 min", menu: dominosMenu },

  // Burger King
  { id: "bk-brigade", name: "Burger King", cuisine: ["Burgers", "Fast Food"], rating: 4.0, lat: 12.9716, lng: 77.5946, icon: "🍔", color: "hsl(20, 90%, 50%)", deliveryTime: "20-25 min", menu: burgerKingMenu },
  { id: "bk-marathahalli", name: "Burger King", cuisine: ["Burgers", "Fast Food"], rating: 3.9, lat: 12.9591, lng: 77.7009, icon: "🍔", color: "hsl(20, 90%, 50%)", deliveryTime: "25-30 min", menu: burgerKingMenu },

  // KFC
  { id: "kfc-church-st", name: "KFC", cuisine: ["Chicken", "Fast Food"], rating: 4.2, lat: 12.9751, lng: 77.6067, icon: "🍗", color: "hsl(0, 80%, 48%)", deliveryTime: "20-25 min", menu: kfcMenu },
  { id: "kfc-jp-nagar", name: "KFC", cuisine: ["Chicken", "Fast Food"], rating: 4.0, lat: 12.9063, lng: 77.5857, icon: "🍗", color: "hsl(0, 80%, 48%)", deliveryTime: "25-30 min", menu: kfcMenu },

  // Subway
  { id: "sub-koramangala", name: "Subway", cuisine: ["Subs", "Healthy"], rating: 4.0, lat: 12.9347, lng: 77.6268, icon: "🥪", color: "hsl(120, 70%, 40%)", deliveryTime: "15-20 min", menu: subwayMenu },
  { id: "sub-indiranagar", name: "Subway", cuisine: ["Subs", "Healthy"], rating: 4.1, lat: 12.9719, lng: 77.6412, icon: "🥪", color: "hsl(120, 70%, 40%)", deliveryTime: "15-20 min", menu: subwayMenu },

  // Taco Bell
  { id: "tb-koramangala", name: "Taco Bell", cuisine: ["Mexican", "Fast Food"], rating: 4.0, lat: 12.9345, lng: 77.6149, icon: "🌮", color: "hsl(270, 70%, 55%)", deliveryTime: "25-30 min", menu: tacoBellMenu },
  { id: "tb-mg-road", name: "Taco Bell", cuisine: ["Mexican", "Fast Food"], rating: 3.9, lat: 12.9753, lng: 77.6107, icon: "🌮", color: "hsl(270, 70%, 55%)", deliveryTime: "25-30 min", menu: tacoBellMenu },

  // Belgian Waffle
  { id: "bw-indiranagar", name: "The Belgian Waffle Co.", cuisine: ["Waffles", "Desserts"], rating: 4.3, lat: 12.9785, lng: 77.6382, icon: "🧇", color: "hsl(35, 85%, 55%)", deliveryTime: "20-25 min", menu: belgianWaffleMenu },
  { id: "bw-hsr", name: "The Belgian Waffle Co.", cuisine: ["Waffles", "Desserts"], rating: 4.2, lat: 12.9126, lng: 77.6350, icon: "🧇", color: "hsl(35, 85%, 55%)", deliveryTime: "20-25 min", menu: belgianWaffleMenu },

  // Starbucks
  { id: "sb-koramangala", name: "Starbucks", cuisine: ["Coffee", "Cafe"], rating: 4.3, lat: 12.9353, lng: 77.6148, icon: "☕", color: "hsl(150, 60%, 35%)", deliveryTime: "15-20 min", menu: starbucksMenu },
  { id: "sb-mg-road", name: "Starbucks", cuisine: ["Coffee", "Cafe"], rating: 4.4, lat: 12.9749, lng: 77.6094, icon: "☕", color: "hsl(150, 60%, 35%)", deliveryTime: "15-20 min", menu: starbucksMenu },

  // Chai Point
  { id: "cp-koramangala", name: "Chai Point", cuisine: ["Chai", "Snacks"], rating: 4.1, lat: 12.9358, lng: 77.6190, icon: "🍵", color: "hsl(25, 75%, 50%)", deliveryTime: "10-15 min", menu: chaiPointMenu },
  { id: "cp-whitefield", name: "Chai Point", cuisine: ["Chai", "Snacks"], rating: 4.0, lat: 12.9690, lng: 77.7480, icon: "🍵", color: "hsl(25, 75%, 50%)", deliveryTime: "10-15 min", menu: chaiPointMenu },

  // MTR
  { id: "mtr-lalbagh", name: "MTR (Mavalli Tiffin Rooms)", cuisine: ["South Indian", "Breakfast"], rating: 4.5, lat: 12.9545, lng: 77.5828, icon: "🥘", color: "hsl(40, 80%, 50%)", deliveryTime: "20-30 min", menu: mtrMenu },
  { id: "mtr-indiranagar", name: "MTR (Mavalli Tiffin Rooms)", cuisine: ["South Indian", "Breakfast"], rating: 4.3, lat: 12.9780, lng: 77.6395, icon: "🥘", color: "hsl(40, 80%, 50%)", deliveryTime: "20-30 min", menu: mtrMenu },

  // Meghana Foods
  { id: "meg-koramangala", name: "Meghana Foods", cuisine: ["Biryani", "Andhra"], rating: 4.4, lat: 12.9339, lng: 77.6214, icon: "🍛", color: "hsl(10, 80%, 50%)", deliveryTime: "25-35 min", menu: meghanaMenu },
  { id: "meg-jayanagar", name: "Meghana Foods", cuisine: ["Biryani", "Andhra"], rating: 4.3, lat: 12.9260, lng: 77.5820, icon: "🍛", color: "hsl(10, 80%, 50%)", deliveryTime: "25-35 min", menu: meghanaMenu },
  { id: "meg-residency", name: "Meghana Foods", cuisine: ["Biryani", "Andhra"], rating: 4.5, lat: 12.9795, lng: 77.6398, icon: "🍛", color: "hsl(10, 80%, 50%)", deliveryTime: "30-35 min", menu: meghanaMenu },

  // Truffles
  { id: "tr-koramangala", name: "Truffles", cuisine: ["Burgers", "Continental"], rating: 4.4, lat: 12.9348, lng: 77.6261, icon: "🍔", color: "hsl(340, 60%, 50%)", deliveryTime: "30-40 min", menu: trufflesMenu },
  { id: "tr-indiranagar", name: "Truffles", cuisine: ["Burgers", "Continental"], rating: 4.3, lat: 12.9790, lng: 77.6401, icon: "🍔", color: "hsl(340, 60%, 50%)", deliveryTime: "30-40 min", menu: trufflesMenu },

  // Empire
  { id: "emp-church-st", name: "Empire Restaurant", cuisine: ["Biryani", "North Indian"], rating: 4.2, lat: 12.9760, lng: 77.6070, icon: "🍗", color: "hsl(50, 80%, 48%)", deliveryTime: "25-35 min", menu: empireMenu },
  { id: "emp-koramangala", name: "Empire Restaurant", cuisine: ["Biryani", "North Indian"], rating: 4.1, lat: 12.9355, lng: 77.6240, icon: "🍗", color: "hsl(50, 80%, 48%)", deliveryTime: "25-35 min", menu: empireMenu },

  // Vidyarthi Bhavan
  { id: "vb-basavanagudi", name: "Vidyarthi Bhavan", cuisine: ["South Indian", "Dosa"], rating: 4.6, lat: 12.9462, lng: 77.5707, icon: "🥘", color: "hsl(30, 80%, 48%)", deliveryTime: "15-25 min", menu: vidyarthiBhavanMenu },
];
