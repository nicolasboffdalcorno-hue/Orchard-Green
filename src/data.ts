import { MenuCategory, PopularDish, Review, EventOption, ClosureNotice } from "./types";

export const CLOSURE_NOTICES: ClosureNotice[] = [
  { date: "Friday, June 5", event: "Private Event", facility: "Lounge" },
  { date: "Saturday, June 13", event: "Private Event", facility: "Orchard Green (Full Venue)" },
  { date: "Friday, June 19", event: "Private Event", facility: "Lounge" },
  { date: "Thursday, June 25", event: "Private Event", facility: "Lounge" }
];

export const POPULAR_DISHES: PopularDish[] = [
  {
    name: "Pan Seared Sea Scallops",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAH4fAb5o29Ef5zhy3uyghgb40SapQcYPQqW-c3q165pm3mQ0gLBhpelLVRfMWhZHgIwmYDbeI4LG9dBZlN8p3WiSFnp6cvDx7QU_LP0_8etYurLympIjsd-x8UWi49UEFhVAjIEZw=w400-h500-p-k-no",
    description: "Perfectly caramelized jumbo sea scallops served over a bed of rich saffron risotto, asparagus, and finished with a delicate citrus butter reduction.",
    price: "$46"
  },
  {
    name: "Classic French Escargot",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFrHP3eolb7efsJA4kkMDA2i9RCwbMy70LmqR8KZLpkCKN1cU57nXnhlIYkT10tzhRAxxHj3wB1HZGRZs2MmLLsT20kh1i7d_LHHwPGD8HfkRh4XisyWHa9mUKEXznKetpvbnpjpA=w400-h500-p-k-no",
    description: "Premium French snails baked in a traditional ceramic crock with rich garlic-herb butter, white wine, and melted Parmigiano-Reggiano. Served with warm, artisanal baguette.",
    price: "$18"
  },
  {
    name: "Artisanal Charcuterie Board",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEutb_AbRKU86Lb4RZzbYTGGzXT6mh_X_tU1Olz8iTdAPqRmUeUagby7wi4m0EbNu8JcS3fv4SbbvEVOYASPQDPEZUbUaTWkDfhuSZXJzDlbiUcRG2am1z0J0d_3MfVPUjeKuw=w400-h500-p-k-no",
    description: "An elegant display of hand-selected cured meats, imported cheeses, dried fruits, stone-ground mustard, wildflower honeycomb, and freshly baked crisps.",
    price: "$28"
  },
  {
    name: "Bone-In Cowboy Ribeye",
    imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFZEhaPrtynq8boHJgkNBlgNMlveM0KPKrlX3Usb7nw6wnSw-M0_6nB9l-N_IKRKBBiAT2TTn_SCcvT0LFgz1P8VFscxp3Jj-1_9WmHSFUqeb9CF4Qvuqei5fVw4zXEPk-Q4p1mdQ=w400-h500-p-k-no",
    description: "A majestic 22oz USDA Prime bone-in ribeye, fire-grilled to perfection, topped with maître d'hôtel truffle compound butter, accompanied by roasted fingerling potatoes.",
    price: "$65"
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "appetizers",
    name: "Appetizers",
    items: [
      { name: "Artisanal House Focaccia", description: "Freshly baked daily, rosemary, sea salt, served with extra virgin olive oil and premium balsamic glaze", price: "$8" },
      { name: "Mediterranean Steamed Mussels", description: "Simmered in white wine garlic broth, shallots, fresh parsley, served with grilled country bread", price: "$19" },
      { name: "Gourmet Crab Cakes", description: "Jumbo lump crab meat, spiced remoulade, baby microgreens, lemon wedge", price: "$22" },
      { name: "Pan-Seared Polenta", description: "Creamy polenta cake, wild mushroom ragout, shaved Parmigiano-Reggiano", price: "$16" },
      { name: "Crispy House Falafel", description: "Spiced chickpea croquettes, cucumber-dill tzatziki, pickled red onion, warm pita", price: "$14" },
      { name: "French Escargot Crock", description: "Snails baked in compound garlic-herb butter, Parmigiano-Reggiano, sliced baguette", price: "$18", isPopular: true },
      { name: "Crispy Brussels Sprouts", description: "Flash-fried, pancetta lardons, maple balsamic reduction, toasted pine nuts", price: "$15" },
      { name: "Maple-Glazed Pork Belly", description: "Slow-roasted, sweet potato purée, apple cider reduction, pickled mustard seeds", price: "$18" },
      { name: "Fried Blue Point Oysters", description: "Crisp cornmeal crust, cajun tarragon aioli, dressed microgreens", price: "$20" }
    ]
  },
  {
    id: "boards",
    name: "Gourmet Boards",
    items: [
      { name: "Artisan Cheese Selection", description: "A selection of fine domestic and imported cheeses, seasonal jam, marcona almonds, crostini", price: "$24" },
      { name: "Smoked Fish Platter", description: "House-smoked salmon, trout dip, pickled capers, red onion, herbed cream cheese, flatbread", price: "$26" },
      { name: "Chef's Charcuterie Board", description: "An outstanding selection of cured meats, dry-aged cheeses, pickles, honey, grilled baguette", price: "$28", isPopular: true }
    ]
  },
  {
    id: "soups-salads",
    name: "Soups & Salads",
    items: [
      { name: "Lobster Butternut Squash Bisque", description: "Creamy squash base with sweet lobster claw meat, sherry swirl, toasted pumpkin seeds", price: "$14", isPopular: true },
      { name: "Caramelized French Onion", description: "Rich beef bone broth, sweet onions, sourdough crouton, melted Gruyère and Provolone", price: "$12" },
      { name: "Roasted Beet Salad", description: "Red and golden beets, baby arugula, goat cheese crumbles, candied walnuts, citrus vinaigrette", price: "$14" },
      { name: "Classic Caesar Salad", description: "Crisp romaine hearts, garlic herb croutons, shaved parmesan, house-made Caesar dressing", price: "$13" },
      { name: "Simple Green Salad", description: "Mixed baby greens, English cucumber, heirloom tomatoes, house herb vinaigrette", price: "$11" }
    ]
  },
  {
    id: "entrees",
    name: "Signature Entrées",
    items: [
      { name: "Pan Seared Sea Scallops", description: "Jumbo scallops, saffron risotto, pencil asparagus, lemon-chive butter sauce", price: "$46", isPopular: true },
      { name: "Pan-Roasted Arctic Char", description: "Wild-caught arctic char, fingerling potatoes, haricots verts, blood orange reduction", price: "$39" },
      { name: "Herb-Crusted Whitefish", description: "Flaky local whitefish, lemon herb crust, roasted root vegetables, warm caper emulsion", price: "$36" },
      { name: "Mediterranean Sea Bass", description: "Pan-seared Chilean sea bass, braised fennel, fingerling potatoes, olive-tomato tapenade", price: "$48" },
      { name: "Orchard Green Bouillabaisse", description: "Rich saffron seafood broth with lobster, shrimp, scallops, mussels, fish, rouille crostini", price: "$44" },
      { name: "Sweet Potato Gnocchi", description: "House-made gnocchi, wild mushrooms, baby spinach, brown butter sage sauce, shaved pecorino", price: "$32" },
      { name: "Crispy Skin King Salmon", description: "Atlantic salmon, roasted fingerlings, wild mushrooms, creamy leek coulis", price: "$38" },
      { name: "Slow-Braised Duck Leg", description: "Confit duck leg, parsnip purée, sour cherry reduction, roasted broccolini", price: "$42" },
      { name: "Wild Mushroom Bucatini", description: "Fresh pasta, wild mushrooms, black truffle cream, roasted garlic, baby arugula", price: "$34" },
      { name: "Caribbean Jerk Chicken", description: "Spiced organic half-chicken, red beans and rice, sweet plantains, mango-pineapple salsa", price: "$35" },
      { name: "Thick-Cut Pork Rib Chop", description: "Bone-in pork chop, sweet potato mash, caramelized apples, bourbon glaze", price: "$38" },
      { name: "Pork Loin Saltimbocca", description: "Pork tenderloin wrapped in prosciutto, fresh sage, white wine butter sauce, creamy polenta", price: "$37" },
      { name: "Center-Cut Filet Mignon", description: "8oz USDA Prime beef, yukon gold potato purée, roasted asparagus, red wine demi-glace", price: "$52", isPopular: true },
      { name: "Bone-In \"Cowboy\" Ribeye", description: "22oz prime beef, truffle butter compound, roasted root vegetables, fingerling potatoes", price: "$65", isPopular: true }
    ]
  },
  {
    id: "vegetarian",
    name: "Vegetarian Specialties",
    items: [
      { name: "Wild Mushroom & Asparagus Risotto", description: "Creamy arborio rice, forest mushrooms, asparagus tips, white truffle oil, shaved parmesan", price: "$28" },
      { name: "Cheese Tortellini Alfredo", description: "Artisanal tortellini stuffed with ricotta and romano, creamy garlic Alfredo, green peas, sun-dried tomatoes", price: "$26" }
    ]
  },
  {
    id: "lounge-small-plates",
    name: "Lounge Small Plates",
    note: "Available Sunday through Thursday beginning at 4:00 PM exclusively in our downstairs lounge",
    items: [
      { name: "Orchard Bistro Cheeseburger", description: "Angus beef patty, cheddar, lettuce, tomato, brioche bun, house-cut french fries", price: "$15" },
      { name: "Lounge Chicken Caesar Wrap", description: "Grilled chicken, crisp romaine, house Caesar dressing, spinach tortilla wrap, fries", price: "$14" },
      { name: "Smoked Bacon Burger", description: "Angus patty, applewood smoked bacon, swiss cheese, caramelized onion, BBQ aioli, fries", price: "$17" },
      { name: "Downstairs French Onion Crock", description: "Hearty broth, baked sourdough crouton, thick melted gruyère crust", price: "$12" },
      { name: "Premium Shaved Cheese Steak", description: "Shaved prime rib, sautéed peppers and onions, melted provolone on a toasted hoagie, fries", price: "$18" },
      { name: "Pan Seared Salmon Medallion", description: "4oz salmon, warm quinoa and kale salad, lemon dill yogurt drizzle", price: "$22" },
      { name: "Grilled Herb Chicken Sandwich", description: "Marinated breast, avocado mash, garlic aioli, lettuce, brioche bun, fries", price: "$16" },
      { name: "Crispy Falafel Pita Sandwich", description: "Warm pita stuffed with house falafel, tomatoes, cucumbers, pickles, tzatziki, fries", price: "$15" }
    ]
  },
  {
    id: "children",
    name: "Children's Menu",
    note: "For guests aged 12 and under",
    items: [
      { name: "Kid’s Tortellini Alfredo", description: "Stuffed pasta tossed in rich, creamy butter-parmesan sauce", price: "$12" }
    ]
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      { name: "Belgian Chocolate Flourless Torte", description: "Decadent dark chocolate torte, raspberry coulis, fresh berries, whipped chantilly", price: "$11", isPopular: true },
      { name: "New York Style Cheesecake", description: "Creamy vanilla bean cheesecake, graham cracker crust, strawberry compote", price: "$11" },
      { name: "Fresh Seasonal Berries & Cream", description: "A selection of sweet berries tossed with orange liqueur, vanilla bean whipped cream", price: "$9" },
      { name: "Peanut Butter Chocolate Mousse", description: "Layered smooth peanut butter mousse and chocolate ganache, peanut praline", price: "$11" },
      { name: "Classic Vanilla Bean Crème Brûlée", description: "Rich baked custard, caramelized sugar crust, fresh raspberries", price: "$12", isPopular: true },
      { name: "Rustic Iowa Oat Pie", description: "Warm sweet oats, brown sugar, pecan crust, vanilla bean gelato", price: "$10" }
    ]
  },
  {
    id: "happy-hour",
    name: "Lounge Happy Hour Menu",
    note: "4:00 PM - 6:00 PM | Sunday through Thursday (Dine-in only, downstairs lounge)",
    items: [
      { name: "$2 Off Select Wines", description: "Applies to all high-quality house wines by the glass", price: "-$2.00" },
      { name: "$3 Select Draft Beers", description: "Enjoy premium draft and domestic bottles for just $3", price: "$3.00" }
    ]
  },
  {
    id: "lounge-specials",
    name: "Lounge Weekly Specials",
    note: "Dine-in only in our downstairs lounge",
    items: [
      { name: "$9 Burger & Basket Night", description: "Classic cheeseburger or cheesesteak basket served with fries. Available every Sunday and Thursday", price: "$9.00" },
      { name: "$5 Specialty Cocktails", description: "Chef's selection of premium hand-crafted cocktails. Available every Tuesday and Wednesday", price: "$5.00" }
    ]
  }
];

