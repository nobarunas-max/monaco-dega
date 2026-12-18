import { DEGA_VEHICLES, type RawDegaVehicle } from './degaCars';

export type FleetCategory =
  | 'all'
  | 'hypercar'
  | 'supercar'
  | 'convertible'
  | 'grand-tourer'
  | 'suv'
  | 'sedan';

export interface PaintFinish {
  id: string;
  name: string;
  hex: string;
}

export interface SupercarVehicle extends RawDegaVehicle {
  defaultPaintId: string;
  dockImage?: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  region: 'Monaco' | 'Nice' | 'Cannes' | 'Saint-Tropez';
  deliveryTime: string;
  feeEur: number;
  landmark: string;
  coordinates: { x: number; y: number };
  description: string;
}

export interface EuropeanDestination {
  slug: string;
  name: string;
  shortDescription: string;
  pickupInfo: string;
  landmarks: string[];
  drivingHighlights: string[];
  deliveryRadiusNote: string;
}

export const BUSINESS_INFO = {
  brandShort: 'DEGA AUTO',
  brandFull: 'DeGa Auto · Monaco & French Riviera',
  tagline:
    'A family-owned fleet of over 60 luxury, supercar & SUV vehicles across Monaco, the French Riviera, Paris, the Alps & Europe.',
  logoUrl:
    'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/8b4bff8f1_dega-monaco-logo-1.png',
  regions: ['Monaco', 'Nice', 'Cannes', 'Saint-Tropez', 'Paris', 'Courchevel', 'Milan', 'Munich'],
  availability: 'Mon–Sun, 8:00–22:00 CET · 24/7 Flight-Tracked Delivery',
  whatsappDisplay: '+33 6 65 98 74 84',
  whatsappHref:
    'https://wa.me/33665987484?text=Hello%20DeGa%20Auto%2C%20I%20would%20like%20to%20inquire%20about%20a%20vehicle.',
  telHref: 'tel:+33665987484',
  email: 'info@dega-auto.com',
  websiteUrl: 'https://degaauto.com',
  monacoAddress: "IBC - 2 Rue du Gabian, Rue de l'Industrie Étage 8, 98000, Monaco",
  franceAddress: '88 Rte de Grenoble, 06670 Colomars, France',
  hqAddress: "IBC - 2 Rue du Gabian, Étage 8, 98000 Monaco · Colomars, France",
  coordinatesLabel: '43.7392° N, 7.4272° E',
  leadership: [
    {
      name: 'Evgeny Kiyanovski',
      role: 'Founder & CEO',
      image:
        'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/80bbae655_1C77F09F-DB07-4BCD-B03B-42D3F958DC24.png',
    },
    {
      name: 'Alen Kiyanovski',
      role: 'Commercial Director',
      image:
        'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/7d0596cef_be66c516-3143-4a8b-ad65-347f48aa0aae.jpg',
    },
  ],
};

export const PAINT_FINISHES: PaintFinish[] = [
  { id: 'factory-spec', name: 'Factory Spec (As Photographed)', hex: '#E5C158' },
  { id: 'rosso-corsa', name: 'Rosso Corsa', hex: '#B91C1C' },
  { id: 'nero-daytona', name: 'Nero Black Badge', hex: '#10131C' },
  { id: 'bianco-glacier', name: 'Bianco / Glacier White', hex: '#F4F3EE' },
  { id: 'blu-tour', name: 'Blu Tour de France', hex: '#1444AA' },
  { id: 'giallo-orion', name: 'Giallo Orion / Verde', hex: '#F5BE0B' },
];

export const FLEET_VEHICLES: SupercarVehicle[] = DEGA_VEHICLES.map((v) => ({
  ...v,
  defaultPaintId: 'factory-spec',
  dockImage: v.image,
}));

