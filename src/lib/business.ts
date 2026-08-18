export const business = {
  businessName: "Alisha Empire Salon",
  tagline: "Hair · Skin · Makeup · Nails",
  phone: "+91-9899130018",
  phoneTel: "+919899130018",
  secondaryPhone: "+91-7838480808",
  secondaryPhoneTel: "+917838480808",
  email: "contact@alishaempiresalon.com",
  appointmentEmail: "alishamehta97@gmail.com",
  address: {
    line1: "J-13/59, Basement 1",
    line2: "Rajouri Garden",
    city: "Delhi",
    postalCode: "110027",
    country: "IN",
  },
  addressFull: "J-13/59, Basement 1, Rajouri Garden, Delhi 110027",
  hours: {
    label: "Monday – Sunday",
    time: "11:00 AM – 7:00 PM",
    short: "Open Daily · 11:00 AM – 7:00 PM",
  },
  instagram: "https://www.instagram.com/alishamehta000/",
  website: "https://alishaempiresalon.com/",
  whatsapp: "https://wa.me/917838480808?text=" +
    encodeURIComponent(
      "Hi Alisha Empire Salon, I'd like to know more about your services and book an appointment.",
    ),
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Alisha Empire Salon, J-13/59, Basement 1, Rajouri Garden, Delhi 110027"),
} as const;
