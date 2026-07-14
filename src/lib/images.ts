// Curated, verified Unsplash placeholder photography for Kingsman Barber Co.
// Each entry includes a width/height hint used for masonry + aspect-ratio boxes.

export type Img = { src: string; alt: string; width: number; height: number };

const u = (path: string, w = 1600) => `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=80`;

export const heroImage: Img = {
  src: u("photo-1585747860715-2ba37e788b70", 2000),
  alt: "Dim, moody barbershop interior with exposed brick, brass pendant lights and black leather chairs",
  width: 2000,
  height: 1333,
};

export const servicesImages: Record<string, Img> = {
  haircuts: { src: u("photo-1599351431202-1e0f0137899a"), alt: "Barber using clippers on a client's fade, tattooed forearm in frame", width: 1200, height: 1500 },
  "skin-fades": { src: u("photo-1520338661084-680395057c93"), alt: "Barber precision-cutting a client's skin fade with a comb and scissors", width: 1200, height: 1500 },
  "beard-trims": { src: u("photo-1517832606299-7ae9b720a186"), alt: "Black and white close-up of scissors trimming a full beard", width: 1200, height: 1500 },
  "hot-towel-shave": { src: u("photo-1533808232502-bee53575c3af"), alt: "Barber shaving a client's face with a straight razor, towel draped over shoulder", width: 1200, height: 800 },
  "kids-cuts": { src: u("photo-1704072650662-76df3af134a7"), alt: "Young boy getting a haircut in the barbershop chair", width: 1200, height: 1500 },
  "senior-cuts": { src: u("photo-1779595912196-f5f3fcc3970b"), alt: "Distinguished grey-haired barber giving a client a precise haircut", width: 1200, height: 800 },
  "hair-styling": { src: u("photo-1593702275687-f8b402bf1fb5"), alt: "Barber styling a client's textured crop with scissors", width: 1200, height: 1500 },
  "hair-wash": { src: u("photo-1672642150262-6edcbffa463e"), alt: "Client having their hair rinsed at a barbershop wash basin", width: 1200, height: 800 },
  "luxury-grooming": { src: u("photo-1773933554870-eefc9b315195"), alt: "Illuminated vintage barber pole glowing at night", width: 1200, height: 1800 },
};

export const teamImages: Img[] = [
  { src: u("photo-1769636929354-59165ba73c7e"), alt: "Portrait of Marcus, lead barber, smiling with arms crossed", width: 900, height: 1125 },
  { src: u("photo-1783430455894-9858f0efcb06"), alt: "Portrait of Dario, fade specialist, looking over his shoulder", width: 900, height: 1125 },
  { src: u("photo-1779466795598-9f40d720bbfb"), alt: "Portrait of Theo, beard specialist, arms crossed under dramatic light", width: 900, height: 1125 },
  { src: u("photo-1708796636386-813250cd2f68"), alt: "Portrait of Victor, master barber, grey hair and beard", width: 900, height: 1125 },
];

export const aboutImages = {
  history: { src: u("photo-1675599193990-33d71150902b", 1800), alt: "Classic barbershop with exposed brick walls and wooden floors", width: 1800, height: 1200 },
  craft: { src: u("photo-1647140655214-e4a2d914971f", 1800), alt: "Barber concentrating while precision-cutting a client's hair with scissors", width: 1800, height: 1200 },
};