export const HERO_CAROUSEL_PRIMARY_IDS = [
  'ferrari-sf90-spider',
  'lamborghini-revuelto',
  'bugatti-chiron',
  'rolls-royce-spectre-electric',
  'ferrari-purosangue',
  'mclaren-750s-spider',
  'rolls-royce-cullinan-black-badge',
  'bentley-continental-gtc-speed-v8-hybrid-azure',
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'monaco-casino',
    name: 'Monaco · Casino Square & Port Hercule',
    region: 'Monaco',
    deliveryTime: '15–25 min',
    feeEur: 0,
    landmark: 'Casino de Monte-Carlo / Hôtel de Paris / Port Hercules',
    coordinates: { x: 76, y: 26 },
    description:
      'Delivery to your hotel, residence, or superyacht in Monaco. Nice Côte d’Azur Airport (NCE) pickup ~30 min away, plus Monaco Heliport transfers coordinated on request.',
  },
  {
    id: 'nice-airport',
    name: 'Nice Côte d’Azur Airport (NCE) & Promenade',
    region: 'Nice',
    deliveryTime: '30 min',
    feeEur: 150,
    landmark: 'Nice Airport (NCE) Terminal / Promenade des Anglais',
    coordinates: { x: 58, y: 38 },
    description:
      'Direct flight-tracked meet-and-greet at Nice Côte d’Azur Airport (NCE) terminal—no rental desk queues—plus delivery to any hotel or villa across Nice.',
  },
  {
    id: 'cannes-croisette',
    name: 'Cannes · Boulevard de la Croisette',
    region: 'Cannes',
    deliveryTime: '45 min',
    feeEur: 220,
    landmark: 'La Croisette / Palais des Festivals / Cannes-Mandelieu',
    coordinates: { x: 39, y: 52 },
    description:
      'Delivery along La Croisette, Carlton, Hôtel du Cap-Eden-Roc, private villas, or yacht berths. Cannes-Mandelieu Airport available for private aviation arrivals.',
  },
  {
    id: 'saint-tropez',
    name: 'Saint-Tropez & Ramatuelle Peninsula',
    region: 'Saint-Tropez',
    deliveryTime: '90 min',
    feeEur: 400,
    landmark: 'Port de Saint-Tropez / Pampelonne / La Môle Airport',
    coordinates: { x: 16, y: 76 },
    description:
      'Delivery to your hotel, private villa, or yacht in Saint-Tropez and Ramatuelle, plus La Môle – Saint-Tropez & Toulon-Hyères private aviation arrivals.',
  },
];

