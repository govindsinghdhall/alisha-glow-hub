export type ServiceCategory =
  | "Hair Services"
  | "Makeup"
  | "Hair Texture"
  | "Hair Treatments"
  | "Hair Extensions";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  slug: string;
}

const make = (
  name: string,
  category: ServiceCategory,
  shortDescription: string,
): Service => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  name,
  category,
  shortDescription,
});

export const services: Service[] = [
  make("Hair Cut", "Hair Services", "A precision cut shaped around your face, hair type and everyday styling."),
  make("Ironing", "Hair Services", "Sleek, smooth, straightened finish for a polished look."),
  make("Global Colouring", "Hair Services", "An even, all-over colour applied across the full head."),
  make("Blow Dry", "Hair Services", "Professional blow dry styling with volume, shine and movement."),
  make("Root Touch Up", "Hair Services", "Refresh regrowth and keep your existing colour looking seamless."),
  make("Shampoo & Conditioning", "Hair Services", "A cleansing and conditioning ritual for soft, manageable hair."),
  make("Head Massage", "Hair Services", "A relaxing massage to unwind and soothe the scalp."),
  make("Roller Setting", "Hair Services", "Classic roller setting for bouncy curls and structured volume."),
  make("Oiling", "Hair Services", "Nourishing oil application to condition hair and scalp."),

  make("Party Makeup", "Makeup", "A polished, camera-ready look for celebrations and nights out."),
  make("Engagement Makeup", "Makeup", "An elegant, refined look designed for your engagement day."),
  make("Bridal & Reception Makeup", "Makeup", "A complete bridal look created for your wedding and reception."),
  make("Base Makeup", "Makeup", "Flawless base, complexion prep and finishing for a natural glow."),
  make("Eye Makeup", "Makeup", "Detailed eye artistry, from soft definition to full glam."),

  make("Rebonding", "Hair Texture", "A straightening service for permanently smoother, sleeker hair."),
  make("Perming", "Hair Texture", "Add lasting curls, waves and texture to your hair."),
  make("Keratin", "Hair Texture", "A smoothing treatment for frizz control, shine and manageability."),
  make("Colour Protection", "Hair Texture", "Care designed to help maintain the vibrancy of coloured hair."),
  make("Smoothening", "Hair Texture", "Softer, smoother, easier-to-style hair with reduced frizz."),

  make("Spa Treatments", "Hair Treatments", "A restorative hair spa ritual for nourishment and shine."),
  make("Volumizing", "Hair Treatments", "Treatments focused on adding body, bounce and fullness."),
  make("Scalp Treatments", "Hair Treatments", "Targeted care to support a healthy, balanced scalp."),
  make("Advanced Moisturising", "Hair Treatments", "Deep hydration for dry, brittle or thirsty hair."),

  make("Clip-In Hair Extensions", "Hair Extensions", "An easy way to add length and volume whenever you want it."),
  make("Halo Extensions", "Hair Extensions", "Lightweight, easy-to-apply extensions with a natural-looking finish."),
  make("Clip-In Bangs", "Hair Extensions", "Instant fringe styling with heat-resistant human hair."),
  make("Messy Bun Scrunchie", "Hair Extensions", "Quick styling for a fuller, effortless bun."),
  make("Coloured Hair Extensions", "Hair Extensions", "Add colour without permanently colouring your natural hair."),
  make("Ponytail Extensions", "Hair Extensions", "Added length and volume with quick application and removal."),
];

export const serviceNames = services.map((s) => s.name);

export const serviceCategories: ServiceCategory[] = [
  "Hair Services",
  "Makeup",
  "Hair Texture",
  "Hair Treatments",
  "Hair Extensions",
];

export const servicesByCategory = (category: ServiceCategory) =>
  services.filter((s) => s.category === category);

export const bookingHref = (serviceName?: string) =>
  serviceName
    ? `/book-appointment?service=${encodeURIComponent(serviceName)}`
    : "/book-appointment";

export const TIME_SLOTS = [
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
] as const;