export const galleryImages: Img[] = [
  { src: u("photo-1493256338651-d82f7acb2b38"), alt: "Close-up of clippers shaping a fade, tattooed arm", width: 1200, height: 1500 },
  { src: u("photo-1621605815971-fbc98d665033"), alt: "Flat lay of barber tools and grooming products on dark wood", width: 1200, height: 900 },
  { src: u("photo-1622286342621-4bd786c2447c"), alt: "Barber cutting a client's hair with focus", width: 1200, height: 1500 },
  { src: u("photo-1585747860715-2ba37e788b70"), alt: "Barbershop interior with brick walls and pendant lighting", width: 1200, height: 800 },
  { src: u("photo-1567894340315-735d7c361db0"), alt: "Barber trimming a client's curly hair", width: 1200, height: 1500 },
  { src: u("photo-1781455589910-d5bd2132d3dc"), alt: "Black and white wide shot of barbershop interior with customers", width: 1200, height: 800 },
  { src: u("photo-1653875700329-a7c8aca94c95"), alt: "Hands wrapping a hot towel around a client's face", width: 1200, height: 1500 },
  { src: u("photo-1704072650662-76df3af134a7"), alt: "Young boy mid-haircut looking at camera", width: 1200, height: 1500 },
  { src: u("photo-1779595912196-f5f3fcc3970b"), alt: "Senior client relaxing during a haircut", width: 1200, height: 800 },
  { src: u("photo-1761148438883-e34e0289a214"), alt: "Barber shaving a client's beard with a straight razor", width: 1200, height: 1500 },
  { src: u("photo-1533808232502-bee53575c3af"), alt: "Close-up of a straight razor mid-shave", width: 1200, height: 900 },
  { src: u("photo-1520338661084-680395057c93"), alt: "Barber cutting a precise skin fade", width: 1200, height: 1500 },
  { src: u("photo-1593702275687-f8b402bf1fb5"), alt: "Barber styling hair with scissors and comb", width: 1200, height: 1500 },
  { src: u("photo-1675599193990-33d71150902b"), alt: "Wide shot of brick-walled barbershop with wooden floors", width: 1200, height: 800 },
  { src: u("photo-1503951914875-452162b0f3f1"), alt: "Barber trimming a client's beard, leaning back in the chair", width: 1200, height: 1500 },
  { src: u("photo-1773933554870-eefc9b315195"), alt: "Illuminated vintage barber pole glowing at night", width: 1200, height: 1800 },
];

export const productImages: Record<string, Img> = {
  pomade: { src: u("photo-1775126251039-214af64257ff"), alt: "Stacked jars of grease, matte and clay pomade", width: 1000, height: 1250 },
  wax: { src: u("photo-1775126454572-86a56047b286"), alt: "Amber styling balm bottle on a bathroom shelf", width: 1000, height: 1250 },
  clay: { src: u("photo-1775127741393-2b571811bb01"), alt: "Hand scooping matte clay pomade from a jar", width: 1000, height: 1250 },
  "sea-salt-spray": { src: u("photo-1705592653599-7d1657b7f969"), alt: "Amber trigger spray bottle for texturizing sea salt spray", width: 1000, height: 1250 },
  "beard-oil": { src: u("photo-1777740732168-8ca9b34c975c"), alt: "Dark glass beard oil bottle with dropper on a black surface", width: 1000, height: 1250 },
  shampoo: { src: u("photo-1775126454577-4846f3e55cc5"), alt: "Botanical shampoo bottle with pump dispenser", width: 1000, height: 1250 },
  conditioner: { src: u("photo-1608571423902-eed4a5ad8108"), alt: "Amber glass conditioner bottle on a wooden pedestal", width: 1000, height: 1250 },
  "gift-card": { src: u("photo-1780744871777-fec13139d281"), alt: "Brown leather gift box with a gold clasp", width: 1000, height: 1250 },
};

export const testimonialAvatars: Img[] = [
  { src: u("photo-1618077360395-f3068be8e001", 200), alt: "Portrait of a smiling client with glasses and a beard", width: 200, height: 200 },
  { src: u("photo-1493666438817-866a91353ca9", 200), alt: "Portrait of a smiling client", width: 200, height: 200 },
  { src: u("photo-1562004760-aceed7bb0fe3", 200), alt: "Portrait of a client in a black button-up shirt", width: 200, height: 200 },
  { src: u("photo-1511921925723-dc0bb7972704", 200), alt: "Portrait of a client in a black shirt", width: 200, height: 200 },
  { src: u("photo-1774813958486-4c180dcda729", 200), alt: "Portrait of a client in a suit jacket", width: 200, height: 200 },
];