export const EUROPEAN_DESTINATIONS: EuropeanDestination[] = [
  {
    slug: 'monaco',
    name: 'Monaco',
    shortDescription:
      'The jewel of the Côte d’Azur — where luxury motoring meets Mediterranean grandeur.',
    pickupInfo:
      'Delivery to your hotel, residence, or yacht in Monaco. Nice Côte d’Azur Airport (NCE) pickup ~30 minutes away. Monaco Heliport transfers coordinated on request.',
    landmarks: ['Casino de Monte-Carlo', 'Hôtel de Paris', 'Port Hercules', 'Monte-Carlo Beach Club'],
    drivingHighlights: ['Grand Prix circuit hairpins', 'Moyenne Corniche to Èze', 'Grande Corniche panoramic route'],
    deliveryRadiusNote: 'Delivery across Monaco and the Riviera, with extended delivery across southern France and northern Italy.',
  },
  {
    slug: 'nice',
    name: 'Nice',
    shortDescription:
      'Gateway to the French Riviera — where elegance meets the azure coastline.',
    pickupInfo:
      'Direct delivery at Nice Côte d’Azur Airport (NCE) with terminal meet-and-greet and flight tracking, plus any hotel or villa in Nice.',
    landmarks: ['Promenade des Anglais', 'Hôtel Negresco', 'Port de Nice', 'Colline du Château'],
    drivingHighlights: ['Promenade des Anglais seafront', 'Basse Corniche to Villefranche', 'Col de Turini mountain pass'],
    deliveryRadiusNote: 'Delivery across Nice, NCE Airport, and the Riviera corridor.',
  },
  {
    slug: 'cannes',
    name: 'Cannes',
    shortDescription:
      'The world’s red carpet — where every arrival deserves a standing ovation.',
    pickupInfo:
      'Delivery along La Croisette, to your hotel, villa, or yacht in Cannes. Cannes-Mandelieu Airport available for private aviation.',
    landmarks: ['La Croisette', 'Palais des Festivals', 'Carlton InterContinental', 'Hôtel du Cap-Eden-Roc'],
    drivingHighlights: ['Boulevard de la Croisette', "Corniche de l'Estérel", 'Route du bord de mer to Antibes'],
    deliveryRadiusNote: 'Delivery across Cannes, Antibes, and the western Riviera.',
  },
  {
    slug: 'saint-tropez',
    name: 'Saint-Tropez',
    shortDescription:
      'The legendary jewel of the French Riviera — glamour, yachts, and Mediterranean beauty.',
    pickupInfo:
      'Delivery to hotels, villas, and yachts across Saint-Tropez & Ramatuelle. La Môle – Saint-Tropez Airport for private aviation.',
    landmarks: ['Port de Saint-Tropez', 'Place des Lices', 'Pampelonne Beach', 'Hôtel de Paris'],
    drivingHighlights: ['Coastal road to Ramatuelle', 'Corniche des Maures', 'Col du Canadel'],
    deliveryRadiusNote: 'Delivery across Saint-Tropez, Ramatuelle, and the Var coast.',
  },
  {
    slug: 'paris',
    name: 'Paris',
    shortDescription:
      'The City of Light — where automotive excellence meets timeless sophistication.',
    pickupInfo:
      'Delivery to any Paris hotel or residence, Charles de Gaulle (CDG), Orly (ORY), and Le Bourget (LBG) private aviation.',
    landmarks: ['Champs-Élysées', 'Place Vendôme', 'Hôtel Plaza Athénée', 'Arc de Triomphe'],
    drivingHighlights: ['Champs-Élysées to La Défense', 'Seine embankments', 'Route to Château de Versailles'],
    deliveryRadiusNote: 'Delivery across Paris, Île-de-France, Champagne & Loire Valley.',
  },
  {
    slug: 'courchevel',
    name: 'Courchevel',
    shortDescription:
      'The pinnacle of alpine luxury — winter-spec SUVs & grand tourers delivered to your chalet.',
    pickupInfo:
      'Chalet & hotel delivery across Courchevel 1850 & the Three Valleys, Chambéry (CMF), Lyon (LYS), and Courchevel Altiport (CVF).',
    landmarks: ['Courchevel 1850', 'Cheval Blanc', 'Les Airelles Palace', 'La Saulire'],
    drivingHighlights: ['Col de la Loze pass', 'Tarentaise Valley switchbacks', 'Méribel & Val Thorens'],
    deliveryRadiusNote: 'Delivery across Courchevel, Geneva, Lyon, Turin & the French Alps.',
  },
  {
    slug: 'megeve',
    name: 'Megève',
    shortDescription:
      'A chic Mont Blanc village, about an hour from Geneva Airport.',
    pickupInfo:
      'Delivery to your hotel or chalet in Megève, or collection at Geneva Airport (GVA) with private chauffeur transfer options.',
    landmarks: ['Megève Village Centre', "Mont d'Arbois", 'Rochebrune'],
    drivingHighlights: ['Geneva to Megève via Arve Valley', 'Combloux & Saint-Gervais mountain roads'],
    deliveryRadiusNote: 'Delivery across Megève, Chamonix, Annecy & Geneva.',
  },
  {
    slug: 'val-disere',
    name: "Val d'Isère",
    shortDescription:
      'High-altitude skiing at the summit of the Tarentaise valley.',
    pickupInfo:
      "Delivery to your hotel or chalet in Val d'Isère & Tignes, or airport handover at Chambéry (CMF) & Geneva (GVA).",
    landmarks: ["Val d'Isère Village", 'Bellevarde', 'Tignes'],
    drivingHighlights: ['Tarentaise valley climb', "Col de l'Iseran (summer)"],
    deliveryRadiusNote: "Delivery across Val d'Isère, Tignes & Haute Tarentaise.",
  },
  {
    slug: 'milan',
    name: 'Milan',
    shortDescription:
      'Italy’s capital of fashion and design — timeless elegance and modern energy.',
    pickupInfo:
      'Collection at Milan Linate (LIN), Malpensa (MXP), Bergamo, Milan Central Station, and city-centre hotels.',
    landmarks: ['Duomo di Milano', 'Galleria Vittorio Emanuele II', 'Brera District', 'Teatro alla Scala'],
    drivingHighlights: ['Autostrada north to Lake Como', 'Brera golden-hour avenues'],
    deliveryRadiusNote: 'Delivery across Milan, Lake Como & northern Italy.',
  },
  {
    slug: 'munich',
    name: 'Munich',
    shortDescription:
      'Bavaria’s capital and the gateway to the Alps, from Lake Tegernsee to Garmisch.',
    pickupInfo:
      'Delivery to Munich hotels, private residences, and Munich Airport (MUC) including the general aviation terminal.',
    landmarks: ['Maximilianstraße', 'Marienplatz', 'Nymphenburg Palace', 'BMW Welt'],
    drivingHighlights: ['Drive south to Lake Tegernsee', 'German Alpine Road', 'Day trips to Salzburg'],
    deliveryRadiusNote: 'Delivery across Munich, Bavarian Alps & Austria.',
  },
  {
    slug: 'portofino',
    name: 'Portofino',
    shortDescription:
      'A jewel of the Italian Riviera — pastel harbours, pine-clad hills, and timeless glamour.',
    pickupInfo:
      'Collection at Genoa Airport, Rapallo station, Portofino harbour, and coastal villas & hotels.',
    landmarks: ['Portofino Harbour', 'The Piazzetta', 'Castello Brown'],
    drivingHighlights: ['Santa Margherita Ligure coastal road', 'Portofino Regional Park to Camogli'],
    deliveryRadiusNote: 'Delivery across Portofino, Cinque Terre & the Italian Riviera.',
  },
  {
    slug: 'sardinia',
    name: 'Sardinia',
    shortDescription:
      'Costa Smeralda glamour — luxury island lifestyle from Porto Cervo to La Maddalena.',
    pickupInfo:
      'Delivery at Olbia Costa Smeralda Airport (OLB), Cagliari (CAG), Alghero (AHO), Porto Cervo Marina & Costa Smeralda villas.',
    landmarks: ['Porto Cervo Marina', 'Costa Smeralda', 'Porto Rotondo', 'La Maddalena'],
    drivingHighlights: ['Olbia to Porto Cervo coastal road', 'SS125 Orientale Sarda mountain route'],
    deliveryRadiusNote: 'Delivery across Costa Smeralda, Olbia, Cagliari & Alghero.',
  },
];
