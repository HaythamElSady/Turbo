/* =========================================================
   PRODUCTS  —  add, remove or edit items here.

   Each product looks like this:
   {
     id: "unique-id",                     // any unique text, no spaces
     name:  "Product name",               // English name
     nameAr: "اسم المنتج",                // Arabic name
     category: "brakes",                  // one of the category ids below
     price: 450,
     oldPrice: 550,                       // optional: shows a discount badge
     brand: "Bosch",                      // part manufacturer
     fits: ["Toyota", "Hyundai"],         // car brands it fits ("All" = universal)
     stock: 12,                           // 0 = out of stock
     image: "images/my-photo.jpg",        // optional: put photos in the "images" folder
     description:   "Short description",  // English
     descriptionAr: "وصف قصير"            // Arabic
   }
   ========================================================= */

window.CATEGORIES = [
  { id: "engine",      name: "Engine",         nameAr: "المحرك",           icon: "engine" },
  { id: "brakes",      name: "Brakes",         nameAr: "الفرامل",          icon: "brake" },
  { id: "filters",     name: "Filters",        nameAr: "الفلاتر",          icon: "filter" },
  { id: "oils",        name: "Oils & Fluids",  nameAr: "زيوت وسوائل",      icon: "oil" },
  { id: "electrical",  name: "Electrical",     nameAr: "كهرباء",           icon: "battery" },
  { id: "suspension",  name: "Suspension",     nameAr: "العفشة",           icon: "shock" },
  { id: "lighting",    name: "Lighting",       nameAr: "الإضاءة",          icon: "bulb" },
  { id: "tires",       name: "Tires & Wheels", nameAr: "إطارات وجنوط",     icon: "tire" },
  { id: "accessories", name: "Accessories",    nameAr: "إكسسوارات",        icon: "star" }
];

