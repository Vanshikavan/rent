export interface Product {
  id: string;
  name: string;
  category: 'desk' | 'chair' | 'accessory' | 'zone';
  price: number; // Price in USD per week
  description: string;
  details: string[];
  image: string; // Strapi / Unsplash hotlinkable URL
  visualInfo: {
    width: number;
    height: number;
    defaultX: number; // relative offset X from desk center (in pixels)
    defaultY: number; // relative offset Y from desk center (in pixels)
    zIndex: number;
  };
}

export interface WorkspaceState {
  desk: Product;
  chair: Product;
  accessories: string[]; // List of accessory IDs
  zones: string[]; // List of zone IDs
  durationWeeks: number; // 1, 2, 4, 12, etc.
  roomScene: 'middle' | 'corner' | 'window';
  wallColor: string; // hex color for wall paint overlay
  renderMode: 'photo' | 'model'; // photorealistic vs blueprint/model
}

export const DESKS: Product[] = [
  {
    id: 'desk-electric',
    name: 'Electrical Adjustable Desk',
    category: 'desk',
    price: 15,
    description: 'Electric height adjustment (70-118cm), smooth and quiet motor, spacious wood tabletop.',
    details: [
      'Dual-motor silent height adjustment (70cm - 118cm)',
      'High-grade laminate light oak finish, scratch-resistant',
      '4 programmable height presets',
      'Integrated under-desk power strip and cable tray'
    ],
    image: 'https://strapi.monis.rent/uploads/desk_titel_new_3db151d44c.jpg',
    visualInfo: {
      width: 320,
      height: 180,
      defaultX: 0,
      defaultY: 0,
      zIndex: 10
    }
  },
  {
    id: 'desk-mechanical',
    name: 'Mechanical Adjustable Desk',
    category: 'desk',
    price: 10,
    description: 'Manual hand-crank height adjustment from 70-120cm, zero electricity needed, solid dark teak wood grain.',
    details: [
      'Seasoned manual hand-crank mechanism (storable handle)',
      'Rich dark teak wood veneer finish',
      'Heavy-duty industrial steel frame in matte black',
      'Eco-friendly design requiring no power outlets'
    ],
    image: 'https://strapi.monis.rent/uploads/Mechanical_Adjustable_Desk_front_new_a83b8077b0.jpg',
    visualInfo: {
      width: 320,
      height: 180,
      defaultX: 0,
      defaultY: 0,
      zIndex: 10
    }
  }
];

export const CHAIRS: Product[] = [
  {
    id: 'chair-ergo',
    name: 'Ergonomic Office Chair',
    category: 'chair',
    price: 8,
    description: 'Breathable mesh back, high-density molded foam seat, 4D adjustable armrests, adjustable headrest & lumbar support.',
    details: [
      'Korean elastomeric mesh for maximum cooling airflow',
      '4D height and angle adjustable armrests & neck support',
      'Multi-angle reclining backrest with secure tilt lock',
      'Reinforced steel 5-star base with silent casters'
    ],
    image: 'https://strapi.monis.rent/uploads/fantech_oca259s_chair_6_b632a0c529.jpg',
    visualInfo: {
      width: 120,
      height: 150,
      defaultX: 0,
      defaultY: 70, // places it slightly in front of the desk
      zIndex: 35
    }
  },
  {
    id: 'chair-stool',
    name: 'Active Motion Stool',
    category: 'chair',
    price: 6,
    description: 'Weighted non-slip wobble base providing 360-degree tilt, rotation, and height adjustment.',
    details: [
      'Encourages active micro-movements to strengthen core muscles',
      'Upholstered premium foam saddle seat',
      'Pneumatic height adjustment from 55cm to 80cm',
      'Complements standing desks perfectly'
    ],
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=400&q=80',
    visualInfo: {
      width: 90,
      height: 120,
      defaultX: 0,
      defaultY: 60,
      zIndex: 35
    }
  }
];