export const EVENTS: EventOption[] = [
  {
    id: "full-venue",
    title: "Full Venue Reservation",
    subtitle: "Incomparable Scale & Elegance",
    description: "Perfect for grand wedding ceremonies, lavish receptions, and high-end corporate galas. Reserving both of our distinct levels merges the fine-dining dining room with our intimate, speakeasy-style lounge. This configuration grants your guests seamless movement, outstanding service, and a fully personalized, premium culinary experience tailored to up to 150 guests.",
    images: [
      "https://orchardgreenrestaurant.com/wp-content/uploads/2022/05/FLORALS-30-687x1030.jpg",
      "https://orchardgreenrestaurant.com/wp-content/uploads/2022/05/FLORALS-09-687x1030.jpg"
    ]
  },
  {
    id: "private-lounge",
    title: "The Private Downstairs Lounge",
    subtitle: "Intimate, Velvet Speakeasy Atmosphere",
    description: "Ideal for birthday celebrations, corporate networking, rehearsal dinners, and festive cocktail gatherings. The downstairs lounge radiates a cozy, exclusive atmosphere with luxurious seating, fine leather, ambient warm lighting, and a private bar. Features live acoustic music capabilities, custom mixology packages, and small plate service for up to 60 guests.",
    images: [
      "https://orchardgreenrestaurant.com/wp-content/uploads/2022/05/FLORALS-37-687x1030.jpg"
    ]
  },
  {
    id: "semi-private",
    title: "Main Dining Semi-Private Room",
    subtitle: "High-Ceiling Sophistication",
    description: "Perfect for family reunions, premium business lunches, or celebratory milestone dinners. This beautifully framed portion of our main dining room keeps your party integrated with the exquisite restaurant ambiance while providing dedicated staff, custom tasting menus, and relative privacy under towering wood pillars and custom glass chandeliers.",
    images: [
      "https://orchardgreenrestaurant.com/wp-content/uploads/2022/05/FLORALS-09-687x1030.jpg"
    ]
  }
];

