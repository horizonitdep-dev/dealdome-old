import real_estate from "@/public/real-estate.svg";
import vehicles from "@/public/vehicles.svg";
import home_and_kitchen from "@/public/home-kitchen.svg";
import fashion_and_beauty from "@/public/fashion-beauty.svg";
import classified from "@/public/classified.svg";
import local_services from "@/public/local-services.svg";

export const categories = [
  {
    href: "/deals",
    label: "Today's Deals",
    items: [
      ["Flash sales", "Bundle offers", "Clearance items"],
      ["Daily discounts", "Seasonal specials", "Open-box deals"],
      ["Limited-time offers", "BOGO deals", "Membership exclusives"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FEletronics.png?alt=media&token=0512bf43-fcf0-4d48-b942-45ef1bc45e36",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGP4/zXz//ElOv9lGBj+R7oz/AcAVS8IrZP5tEUAAAAASUVORK5CYII=",
  },
  {
    href: "/real-estate",
    label: "Real Estate",
    items: [
      ["Apartments for rent", "Villas for sale", "Commercial spaces"],
      ["Vacation homes", "Land plots", "Warehouse leasing"],
      ["Property management", "Real estate agents", "Mortgage services"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FReal%20Estate%201.png?alt=media&token=bf0195bc-fda8-49bc-80ba-cff661c91f03",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGPwaDvwn0He5j+DoOH/o1/+/wMAQAYI3/9b5SAAAAAASUVORK5CYII=",
  },
  {
    href: "/vehicles",
    label: "Vehicles",
    items: [
      ["Sedans", "SUVs", "Motorcycles"],
      ["Commercial trucks", "Boats", "ATVs"],
      ["Car accessories", "Vehicle parts", "Car care kits"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FRectangle%203463586.png?alt=media&token=2a952760-4baa-4141-b193-f7848ceb05af",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGP4dDXl//9vlf95VCX/s/Ay/AMAWncI8IHr2XMAAAAASUVORK5CYII=",
  },
  {
    href: "/home-kitchen",
    label: "Home & Kitchen",
    items: [
      ["Cast iron skillet", "Instant pot", "Microwave oven"],
      ["Knife sets", "Coffee maker", "Stainless cutter"],
      ["Cutting boards", "Electric kettle", "Mixer grinder"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FhOME%20AND%20KITCHEN%201.png?alt=media&token=ee2002a3-8b63-4ce8-922b-36ea673f00dd",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGPomeD2X5SP4X96ktj/3/+X/wMAQS8JAfDVfr4AAAAASUVORK5CYII=",
  },
  {
    href: "/fashion-beauty",
    label: "Fashion & Beauty",
    items: [
      ["Designer dresses", "Luxury watches", "Sunglasses"],
      ["Skincare sets", "Premium perfumes", "Makeup kits"],
      ["Designer bags", "Jewelry sets", "Hair tools"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FFrame%203.png?alt=media&token=cf7d5776-11b9-4845-9884-8733a0ffa60a",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGP4//LS/19r2///P7Povw0Dwz8Ab7wLjaRs/MQAAAAASUVORK5CYII=",
  },
  {
    href: "/electronics",
    label: "Electronics",
    items: [
      ["Smartphones", "Laptops", "Tablets"],
      ["Headphones", "Smartwatches", "Speakers"],
      ["4K TVs", "Gaming consoles", "Camera drones"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FEletronics.png?alt=media&token=0512bf43-fcf0-4d48-b942-45ef1bc45e36",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGNYu/LZfz+PjP/8gtL/3z3//w8AUgsKRSGgsA8AAAAASUVORK5CYII=",
  },
  {
    href: "/classifieds",
    label: "Classified",
    items: [
      ["Used furniture", "Bicycles", "Instruments"],
      ["Books", "Sports gear", "Collectibles"],
      ["Baby items", "Gardening tools", "Pet supplies"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2Fclasified%201.png?alt=media&token=9059a2e1-0be9-4a34-bff2-04301d65cd90",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGP4//LS/19r2///P7Povw0Dwz8Ab7wLjaRs/MQAAAAASUVORK5CYII=",
  },
  {
    href: "/jobs",
    label: "Jobs",
    items: [
      ["Full-time positions", "Part-time gigs", "Remote work"],
      ["Internships", "Freelance projects", "Contract roles"],
    ],
    banner: "",
    blurDataUrl: "",
  },
  {
    href: "/industrial",
    label: "Industrial Equipments",
    items: [
      ["Drill machines", "Industrial mixers", "Concrete cutters"],
      ["Hydraulic jacks", "Air compressors", "Welders"],
      ["Safety gear", "Generators", "Tool kits"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FIndustrial%20Equipment.png?alt=media&token=f95fde98-18db-4c7c-ad34-f600589d91ab",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGP4/7zt/5xe7/+qbAz/TUUY/gEAU3AIUNNMfeoAAAAASUVORK5CYII=",
  },
  {
    href: "/services",
    label: "local services",
    items: [
      ["Plumbing", "Electrical", "Handyman"],
      ["Tutoring", "Pet care", "Event planning"],
      ["Landscaping", "Cleaning", "Personal training"],
    ],
    banner:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FLocal%20Services.png?alt=media&token=781599d9-a34f-4014-8415-cc0316596992",
    blurDataUrl:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAGklEQVR4nGNY+f///2mnz/4vPzztP4MSwz8AaCEKw4CqolEAAAAASUVORK5CYII=",
  },
];

export const TopCategoriesData: {
  Categoryimages: string;
  bgColor: string;
  category: string;
}[] = [
  {
    Categoryimages: real_estate,
    category: "Real Estate",
    bgColor: "#FFF1DE",
  },
  {
    Categoryimages: vehicles,
    category: "Vehicles",
    bgColor: "#F0FFE2",
  },
  {
    Categoryimages: home_and_kitchen,
    category: "Home & Kitchen",
    bgColor: "#D9FFF7",
  },
  {
    Categoryimages: fashion_and_beauty,
    category: "Fashion & Beauty",
    bgColor: "#FFE2FC",
  },
  {
    Categoryimages: classified,
    category: "Classified",
    bgColor: "#DAF6FF",
  },
  {
    Categoryimages: local_services,
    category: "Local Services",
    bgColor: "#EBEDFF",
  },
];

export const products: {
  images: string;
  price: string;
  productName: string;
  subprice?: string;
  description?: string;
  previousPrice?: string;
  discount?: number;
}[] = [
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/deals%2FImage%20(1).png?alt=media&token=1b554d0b-04ce-4c4d-9e1e-d38fb41136fc",
    productName: "Toolkit",
    price: "AED 202.00",
    subprice: "AED 202.00",
    previousPrice: "AED  272.00",
    discount: 35,
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/deals%2FImage%20(2).png?alt=media&token=b24a4a7a-5ec4-4e95-9633-bd4d26214c38",
    price: "AED 354.00",
    productName: "Multi-Coated Glasses",
    previousPrice: "AED 407.00",
    discount: 15,
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/deals%2FImage%20(3).png?alt=media&token=6e6594eb-0f0e-4160-81fc-b48b10cc3177",
    price: "Hayes Valley Studio",
    productName: "Samsung Galaxy s 24 Ultra",
    previousPrice: "AED 1734.95",
    discount: 35,
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/deals%2FImage%20(4).png?alt=media&token=fbc4bfc2-1d72-4bd2-93a0-7f89a1fb4d5d",
    price: "AED 2,975",
    productName: "Pearl Jewelry Set",
    previousPrice: "AED 2,975",
    discount: 15,
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/deals%2FImage%20(5).png?alt=media&token=55ca422f-1723-46a2-b9a4-a79790ca7742",
    price: "AED 2,975",
    productName: "Luxurious Two-Seater Velvet...",
    previousPrice: "AED 750.00",
    discount: 25,
  },
];

export const realEstate: {
  images: string;
  price: number; // Renamed from `price` to `price` and converted to integer
  title: string; // Renamed from `subprice` to `title`
  description: string;
}[] = [
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2FImage%20(1).png?alt=media&token=be710888-e350-4d43-b541-1c916d260214",
    price: 1849999, // Removed "AED" and converted to integer
    title: "1BHK Apartment", // Renamed from `subprice` to `title`
    description: "The Highbury, Sobha Hartland, Dubai",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2FImage%20(2).png?alt=media&token=2e110fe8-f689-4e32-ad95-616befe8a549",
    price: 813000, // Removed "AED" and converted to integer
    title: "Studio, 1 bath, 401 sqft", // Renamed from `subprice` to `title`
    description: "Oasiz 2 by Danube, Dubai",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2Fe53cb99b4fc7470d93e50dbad42af804-.png?alt=media&token=bfde3208-4f23-4608-9d83-549d440fe337",
    price: 7500000, // Removed "AED" and converted to integer
    title: "Entire Villa - 5 beds, 6 baths", // Renamed from `subprice` to `title`
    description: "JVT District 5, Jumeirah Village",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2Fcf80f021-bd23-4bbf-84dc-05f122584f17.png?alt=media&token=4dc94490-ebba-40c9-845b-357f1a446108",
    price: 1324000, // Removed "AED" and converted to integer
    title: "1BHK Apartment", // Renamed from `subprice` to `title`
    description: "Golf Gate 2, DAMAC Hills, Dubai, UAE",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2Fcd0d115d-d3b5-40e4-be3c-df5da2598cfc.png?alt=media&token=dd1b5077-8d57-479d-9b4a-fbc9aa97cda3",
    price: 2880000, // Removed "AED" and converted to integer
    title: "Entire rental unit - 2BHK Apartment", // Renamed from `subprice` to `title`
    description: "Al Mamsha, Sharjah",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2FImage%20(5).png?alt=media&token=b97c40ed-c987-4170-a362-13198d062d64",
    price: 2663222, // Removed "AED" and converted to integer
    title: "Superior Studio with City View", // Renamed from `subprice` to `title`
    description: "Dubai Marina, Avani Palm View",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2FImage%20(4).png?alt=media&token=4df82bd3-0df0-4ed9-9565-2b9992f85cc9",
    price: 15000000, // Removed "AED" and converted to integer
    title: "High-End Designer Penthouse", // Renamed from `subprice` to `title`
    description: "Downtown Dubai, Bellevue Tower",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2FImage%20(3).png?alt=media&token=5ed1666d-781b-4a23-8e5a-0f3f47d7782b",
    price: 24000000, // Removed "AED" and converted to integer
    title: "Edgewater Villa by LIVE LARGE", // Renamed from `subprice` to `title`
    description: "Palm Jumeirah, 6,000+ sq.ft",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/real%20estate%2F66901d1b-b4cd-45a9-885c-6060bf19021c.png?alt=media&token=5fcabd43-b145-4893-a4ac-9afd933d1709",
    price: 1500000, // Removed "AED" and converted to integer
    title: "Studio Apartment", // Renamed from `subprice` to `title`
    description: "Dubai Science Park, Dubai, UAE",
  },
];

export const trendingCars: {
  images: string;
  price: number; // Renamed from `price` to `price` and converted to integer
  title: string; // Renamed from `subprice` to `title`
  description: string;
}[] = [
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2FImage%20(1).png?alt=media&token=12ce02ed-b221-4bab-8287-04d9c67cecf0",
    price: 3000, // Removed "AED" and converted to integer
    title: "Lamborghini Huracan LP 610-4", // Renamed from `subprice` to `title`
    description: "2022 - 250 kms/ day",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2FImage%20(2).png?alt=media&token=0f59c5f9-6496-4700-8672-996ec0c63dac",
    price: 420000, // Removed "AED" and converted to integer
    title: "Nissan Patrol LE Platinum City", // Renamed from `subprice` to `title`
    description: "2025 - 0 KM",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2FImage%20(3).png?alt=media&token=886ba571-ea22-48e8-8121-9669aa6fc29f",
    price: 44999, // Removed "AED" and converted to integer
    title: "MG ZS Trophy", // Renamed from `subprice` to `title`
    description: "2023 - 71,000 KM",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2FImage%20(4).png?alt=media&token=aa866629-e34e-4c1c-8389-56222a194a2c",
    price: 459000, // Removed "AED" and converted to integer
    title: "Mercedes-Benz CLE-Class", // Renamed from `subprice` to `title`
    description: "2025 - 0 KM",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2FImage%20(5).png?alt=media&token=50190a33-c8ef-460d-bbc6-2fe022a8badf",
    price: 450, // Removed "AED" and converted to integer
    title: "Mercedes-Benz GLC GLC 200", // Renamed from `subprice` to `title`
    description: "2023 - 200 kms/ day ",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2F3d50b13c60ef4d35aa82d09c306d76c8-%201.png?alt=media&token=e4efe513-e053-41f3-ac0c-770b13e058f9",
    price: 1499, // Removed "AED" and converted to integer
    title: "Mercedes-Benz G-Class G 63...", // Renamed from `subprice` to `title`
    description: "2024 - 250 kms/ day ",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2F671c7d2156db48b1b6f6f12038d746c8-%201.png?alt=media&token=a3a21a25-7fa6-4073-953f-1a414696bb7c",
    price: 129999, // Removed "AED" and converted to integer
    title: "Nissan Patrol Safari Safari Gaze...", // Renamed from `subprice` to `title`
    description: "2019 - 83,378 km",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2Fa1f432a5eaf14c6db4fe6532b0a2fe4e-%201.png?alt=media&token=ed2b5f7f-5913-4301-abd7-b89cdd7895a3",
    price: 999000, // Removed "AED" and converted to integer
    title: "Lamborghini Urus Standard", // Renamed from `subprice` to `title`
    description: "2022 - 38,000 km",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/vehicles%2Fa20b7b74fd23495882f6d22c311f5e0a-%201.png?alt=media&token=4ce928a7-d645-4ce3-ade6-cda7870938f6",
    price: 999000, // Removed "AED" and converted to integer
    title: "Land Rover Defender", // Renamed from `subprice` to `title`
    description: "2025 - 0 km",
  },
];

export const ElectricProducts: {
  images: string | string[];
  price: number; // Renamed from `price` to `price` and converted to integer
  title: string; // Renamed from `subprice` to `title`
  description: string;
}[] = [
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2F06aa63a0495e4b148c41ed6f9220d549-%201.png?alt=media&token=fc22c265-c850-42b9-8e80-cfc350ee9b33",
    price: 1700, // Removed "AED" and converted to integer
    title: "Nespresso Creatista", // Renamed from `subprice` to `title`
    description: "6-12 months - Used only a few times",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2F595cbfce2e7c4d6da9b5e6da3ddb6e8c-%201.png?alt=media&token=77cef816-64ac-4c76-920b-9f9f2c423faf",
    price: 2700, // Removed "AED" and converted to integer
    title: "Google Pixel 9 Pro New", // Renamed from `subprice` to `title`
    description: "New - Storage -128 GB",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2F685aaa81e9654b5db61a9651fbc97e89-%201.png?alt=media&token=5ec9dbd6-a73e-4b59-81e3-3422b12aa363",
    price: 2450, // Removed "AED" and converted to integer
    title: "iPhone 14 Pro Max", // Renamed from `subprice` to `title`
    description: "Pre Owned - Storage -256 GB",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2F702791311f814df8b57f7615122878d3-%201.png?alt=media&token=b1c68231-be3f-4c51-a1e6-b29c1982196e",
    price: 3099, // Removed "AED" and converted to integer
    title: "LG 86 Inch 4K UHD Smart TV", // Renamed from `subprice` to `title`
    description: "Brand New - 120hz",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2FImage%20(6).png?alt=media&token=e79669fe-f382-4f8d-ba19-d93b32bfe901",
    price: 4250, // Removed "AED" and converted to integer
    title: "iPhone 16 Pro Max 256GB", // Renamed from `subprice` to `title`
    description: "BRAND NEW - Apple Care",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2FImage%20(7).png?alt=media&token=599a026e-8277-47a3-87c2-b2e1a7d54f7f",
    price: 999, // Removed "AED" and converted to integer
    title: "Google PixelBook GO", // Renamed from `subprice` to `title`
    description: "1-2 Years - 2 GHz Processor",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2FImage%20(8).png?alt=media&token=da988a5a-5f6c-4d91-aa36-ead6498af98c",
    price: 350, // Removed "AED" and converted to integer
    title: "HyperX QuadCast S", // Renamed from `subprice` to `title`
    description: "6-12 months - Perfect inside and out",
  },
  {
    images:
      "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/electronics%2FImage%20(9).png?alt=media&token=d6f447c0-128d-405d-a611-a1a9a5c41bbd",
    price: 3900, // Removed "AED" and converted to integer
    title: "Bose Home Theater System", // Renamed from `subprice` to `title`
    description: "1-2 Years - Perfect Inside and out",
  },
];
