/* =========================================================
   PRODUCTS  —  add, remove or edit items here.

   Each product looks like this:
   {
     id: "unique-id",                // any unique text, no spaces
     name: "Product name",
     category: "brakes",             // one of the category ids below
     price: 450,
     oldPrice: 550,                  // optional: shows a discount badge
     brand: "Bosch",                 // part manufacturer
     fits: ["Toyota", "Hyundai"],    // car brands it fits ("All" = universal)
     stock: 12,                      // 0 = out of stock
     image: "images/my-photo.jpg",   // optional: put photos in an "images" folder
     description: "Short description"
   }
   ========================================================= */

window.CATEGORIES = [
  { id: "engine",      name: "Engine",       icon: "engine" },
  { id: "brakes",      name: "Brakes",       icon: "brake" },
  { id: "filters",     name: "Filters",      icon: "filter" },
  { id: "oils",        name: "Oils & Fluids",icon: "oil" },
  { id: "electrical",  name: "Electrical",   icon: "battery" },
  { id: "suspension",  name: "Suspension",   icon: "shock" },
  { id: "lighting",    name: "Lighting",     icon: "bulb" },
  { id: "tires",       name: "Tires & Wheels", icon: "tire" },
  { id: "accessories", name: "Accessories",  icon: "star" }
];

window.PRODUCTS = [
  { id: "p1",  name: "Ceramic Front Brake Pads", category: "brakes", price: 650, oldPrice: 780, brand: "Brembo", fits: ["Toyota", "Hyundai", "Kia"], stock: 24, description: "Low-dust ceramic pads with quiet braking and long life. Sold as a set of 4 for one axle." },
  { id: "p2",  name: "Brake Disc Rotor (Pair)", category: "brakes", price: 1450, brand: "Bosch", fits: ["Toyota", "Nissan"], stock: 8, description: "Vented front brake discs, precision balanced for smooth stopping. Pair." },
  { id: "p3",  name: "Engine Oil 5W-30 Fully Synthetic 4L", category: "oils", price: 1150, oldPrice: 1290, brand: "Mobil 1", fits: ["All"], stock: 40, description: "Fully synthetic oil for modern petrol engines. Excellent protection in hot weather." },
  { id: "p4",  name: "Oil Filter", category: "filters", price: 120, brand: "Mann", fits: ["Toyota", "Hyundai", "Kia", "Nissan"], stock: 60, description: "High-efficiency oil filter. Replace with every oil change." },
  { id: "p5",  name: "Air Filter", category: "filters", price: 180, brand: "Mann", fits: ["Hyundai", "Kia"], stock: 35, description: "Improves engine breathing and fuel economy. Easy to install." },
  { id: "p6",  name: "Cabin AC Filter (Carbon)", category: "filters", price: 220, brand: "Bosch", fits: ["Toyota", "Hyundai", "Kia", "Nissan", "Chevrolet"], stock: 30, description: "Activated carbon filter that blocks dust, pollen and bad smells." },
  { id: "p7",  name: "Spark Plugs Iridium (Set of 4)", category: "engine", price: 960, brand: "NGK", fits: ["Toyota", "Nissan", "Mitsubishi"], stock: 15, description: "Iridium spark plugs for stronger spark, better ignition and fuel savings." },
  { id: "p8",  name: "Timing Belt Kit", category: "engine", price: 2350, oldPrice: 2600, brand: "Gates", fits: ["Hyundai", "Kia"], stock: 6, description: "Complete kit: belt, tensioner and idler pulley." },
  { id: "p9",  name: "Car Battery 70Ah", category: "electrical", price: 3900, brand: "Varta", fits: ["All"], stock: 10, description: "Maintenance-free battery with strong cold cranking. 18-month warranty." },
  { id: "p10", name: "Alternator", category: "electrical", price: 5200, brand: "Denso", fits: ["Toyota"], stock: 0, description: "Remanufactured alternator, tested to OEM specs." },
  { id: "p11", name: "Front Shock Absorber", category: "suspension", price: 1750, brand: "KYB", fits: ["Hyundai", "Kia", "Chevrolet"], stock: 12, description: "Gas shock absorber for a smooth and stable ride. Price per piece." },
  { id: "p12", name: "Stabilizer Link", category: "suspension", price: 340, brand: "Lemförder", fits: ["Renault", "Peugeot", "Skoda"], stock: 20, description: "Removes clunking noise over bumps. Price per piece." },
  { id: "p13", name: "LED Headlight Bulbs H4 (Pair)", category: "lighting", price: 890, oldPrice: 1100, brand: "Philips", fits: ["All"], stock: 25, description: "6000K bright white LED, plug & play, up to 3x brighter than halogen." },
  { id: "p14", name: "Fog Lamp Set", category: "lighting", price: 1250, brand: "Osram", fits: ["Toyota", "Nissan"], stock: 7, description: "Fog lamps with wiring harness and switch." },
  { id: "p15", name: "Tire 195/65 R15", category: "tires", price: 2900, brand: "Michelin", fits: ["All"], stock: 16, description: "Comfortable, quiet tire with excellent wet grip. Price per tire." },
  { id: "p16", name: "Coolant Antifreeze 4L", category: "oils", price: 380, brand: "Prestone", fits: ["All"], stock: 45, description: "Ready-to-use coolant that protects against overheating." },
  { id: "p17", name: "Leather Steering Wheel Cover", category: "accessories", price: 290, brand: "Turbo", fits: ["All"], stock: 50, description: "Anti-slip, breathable cover that fits 37–39 cm wheels." },
  { id: "p18", name: "Magnetic Phone Holder", category: "accessories", price: 250, oldPrice: 320, brand: "Baseus", fits: ["All"], stock: 70, description: "Strong magnet, 360° rotation, fits AC vents." },
  { id: "p19", name: "Floor Mats Set (5 pcs)", category: "accessories", price: 750, brand: "Turbo", fits: ["All"], stock: 18, description: "Waterproof rubber mats, easy to clean." },
  { id: "p20", name: "Dash Camera Full HD", category: "accessories", price: 1650, brand: "70mai", fits: ["All"], stock: 9, description: "1080p recording, night vision, loop recording and G-sensor." }
];