export const GUEST_TESTIMONIALS: Review[] = [
  {
    id: "1",
    author: "Han Gao",
    avatarUrl: "https://lh3.googleusercontent.com/a-/ALV-UjWbYdg9r-27zlP8D3ipzhnFx2Ilh95gKQjZypbgbDOsNKbvcKmfNQ=w36-h36-p-rp-mo-ba12-br100",
    rating: 5,
    timeAgo: "4 months ago",
    text: "Orchard Green represents the pinnacle of fine dining in Iowa City. The atmosphere is warm, rich, and impeccably luxurious, perfect for special occasions. We had the pan-seared sea scallops and the cowboy ribeye, and both were cooked to flawless perfection. Service is remarkably attentive without feeling overbearing. Highly recommended!",
    foodRating: 5,
    service: 5,
    ambienceRating: 5,
    pricePerPerson: "US$50-100",
    seatType: "Dinner | Tables",
    noiseLevel: "Lively yet intimate"
  } as any,
  {
    id: "2",
    author: "Juan Santiago",
    avatarUrl: "https://lh3.googleusercontent.com/a-/ALV-UjXq8bC6hQvU2oY7pA3s2DkP_z8g1fHk-J_Lh-g9q8z_jN8=w36-h36-p-rp-mo-ba4-br100",
    rating: 5,
    timeAgo: "a year ago",
    text: "The downstairs lounge is one of Iowa City's best-kept secrets. It has an incredible, intimate speakeasy vibe with awesome live music on selected nights. The $9 burger and cheesesteak basket on Sundays and Thursdays is an unbeatable value for this level of culinary craftsmanship. The cocktails are balanced, creative, and strong. Chef Bryan Herzic has built something truly special here.",
    foodRating: 5,
    service: 4,
    ambienceRating: 5,
    pricePerPerson: "US$30-50",
    seatType: "Lounge | Booths",
    noiseLevel: "Intimate and quiet"
  } as any,
  {
    id: "3",
    author: "The District CR",
    avatarUrl: "https://lh3.googleusercontent.com/a-/ALV-UjV_9_pQY8z-7fG2b8s2DkP_z8g1fHk-J_Lh-g9q8z_jN8=w36-h36-p-rp-mo-ba10-br100",
    rating: 5,
    timeAgo: "6 months ago",
    text: "We hosted our corporate holiday party semi-privately in the main dining room, and our clients were completely blown away. The architectural wooden beams, custom lighting, and beautiful table settings set an immediately premium mood. The lobster butternut squash bisque was absolute heaven, and the ribeye was juicy, flavorful, and perfectly seasoned. Impeccable work by Chef Herzic's kitchen and front-of-house staff.",
    foodRating: 5,
    service: 5,
    ambienceRating: 5,
    pricePerPerson: "US$100+",
    seatType: "Private Dining Room",
    noiseLevel: "Exquisite"
  } as any
];

export const GENERAL_STATS = {
  rating: 4.7,
  totalReviews: 589,
  priceRange: "US$40–100 per person",
  cuisineType: "Innovative American-Mediterranean Fine Dining",
  address: "521 S Gilbert St, Iowa City, IA 52240, United States",
  phone: "+1 319-354-1642",
  email: "orchardgreenrestaurant@gmail.com",
  web: "orchardgreenrestaurant.com"
};
