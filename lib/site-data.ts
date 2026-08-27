export const business = {
  name: "Thai Corner",
  tagline: "Thai Food, Made Like Home",
  city: "Chino Hills",
  address: {
    line1: "14230 Chino Hills Pkwy, Ste H",
    line2: "Chino Hills, CA 91709",
  },
  phone: "(909) 627-6189",
  phoneHref: "tel:+19096276189",
  email: null as string | null,
  yelpUrl: "https://www.yelp.com/biz/thai-corner-chino-hills-3",
  grubhubUrl:
    "https://www.grubhub.com/restaurant/thai-corner-14230-chino-hills-parkway-chino-hills/9759344",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Thai+Corner+14230+Chino+Hills+Pkwy+Ste+H+Chino+Hills+CA+91709",
  mapEmbedSrc:
    "https://www.google.com/maps?q=Thai+Corner,+14230+Chino+Hills+Pkwy+Ste+H,+Chino+Hills,+CA+91709&output=embed",
  hours: [
    { day: "Monday", time: "11:00 AM – 3:00 PM, 4:00 PM – 9:00 PM" },
    { day: "Tuesday", time: "11:00 AM – 3:00 PM, 4:00 PM – 9:00 PM" },
    { day: "Wednesday", time: "11:00 AM – 3:00 PM, 4:00 PM – 9:00 PM" },
    { day: "Thursday", time: "11:00 AM – 3:00 PM, 4:00 PM – 9:00 PM" },
    { day: "Friday", time: "11:00 AM – 3:00 PM, 4:00 PM – 9:00 PM" },
    { day: "Saturday", time: "11:00 AM – 9:00 PM" },
    { day: "Sunday", time: "11:00 AM – 9:00 PM" },
  ],
  rating: {
    yelp: { score: 4.4, count: 655 },
    grubhub: { score: 4.7, count: 50 },
  },
};

