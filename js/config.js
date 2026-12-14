/* =========================================================
   TURBO STORE SETTINGS  —  edit these values, then save.
   Text that appears in both languages is written as { en: "...", ar: "..." }
   ========================================================= */
window.STORE = {
  name:    { en: "Turbo Auto Service", ar: "توربو لخدمة السيارات" },
  tagline: { en: "Honest Service, Unmatched Quality", ar: "خدمة أمينة، وجودة لا مثيل لها" },

  // Your WhatsApp number in international format, digits only.
  // Example for Egypt: 201001234567  (country code 20 + number without the first 0)
  whatsapp: "201000000000",

  // Your Facebook page
  facebook: "https://www.facebook.com/Turbo.Auto.Service.22",

  // Language the app opens in the first time: "ar", "en", or "auto" (follow the phone's language)
  defaultLanguage: "ar",

  currency: { en: "EGP", ar: "ج.م" },
  deliveryFee: 50,          // flat delivery fee
  freeDeliveryOver: 2000,   // orders above this get free delivery (set 0 to disable)

  // Cities you deliver to (shown in the checkout form)
  cities: [
    { en: "Cairo",      ar: "القاهرة" },
    { en: "Giza",       ar: "الجيزة" },
    { en: "Alexandria", ar: "الإسكندرية" },
    { en: "Mansoura",   ar: "المنصورة" },
    { en: "Tanta",      ar: "طنطا" },
    { en: "Zagazig",    ar: "الزقازيق" },
    { en: "Ismailia",   ar: "الإسماعيلية" },
    { en: "Port Said",  ar: "بورسعيد" },
    { en: "Suez",       ar: "السويس" },
    { en: "Other",      ar: "أخرى" }
  ],

  // Car brands shown in the "Shop by car" filter (names must match the "fits" list in products.js)
  carBrands: ["Toyota", "Hyundai", "Kia", "Nissan", "Chevrolet", "Mitsubishi", "Renault", "Peugeot", "Skoda", "BMW", "Mercedes"],
  carBrandsAr: {
    Toyota: "تويوتا", Hyundai: "هيونداي", Kia: "كيا", Nissan: "نيسان", Chevrolet: "شيفروليه",
    Mitsubishi: "ميتسوبيشي", Renault: "رينو", Peugeot: "بيجو", Skoda: "سكودا", BMW: "بي إم دبليو", Mercedes: "مرسيدس"
  }
};