export const ACCESSORIES: Product[] = [
  {
    id: 'acc-office-24',
    name: '24" Full HD Office Monitor',
    category: 'accessory',
    price: 6,
    description: 'Xiaomi Mi 23.8" Desktop Monitor A24i at 100 Hz, IPS panel, ultra-thin bezels.',
    details: [
      '100 Hz refresh rate for smooth daily scrolling',
      '1920 x 1080 Full HD resolution with 99% sRGB color gamut',
      'Ultra-thin 7.5mm display profile',
      'Includes premium metal desk mount arm'
    ],
    image: 'https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_1_7f987306af.jpg',
    visualInfo: {
      width: 110,
      height: 90,
      defaultX: -30,
      defaultY: -70, // float above desk
      zIndex: 25
    }
  },
  {
    id: 'acc-multimedia-27',
    name: '27" 4K Multimedia Monitor',
    category: 'accessory',
    price: 12,
    description: 'Redmi 27" monitor with USB-C and HDMI connection, 350 Nits brightness, IPS panel.',
    details: [
      'USB-C one-cable setup (charges laptop + transmits display)',
      'Sharp 4K UHD (3840×2160) resolution',
      'Professional color accuracy: 100% sRGB, 95% DCI-P3',
      'Flicker-free low blue light certification'
    ],
    image: 'https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_1_ce29d15357.jpg',
    visualInfo: {
      width: 130,
      height: 100,
      defaultX: 0,
      defaultY: -80,
      zIndex: 25
    }
  },
  {
    id: 'acc-gaming-34',
    name: '34" 4K Curved Monitor',
    category: 'accessory',
    price: 19,
    description: 'Xiaomi Mi Curved 34" Multitasking Monitor at 144Hz, WQHD 3440 × 1440 resolution.',
    details: [
      '1500R curved screen wraps around your field of view',
      'WQHD panoramic display (21:9 aspect ratio)',
      '144Hz high refresh rate and 4ms response time',
      'Height, tilt, and rotation adjustable gas arm mount'
    ],
    image: 'https://strapi.monis.rent/uploads/34_4_K_Ultra_Wide_Curved_Monitor_front_3636b63aed.jpg',
    visualInfo: {
      width: 170,
      height: 110,
      defaultX: 0,
      defaultY: -85,
      zIndex: 25
    }
  },
  {
    id: 'acc-apple-studio',
    name: '27" 5K Apple Studio Display',
    category: 'accessory',
    price: 75,
    description: '27-inch 5K Retina display (5120 by 2880 pixels), 600 nits brightness, True Tone, 12MP Center Stage Camera.',
    details: [
      'Stunning 5K Retina resolution with P3 wide color gamut',
      'Studio-quality 3-mic array and 6-speaker spatial audio',
      '1x Thunderbolt 3 port with 96W laptop fast charging',
      'Includes tilt adjustable aluminum stand'
    ],
    image: 'https://strapi.monis.rent/uploads/Apple_Studio_Display_6_94c6329a05.jpg',
    visualInfo: {
      width: 130,
      height: 100,
      defaultX: 0,
      defaultY: -80,
      zIndex: 25
    }
  },
  {
    id: 'acc-keyboard',
    name: 'Logitech MX Keyboard',
    category: 'accessory',
    price: 6,
    description: 'Comfortable wireless mechanical keys, auto-backlighting, multi-device easy switching.',
    details: [
      'Perfect-stroke spherically dished keys match fingertips',
      'Smart backlighting adapts automatically to ambient light',
      'Pair with up to 3 computers over Bluetooth or Logi Bolt receiver',
      'Recharges via USB-C, lasts up to 5 months'
    ],
    image: 'https://strapi.monis.rent/uploads/Logitech_MX_keys_1_9977480ae1.jpg',
    visualInfo: {
      width: 100,
      height: 50,
      defaultX: 0,
      defaultY: -10, // positioned on the desk surface
      zIndex: 30
    }
  },
  {
    id: 'acc-mouse',
    name: 'Logitech MX Master Mouse S3',
    category: 'accessory',
    price: 3,
    description: 'Ergonomic precision mouse, 8000 DPI tracking, MagSpeed electromagnetic scroll wheel.',
    details: [
      'Ergonomic form factor supports wrist health',
      'Tracks on any surface — even glass (8000 DPI)',
      'App-specific customizations & cross-computer copy/paste controls',
      '70 days use on full charge'
    ],
    image: 'https://strapi.monis.rent/uploads/Logitech_S3_6_4cf1e523b8.jpg',
    visualInfo: {
      width: 50,
      height: 40,
      defaultX: 70,
      defaultY: -10,
      zIndex: 30
    }
  },
  {
    id: 'acc-laptop-stand',
    name: 'Ergonomic Laptop Stand',
    category: 'accessory',
    price: 2,
    description: 'Premium folding aluminum laptop holder, compatible with all laptops from 10"-17".',
    details: [
      'Raises screen to eye level for optimal posture',
      'Open design promotes airflow and passive cooling',
      'Non-slip silicone pads prevent scratches and slips',
      'Collapses flat for packing in nomad bags'
    ],
    image: 'https://strapi.monis.rent/uploads/Laptop_stand_back_new2_91df29c3c8.jpg',
    visualInfo: {
      width: 80,
      height: 70,
      defaultX: -70,
      defaultY: -20,
      zIndex: 22
    }
  }
];

