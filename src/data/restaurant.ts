/**
 * All restaurant content lives here so it is easy to edit in VS Code.
 * Contact details below are DEMO data — replace them with the real ones.
 */
import burgerTruffle from "@/assets/burger-truffle.jpg";
import burgerClassic from "@/assets/burger-classic.jpg";
import pizzaMargherita from "@/assets/pizza-margherita.jpg";
import pizzaPepperoni from "@/assets/pizza-pepperoni.jpg";
import pastaAlfredo from "@/assets/pasta-alfredo.jpg";
import pastaArrabbiata from "@/assets/pasta-arrabbiata.jpg";
import drinkMango from "@/assets/drink-mango.jpg";
import drinkLatte from "@/assets/drink-latte.jpg";
import interior from "@/assets/about-interior.jpg";
import heroFood from "@/assets/hero-food.jpg";

export const restaurant = {
  name: "Urban Bites Karachi",
  tagline: "Bold flavours. Warm nights. Your table in the city.",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reservations", to: "/reservations" },
  { label: "Contact Us", to: "/contact" },
] as const;

export const menuCategories = ["Burgers", "Pizza", "Pasta", "Drinks"] as const;
export type MenuCategory = (typeof menuCategories)[number];

export type MenuItem = {
  id: string; // stable id used by the cart and saved with orders — don't change once live
  name: string;
  description: string;
  price: number; // in Pakistani Rupees
  category: MenuCategory;
  image: string;
  tag?: string;
};

export const menuItems: MenuItem[] = [
  {
    id: "smoky-truffle-burger",
    name: "Smoky Truffle Burger",
    description: "Angus beef patty, Swiss cheese, caramelised onions and shaved black truffle on brioche.",
    price: 1890,
    category: "Burgers",
    image: burgerTruffle,
    tag: "Chef's pick",
  },
  {
    id: "urban-double-cheese",
    name: "Urban Double Cheese",
    description: "Two smashed patties, cheddar, pickles, tomato and house sauce. Served with fries.",
    price: 1450,
    category: "Burgers",
    image: burgerClassic,
  },
  {
    id: "margherita-napoletana",
    name: "Margherita Napoletana",
    description: "San Marzano tomato, fresh mozzarella and basil on a wood-fired, charred crust.",
    price: 1650,
    category: "Pizza",
    image: pizzaMargherita,
  },
  {
    id: "hot-honey-pepperoni",
    name: "Hot Honey Pepperoni",
    description: "Crispy beef pepperoni, mozzarella, chilli flakes and a drizzle of hot honey.",
    price: 1950,
    category: "Pizza",
    image: pizzaPepperoni,
    tag: "Best seller",
  },
  {
    id: "chicken-alfredo",
    name: "Chicken Alfredo",
    description: "Fettuccine in a silky parmesan cream sauce with grilled chicken and black pepper.",
    price: 1550,
    category: "Pasta",
    image: pastaAlfredo,
  },
  {
    id: "penne-arrabbiata",
    name: "Penne Arrabbiata",
    description: "Penne tossed in a spicy garlic-tomato sauce, finished with basil and parmesan.",
    price: 1350,
    category: "Pasta",
    image: pastaArrabbiata,
  },
  {
    id: "mango-passion-cooler",
    name: "Mango Passion Cooler",
    description: "Fresh mango, passion fruit, mint and a squeeze of orange over crushed ice.",
    price: 650,
    category: "Drinks",
    image: drinkMango,
  },
  {
    id: "iced-caramel-latte",
    name: "Iced Caramel Latte",
    description: "Double espresso, chilled milk and house caramel, topped with whipped cream.",
    price: 750,
    category: "Drinks",
    image: drinkLatte,
  },
];

/** Flat delivery charge added to every order, in Rs. Change it here. */
export const deliveryFee = 200;

/** Where order and contact-form notifications are emailed. */
export const notificationEmail = "areebaasif471@gmail.com";

export function formatPrice(price: number) {
  return `Rs. ${price.toLocaleString("en-PK")}`;
}

/** DEMO contact details — replace before going live. */
export const contactInfo = {
  address: "Plot 24, MM Alam Road, Gulberg III, Karachi (demo address)",
  phone: "+92 300 0000000 (demo)",
  email: "hello@urbanbites.example (demo)",
};

export const openingHours = [
  { days: "Monday – Thursday", hours: "12:00 PM – 11:00 PM" },
  { days: "Friday – Saturday", hours: "12:00 PM – 12:30 AM" },
  { days: "Sunday", hours: "1:00 PM – 11:00 PM" },
];

/** Time slots offered in the reservation form. */
export const reservationTimes = [
  "12:30", "13:00", "13:30", "14:00", "14:30", "15:00",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/urban_bites_khi" },
  { label: "Facebook", href: "https://www.facebook.com/UrbanBitesKHI" },
  { label: "TikTok", href: "https://www.tiktok.com/@urban_bites_khi" },
] as const;

/** Photos shown on the Gallery page. */
export const galleryImages = [
  { src: burgerTruffle, alt: "Smoky truffle burger with Swiss cheese and caramelised onions on a brioche bun", caption: "Smoky Truffle Burger", group: "Burgers" },
  { src: burgerClassic, alt: "Double cheeseburger with cheddar, pickles and tomato beside golden fries", caption: "Urban Double Cheese", group: "Burgers" },
  { src: pizzaMargherita, alt: "Wood-fired Margherita pizza with fresh mozzarella and basil", caption: "Margherita Napoletana", group: "Pizza" },
  { src: pizzaPepperoni, alt: "Pepperoni pizza drizzled with hot honey and chilli flakes", caption: "Hot Honey Pepperoni", group: "Pizza" },
  { src: pastaAlfredo, alt: "Fettuccine Alfredo in parmesan cream sauce topped with grilled chicken", caption: "Chicken Alfredo", group: "Pasta" },
  { src: pastaArrabbiata, alt: "Penne arrabbiata in spicy tomato sauce with basil and parmesan", caption: "Penne Arrabbiata", group: "Pasta" },
  { src: drinkMango, alt: "Mango passion cooler with mint over crushed ice", caption: "Mango Passion Cooler", group: "Drinks" },
  { src: drinkLatte, alt: "Iced caramel latte topped with whipped cream", caption: "Iced Caramel Latte", group: "Drinks" },
  { src: interior, alt: "Warm, modern dining room with low lighting and an open kitchen", caption: "Our dining room", group: "Interior" },
  { src: heroFood, alt: "A shared table of burger, pizza and pasta under warm evening light", caption: "Dinner for the table", group: "Atmosphere" },
];