export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  tag?: "Popular" | "Signature" | "Vegetarian";
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "appetizers",
    title: "Appetizers",
    items: [
      { name: "Egg Rolls", price: "$12.95", description: "Fried veggies, 5 rolls", tag: "Popular" },
      { name: "Fried Tofu", price: "$13.95", description: "Sweet sauce with nut", tag: "Vegetarian" },
      { name: "Fried Dumpling", price: "$13.95", description: "Chicken, 8 pcs" },
      { name: "Fried Wonton", price: "$13.95", description: "Chicken, 8 pcs" },
      { name: "Fish Cake", price: "$15.95", description: "6 pcs" },
      { name: "Cheese Wonton", price: "$13.95", description: "8 pcs", tag: "Popular" },
      { name: "Wings", price: "$15.95", description: "Fried garlic wings and drumsticks" },
      { name: "Fried Calamari", price: "$15.95" },
      { name: "Shrimp Tempura", price: "$15.95", description: "8 pcs" },
      { name: "Chicken Satay", price: "$16.95", description: "Skewers, grilled chicken, peanut sauce on the side", tag: "Popular" },
      { name: "Thai Sausage", price: "$16.95", description: "Esan style, served with cabbage, ginger, nut, chili, shallot" },
      { name: "Pork Jerky", price: "$16.95", description: "Marinated, deep-fried" },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    items: [
      { name: "House Salad", price: "$16.95", description: "Chicken, cucumber, lettuce, tomato, egg, house dressing" },
      { name: "Larb Salad", price: "$17.95", description: "Ground chicken or pork, roasted rice powder, shallot, green onion, cilantro, lime dressing" },
      { name: "Grilled Chicken Salad", price: "$17.95", description: "Lettuce, cucumber, tomato, green onion, cilantro, shallot, lime dressing" },
      { name: "Grilled Beef Salad", price: "$18.95", description: "Lettuce, cucumber, tomato, green onion, cilantro, shallot, lime dressing" },
      { name: "Glass Noodle Salad", price: "$18.95", description: "Ground pork, shrimp, green onion, cilantro, shallot, lime dressing" },
      { name: "Num Tok Pork Salad", price: "$18.95", description: "Grilled pork, roasted rice powder, shallot, green onion, cilantro, lime dressing" },
      { name: "Num Tok Beef Salad", price: "$19.95", description: "Grilled beef, roasted rice powder, shallot, green onion, cilantro, lime dressing" },
      { name: "Raw Shrimp Salad", price: "$18.95", description: "Tomato, carrot, cilantro, cabbage, lime dressing" },
      { name: "Raw Crab Salad", price: "$20.95", description: "Tomato, green bean, garlic, lime dressing" },
      { name: "Papaya Salad", price: "$15.95", tag: "Popular" },
    ],
  },
  {
    id: "soups",
    title: "Soups",
    items: [
      { name: "Tom Yum Soup", price: "$17.95", description: "Lemongrass, lime, mushroom, tomato, cilantro, chili shrimp oil", tag: "Popular" },
      { name: "Tom Kha Soup", price: "$18.95", description: "Coconut milk, lemongrass, lime, mushroom, tomato, cilantro, chili shrimp oil" },
      { name: "Veggie Tofu Soup", price: "$17.95", description: "Cabbage, onion, green onion, carrot", tag: "Vegetarian" },
      { name: "Wonton Soup", price: "$17.95", description: "Chicken wonton, bok choy, green onion" },
    ],
  },
  {
    id: "noodle-soup",
    title: "Noodle Soup",
    items: [
      { name: "Boat Noodle Soup", price: "$18.95", description: "Thin noodle, beef balls, sprout, green onion, basil, garlic oil, crispy pork rinds", tag: "Signature" },
      { name: "Tom Yum Noodle Soup", price: "$18.95", description: "Flat noodle, shrimp, pork, fish cake, fish balls, nut, lime, sprout, green onion" },
      { name: "Tae Jeiw Noodle", price: "$18.95", description: "Flat noodle, shrimp, pork, fish cake, fish balls, lime, sprout, green onion" },
      { name: "Khao Soi Noodle", price: "$18.95", description: "Choice of protein, egg noodle, shallot, green onion, sprout, garlic, pickled cabbage" },
      { name: "Yen Ta Foh Noodle Soup", price: "$19.95", description: "Pink noodle" },
    ],
  },
  {
    id: "curries",
    title: "Curries",
    items: [
      { name: "Yellow Curry", price: "$17.95", description: "Choice of protein, curry paste, coconut milk, potato, carrot", tag: "Popular" },
      { name: "Red Curry", price: "$17.95", description: "Choice of protein, curry paste, coconut milk, bamboo, green bean, bell pepper, basil", tag: "Popular" },
      { name: "Green Curry", price: "$17.95", description: "Choice of protein, curry paste, coconut milk, eggplant, bamboo, green bean, pea carrot, bell pepper, basil", tag: "Popular" },
      { name: "Penang Curry", price: "$17.95", description: "Choice of protein, curry paste, coconut milk, bell pepper, lime leaves" },
    ],
  },
  {
    id: "pan-fried-noodles",
    title: "Pan Fried Noodles",
    items: [
      { name: "Pad Thai Noodle", price: "$17.95", description: "Choice of protein, thin noodle, egg, sprout, green onion", tag: "Popular" },
      { name: "Pad See-Ew Noodle", price: "$17.95", description: "Choice of protein, flat noodle, sweet soy sauce, egg, broccoli, carrot", tag: "Popular" },
      { name: "Pad Kee Mao Noodle", price: "$17.95", description: "Choice of protein, flat noodle, basil, onion, bell pepper, mushroom, garlic", tag: "Popular" },
      { name: "Rad Na Fried Noodle", price: "$17.95", description: "Choice of protein, flat noodle, gravy, broccoli, carrot, garlic, soy bean", tag: "Popular" },
      { name: "Chow Mein Noodle", price: "$17.95", description: "Choice of protein, yakisoba, cabbage, mushroom, carrot, broccoli, onion, green onion, garlic" },
      { name: "Pad Woon Sen Noodle", price: "$17.95", description: "Choice of protein, glass noodle, egg, cabbage, tomato, mushroom, garlic, onion, green onion" },
      { name: "Kai Kua Fried Noodle", price: "$17.95", description: "Choice of protein, flat noodle, egg, sprout, green onion, lettuce" },
    ],
  },
  {
    id: "entrees",
    title: "Entrees",
    items: [
      { name: "Spicy Basil Entree", price: "$17.95", description: "Choice of protein, basil, garlic, bell pepper, onion, green bean" },
      { name: "Prik King Entree", price: "$17.95", description: "Choice of protein, chili paste, curry paste, bell pepper, green bean" },
      { name: "Garlic Pepper Entree", price: "$17.95", description: "Choice of protein, garlic, cabbage, green onion" },
      { name: "Sweet and Sour Entree", price: "$17.95", description: "Choice of protein, tomato sauce, onion, pineapple, bell pepper, cucumber, green onion" },
      { name: "Broccoli Entree", price: "$17.95", description: "Choice of protein, garlic, mushroom" },
      { name: "Green Beans Entree", price: "$17.95", description: "Choice of protein, stir-fried, garlic" },
      { name: "Ginger Entree", price: "$17.95", description: "Choice of protein, bell pepper, onion, green onion, mushroom, garlic" },
      { name: "Mixed Veggies Entree", price: "$17.95", description: "Choice of protein, stir-fried, cabbage, broccoli, onion, mushroom, carrot" },
      { name: "Orange Chicken Entree", price: "$17.95", description: "Fried, orange sauce, carrot, sesame seeds" },
      { name: "Cashew Nut Entree", price: "$17.95", description: "Choice of protein, garlic, bell pepper, carrot, onion, green onion, chili oil" },
      { name: "Eggplant Entree", price: "$17.95", description: "Choice of protein, basil, bell pepper, onion, soy bean" },
    ],
  },
  {
    id: "entrees-special",
    title: "Entrees Special",
    items: [
      { name: "Cashew Fish Fillet", price: "$20.95", description: "Garlic, bell pepper, carrot, onion, green onion, chili oil" },
      { name: "Crispy Chicken Cashew Entree", price: "$18.95", description: "Garlic, bell pepper, carrot, onion, green onion, chili oil" },
      { name: "Ginger Fish Fillet", price: "$20.95", description: "Steamed fish, bell pepper, onion, green onion, mushroom, garlic" },
      { name: "Basil Fish Fillet", price: "$20.95", description: "Fried fish, basil, garlic, bell pepper, onion, green bean" },
    ],
  },
  {
    id: "fried-rice",
    title: "Fried Rice",
    items: [
      { name: "Thai Fried Rice", price: "$17.95", description: "Choice of protein, egg, onion, tomato", tag: "Popular" },
      { name: "Basil Fried Rice", price: "$17.95", description: "Choice of protein, basil, bell pepper, onion, green onion" },
    ],
  },
  {
    id: "special-fried-rice",
    title: "Special Fried Rice",
    items: [
      { name: "Crab Fried Rice", price: "$20.95", description: "Real crab meat, egg, onion, tomato, crab paste", tag: "Popular" },
      { name: "Spicy Shrimp Paste Fried Rice", price: "$20.95", description: "Egg, shrimp paste, onion, green onion" },
      { name: "Pineapple Fried Rice", price: "$20.95", description: "Chicken, shrimp, egg, raisin, cashew nut, curry powder, Chinese sausage, pea carrot", tag: "Popular" },
      { name: "Pork Rib Fried Rice", price: "$22.95", description: "Egg, garlic, sweet sauce" },
      { name: "South Sea Fried Rice", price: "$23.95", description: "Shrimp, fish, mussel, squid, imitation crab, egg, bell pepper, basil, chili oil" },
      { name: "Fried Chicken over Fried Rice", price: "$22.95", description: "Egg, pea carrot, cheese wonton, cucumber" },
      { name: "American Fried Rice", price: "$20.95", description: "Pork, shrimp, egg, raisin, Chinese sausage, ketchup, tomato, green onion, pea carrot" },
    ],
  },
  {
    id: "special-signature",
    title: "Special Signature",
    items: [
      { name: "Moo Yang", price: "$19.95", description: "Charbroiled pork, spicy lime sauce on the side" },
      { name: "Fried Pork Rib", price: "$19.95", description: "Garlic onion sweet sauce on the side" },
      { name: "Kai Yang", price: "$19.95", description: "Thai style grilled chicken legs and thighs" },
      { name: "Crying Tiger", price: "$20.95", description: "Grilled beef with lime sauce on the side", tag: "Popular" },
      { name: "Spicy Fish Fillet", price: "$20.95", description: "Fried, sauteed, bell pepper, curry paste, chili secret sauce, basil" },
      { name: "Hainan Chicken", price: "$19.95" },
    ],
  },
  {
    id: "lunch-specials",
    title: "Lunch Specials",
    items: [
      { name: "Spicy Basil Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Prik King Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Mixed Vegetable Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Sweet and Sour Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Broccoli Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Ginger Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Orange Chicken Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Green Beans Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Eggplant Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Cashew Nut Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Yellow Curry Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Red Curry Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Green Curry Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Panang Curry Lunch Special", price: "$14.95", description: "Served with rice, salad, and egg roll" },
      { name: "Pad Thai Lunch Special", price: "$14.95", description: "Served with salad and egg roll" },
      { name: "Pad See Ew Lunch Special", price: "$14.95", description: "Served with salad and egg roll" },
      { name: "Pad Kee Mao Lunch Special", price: "$14.95", description: "Served with salad and egg roll" },
      { name: "Chow Mein Lunch Special", price: "$14.95", description: "Served with salad and egg roll" },
      { name: "Kai Kua Lunch Special", price: "$14.95", description: "Served with salad and egg roll" },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      { name: "Mango Sticky Rice", price: "$14.95", tag: "Popular" },
      { name: "Roti", price: "$6.95" },
      { name: "Fried Banana", price: "$9.95" },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    items: [
      { name: "Thai Tea", price: "$6.95", tag: "Popular" },
      { name: "Thai Coffee", price: "$6.95" },
      { name: "Iced Green Tea", price: "$5.95" },
      { name: "Soda", price: "$3.50" },
    ],
  },
  {
    id: "side-order",
    title: "Side Order",
    items: [
      { name: "Jasmine Rice", price: "$3.00" },
      { name: "Brown Rice", price: "$3.50" },
      { name: "Sticky Rice", price: "$3.50" },
      { name: "Steamed Veggies", price: "$4.00" },
      { name: "Steamed Noodle", price: "$4.00" },
    ],
  },
];