export const ZONES: Product[] = [
  {
    id: 'zone-starlink',
    name: 'Starlink Kit (incl. plan)',
    category: 'zone',
    price: 49,
    description: 'High-speed, low-latency satellite internet connection delivered and mounted for your villa.',
    details: [
      'Speeds up to 220 Mbps download with 20ms latency',
      'Includes Wi-Fi 6 Router and motor-adjusting satellite dish',
      'Unlimited high-speed data tier ideal for zoom calls & syncs',
      'Full assembly and mounting service in open-sky area included'
    ],
    image: 'https://strapi.monis.rent/uploads/Starlink_V4_Gen_3_7_41ef714dbb.jpg',
    visualInfo: {
      width: 100,
      height: 100,
      defaultX: 180, // placed to the right of the desk setup
      defaultY: 40,
      zIndex: 15
    }
  },
  {
    id: 'zone-whiteboard',
    name: 'Standing Whiteboard',
    category: 'zone',
    price: 5,
    description: 'Large 60x90 cm magnetic white board, complete with paper pads, markers, and eraser.',
    details: [
      'Smooth dry-erase writing surface with magnetic board backing',
      'Mobile stand base with lockable rolling casters',
      'Includes markers, board eraser, and magnets',
      'Perfect for villa-based brainstorming sessions'
    ],
    image: 'https://strapi.monis.rent/uploads/Standing_Whiteboard_and_Flip_Chart_2c6d390161.jpg',
    visualInfo: {
      width: 90,
      height: 150,
      defaultX: -180, // placed to the left of the desk setup
      defaultY: 20,
      zIndex: 15
    }
  },
  {
    id: 'zone-coffee',
    name: 'Bali Espresso Machine',
    category: 'zone',
    price: 18,
    description: 'High-pressure Italian espresso pump machine, milk steaming wand, and fresh Kintamani coffee beans.',
    details: [
      '15-bar high pressure pump for thick rich espresso crema',
      'Steam wand for velvety flat whites and lattes',
      'Includes coffee cups, milk frothing pitcher, and coffee grinder',
      'Delivered with 1kg local premium Bali Kintamani coffee beans'
    ],
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80',
    visualInfo: {
      width: 80,
      height: 100,
      defaultX: -140,
      defaultY: -10,
      zIndex: 15
    }
  },
  {
    id: 'zone-surf',
    name: 'Canggu Surf Board',
    category: 'zone',
    price: 25,
    description: 'Wavestorm custom surfboard, a lockable rack mounting onto scooter, and 2 premium helmets.',
    details: [
      'High-resilience 7\'2" funboard surfboard',
      'Safety lock metal surf rack mounting to any local scooter',
      '2x high-impact helmets with solar shield visors',
      'Surf wax block and a 15L beach drybag'
    ],
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&q=80',
    visualInfo: {
      width: 70,
      height: 170,
      defaultX: 140,
      defaultY: 20,
      zIndex: 15
    }
  }
];

export const ALL_PRODUCTS = [...DESKS, ...CHAIRS, ...ACCESSORIES, ...ZONES];

export const getProductById = (id: string): Product | undefined => {
  return ALL_PRODUCTS.find(p => p.id === id);
};

export const calculateRentDetails = (state: WorkspaceState) => {
  const deskPrice = state.desk.price;
  const chairPrice = state.chair.price;
  const accPrice = state.accessories.reduce((sum, accId) => {
    const acc = getProductById(accId);
    return sum + (acc ? acc.price : 0);
  }, 0);
  const zonePrice = state.zones.reduce((sum, zoneId) => {
    const zone = getProductById(zoneId);
    return sum + (zone ? zone.price : 0);
  }, 0);

  const weeklyRate = deskPrice + chairPrice + accPrice + zonePrice;
  
  // Calculate discounts based on duration
  let discountPercent = 0;
  if (state.durationWeeks >= 12) {
    discountPercent = 20; // 20% off for 3+ months
  } else if (state.durationWeeks >= 4) {
    discountPercent = 10; // 10% off for 1+ months
  }

  const baseTotal = weeklyRate * state.durationWeeks;
  const discountAmount = Math.round((baseTotal * discountPercent) / 100);
  const finalTotal = baseTotal - discountAmount;

  return {
    weeklyRate,
    baseTotal,
    discountPercent,
    discountAmount,
    finalTotal
  };
};