window.PRODUCTS = [
  { id: "p1",  name: "Ceramic Front Brake Pads", nameAr: "تيل فرامل أمامي سيراميك", category: "brakes", price: 650, oldPrice: 780, brand: "Brembo", fits: ["Toyota", "Hyundai", "Kia"], stock: 24,
    description: "Low-dust ceramic pads with quiet braking and long life. Sold as a set of 4 for one axle.",
    descriptionAr: "تيل سيراميك قليل الغبار، فرملة هادئة وعمر طويل. طقم ٤ قطع لمحور واحد." },
  { id: "p2",  name: "Brake Disc Rotor (Pair)", nameAr: "طنبورة فرامل (زوج)", category: "brakes", price: 1450, brand: "Bosch", fits: ["Toyota", "Nissan"], stock: 8,
    description: "Vented front brake discs, precision balanced for smooth stopping. Pair.",
    descriptionAr: "طنابير فرامل أمامية مهواة، موزونة بدقة لفرملة ناعمة. زوج." },
  { id: "p3",  name: "Engine Oil 5W-30 Fully Synthetic 4L", nameAr: "زيت محرك 5W-30 تخليقي بالكامل ٤ لتر", category: "oils", price: 1150, oldPrice: 1290, brand: "Mobil 1", fits: ["All"], stock: 40,
    description: "Fully synthetic oil for modern petrol engines. Excellent protection in hot weather.",
    descriptionAr: "زيت تخليقي بالكامل لمحركات البنزين الحديثة. حماية ممتازة في الجو الحار." },
  { id: "p4",  name: "Oil Filter", nameAr: "فلتر زيت", category: "filters", price: 120, brand: "Mann", fits: ["Toyota", "Hyundai", "Kia", "Nissan"], stock: 60,
    description: "High-efficiency oil filter. Replace with every oil change.",
    descriptionAr: "فلتر زيت عالي الكفاءة. يُغيَّر مع كل تغيير زيت." },
  { id: "p5",  name: "Air Filter", nameAr: "فلتر هواء", category: "filters", price: 180, brand: "Mann", fits: ["Hyundai", "Kia"], stock: 35,
    description: "Improves engine breathing and fuel economy. Easy to install.",
    descriptionAr: "يحسّن تنفس المحرك ويوفّر البنزين. سهل التركيب." },
  { id: "p6",  name: "Cabin AC Filter (Carbon)", nameAr: "فلتر تكييف كربون", category: "filters", price: 220, brand: "Bosch", fits: ["Toyota", "Hyundai", "Kia", "Nissan", "Chevrolet"], stock: 30,
    description: "Activated carbon filter that blocks dust, pollen and bad smells.",
    descriptionAr: "فلتر كربون نشط يمنع الأتربة وحبوب اللقاح والروائح الكريهة." },
  { id: "p7",  name: "Spark Plugs Iridium (Set of 4)", nameAr: "بوجيهات إيريديوم (طقم ٤)", category: "engine", price: 960, brand: "NGK", fits: ["Toyota", "Nissan", "Mitsubishi"], stock: 15,
    description: "Iridium spark plugs for stronger spark, better ignition and fuel savings.",
    descriptionAr: "بوجيهات إيريديوم لشرارة أقوى واشتعال أفضل وتوفير في البنزين." },
  { id: "p8",  name: "Timing Belt Kit", nameAr: "طقم سير كاتينة", category: "engine", price: 2350, oldPrice: 2600, brand: "Gates", fits: ["Hyundai", "Kia"], stock: 6,
    description: "Complete kit: belt, tensioner and idler pulley.",
    descriptionAr: "طقم كامل: سير وشداد وبكرة." },
  { id: "p9",  name: "Car Battery 70Ah", nameAr: "بطارية سيارة ٧٠ أمبير", category: "electrical", price: 3900, brand: "Varta", fits: ["All"], stock: 10,
    description: "Maintenance-free battery with strong cold cranking. 18-month warranty.",
    descriptionAr: "بطارية بدون صيانة بقوة تشغيل عالية. ضمان ١٨ شهر." },
  { id: "p10", name: "Alternator", nameAr: "دينامو", category: "electrical", price: 5200, brand: "Denso", fits: ["Toyota"], stock: 0,
    description: "Remanufactured alternator, tested to OEM specs.",
    descriptionAr: "دينامو مجدد ومختبر حسب مواصفات المصنع." },
  { id: "p11", name: "Front Shock Absorber", nameAr: "مساعد أمامي", category: "suspension", price: 1750, brand: "KYB", fits: ["Hyundai", "Kia", "Chevrolet"], stock: 12,
    description: "Gas shock absorber for a smooth and stable ride. Price per piece.",
    descriptionAr: "مساعد غاز لقيادة ناعمة وثابتة. السعر للقطعة." },
  { id: "p12", name: "Stabilizer Link", nameAr: "مسمار مقص (بيلت)", category: "suspension", price: 340, brand: "Lemförder", fits: ["Renault", "Peugeot", "Skoda"], stock: 20,
    description: "Removes clunking noise over bumps. Price per piece.",
    descriptionAr: "يزيل الخبط والصوت على المطبات. السعر للقطعة." },
  { id: "p13", name: "LED Headlight Bulbs H4 (Pair)", nameAr: "لمبات فانوس LED H4 (زوج)", category: "lighting", price: 890, oldPrice: 1100, brand: "Philips", fits: ["All"], stock: 25,
    description: "6000K bright white LED, plug & play, up to 3x brighter than halogen.",
    descriptionAr: "إضاءة بيضاء 6000K، تركيب مباشر، أقوى حتى ٣ مرات من الهالوجين." },
  { id: "p14", name: "Fog Lamp Set", nameAr: "طقم كشافات ضباب", category: "lighting", price: 1250, brand: "Osram", fits: ["Toyota", "Nissan"], stock: 7,
    description: "Fog lamps with wiring harness and switch.",
    descriptionAr: "كشافات ضباب مع ضفيرة الأسلاك والمفتاح." },
  { id: "p15", name: "Tire 195/65 R15", nameAr: "إطار 195/65 R15", category: "tires", price: 2900, brand: "Michelin", fits: ["All"], stock: 16,
    description: "Comfortable, quiet tire with excellent wet grip. Price per tire.",
    descriptionAr: "إطار مريح وهادئ بتماسك ممتاز على الطرق المبللة. السعر للإطار." },
  { id: "p16", name: "Coolant Antifreeze 4L", nameAr: "مياه رادياتير ٤ لتر", category: "oils", price: 380, brand: "Prestone", fits: ["All"], stock: 45,
    description: "Ready-to-use coolant that protects against overheating.",
    descriptionAr: "سائل تبريد جاهز للاستخدام يحمي من السخونية." },
  { id: "p17", name: "Leather Steering Wheel Cover", nameAr: "جلدة دركسيون", category: "accessories", price: 290, brand: "Turbo", fits: ["All"], stock: 50,
    description: "Anti-slip, breathable cover that fits 37–39 cm wheels.",
    descriptionAr: "جلدة مانعة للانزلاق تناسب الدركسيون من ٣٧ إلى ٣٩ سم." },
  { id: "p18", name: "Magnetic Phone Holder", nameAr: "حامل موبايل مغناطيس", category: "accessories", price: 250, oldPrice: 320, brand: "Baseus", fits: ["All"], stock: 70,
    description: "Strong magnet, 360° rotation, fits AC vents.",
    descriptionAr: "مغناطيس قوي، دوران ٣٦٠ درجة، يركب على فتحة التكييف." },
  { id: "p19", name: "Floor Mats Set (5 pcs)", nameAr: "طقم دواسات أرضية (٥ قطع)", category: "accessories", price: 750, brand: "Turbo", fits: ["All"], stock: 18,
    description: "Waterproof rubber mats, easy to clean.",
    descriptionAr: "دواسات كاوتش ضد المياه وسهلة التنظيف." },
  { id: "p20", name: "Dash Camera Full HD", nameAr: "كاميرا داش Full HD", category: "accessories", price: 1650, brand: "70mai", fits: ["All"], stock: 9,
    description: "1080p recording, night vision, loop recording and G-sensor.",
    descriptionAr: "تسجيل 1080p، رؤية ليلية، تسجيل متواصل وحساس صدمات." }
];