export type FanFavorite = {
  name: string;
  price: string;
  description: string;
  tag: string;
};

export const fanFavorites: FanFavorite[] = [
  {
    name: "Boat Noodle Soup",
    price: "$18.95",
    description:
      "A rich, dark broth built on a Thai street-food classic — thin noodles, beef balls, crispy pork rinds, basil, and garlic oil.",
    tag: "Signature",
  },
  {
    name: "Pad Thai",
    price: "$17.95",
    description: "The most-reviewed dish on the menu — thin noodles, egg, sprouts, and green onion, wok-tossed to order.",
    tag: "Most Popular",
  },
  {
    name: "Green Curry",
    price: "$17.95",
    description: "Coconut milk, eggplant, bamboo, and basil simmered with green curry paste — a Grubhub best seller.",
    tag: "Best Seller",
  },
  {
    name: "Crying Tiger",
    price: "$20.95",
    description: "Charbroiled beef, sliced thin and served with a bright, spicy lime sauce on the side.",
    tag: "Signature",
  },
  {
    name: "Pineapple Fried Rice",
    price: "$20.95",
    description: "Chicken and shrimp fried rice with raisin, cashew, curry powder, and Chinese sausage.",
    tag: "Best Seller",
  },
  {
    name: "Chicken Satay",
    price: "$16.95",
    description: "Grilled chicken skewers with peanut sauce on the side — a lunch-and-appetizer favorite.",
    tag: "Best Seller",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  location: string;
  source: "Yelp" | "Grubhub";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "My mom and grandma come here all the time and they're always talking about the boat noodles, so I finally had a chance to swing by. The broth was so good I almost drank the whole bowl.",
    author: "Tiffany N.",
    location: "West Covina, CA",
    source: "Yelp",
  },
  {
    quote:
      "The pad Thai was flavorful and well-balanced — not too sweet — and the noodles had the perfect texture. The Panang curry was rich, creamy, and packed with flavor. Service was another highlight.",
    author: "Emily C.",
    location: "Chino Hills, CA",
    source: "Yelp",
  },
  {
    quote:
      "Love this little neighborhood gem. Green curry is on the sweet side and I enjoy it like that. Service is always served with a smile. Support local!",
    author: "Ruby K.",
    location: "Fullerton, CA",
    source: "Yelp",
  },
  {
    quote:
      "Amazing food. Just the best in miles around. Been coming here for a couple years. Best yellow curry as well.",
    author: "Christopher H.",
    location: "Corona, CA",
    source: "Yelp",
  },
  {
    quote:
      "Best Thai food in the area — large portions and the lunch special is the best deal in town.",
    author: "Nancy M.",
    location: "Chino Hills, CA",
    source: "Yelp",
  },
  {
    quote:
      "I've been coming here since they opened. It's truly one of a kind — no comparison to any other Thai food restaurant. Try it, you'll love it too!",
    author: "Yolanda D.",
    location: "Visalia, CA",
    source: "Yelp",
  },
];

export const faqs = [
  {
    question: "Do you take reservations?",
    answer:
      "Yes — Thai Corner takes reservations for dine-in, and the dining room is a good fit for both small groups and larger parties.",
  },
  {
    question: "Can I order delivery or pickup?",
    answer:
      "Yes. Order directly through Grubhub for delivery, or call ahead at (909) 627-6189 for pickup.",
  },
  {
    question: "How spicy is the food?",
    answer:
      "Dishes are prepared Thai-style spicy by default. Let your server know your spice preference when you order — every dish can be adjusted.",
  },
  {
    question: "Do you cater?",
    answer:
      "Yes. Reach out through the catering request form with your event date and headcount, and the team will follow up with options.",
  },
  {
    question: "Is there parking?",
    answer:
      "Free parking is available right outside, in the plaza shared with Stater Bros. Markets.",
  },
];
