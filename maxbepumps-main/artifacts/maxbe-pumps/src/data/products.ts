export type ProductCategory = {
  name: string;
  slug: string;
  description: string;
  icon: string;
};

export type ProductNavigationView =
  | 'domestic-single-phase'
  | 'v4-single-phase'
  | 'v4-three-phase'
  | 'v6-radial-flow'
  | 'v6-mixed-flow'
  | 'horizontal-openwell'
  | 'vertical-openwell'
  | 'v5-three-phase-high-head'
  | 'v5-three-phase-low-head';

export type ProductNavigationCategory = {
  name: string;
  slug: string;
  description: string;
  view?: ProductNavigationView;
  subcategories?: ProductNavigationCategory[];
};

export type ProductModel = {
  slug: string;
  name: string;
  model: string;
  categorySlug: string;
  description: string;
  galleryViews?: ProductGalleryView[];
  motorPower: string;
  maxHead: string;
  specifications?: { label: string; value: string }[];
  features?: string[];
  applications?: string[];
};

export type ProductGalleryView = {
  label: 'Top' | 'Front' | 'Left' | 'Right';
  image: string;
  alt: string;
};

export type CatalogueCategoryFilter = 'all' | 'agriculture' | 'domestic';

export function matchesCatalogueCategory(category: ProductCategory, filter: CatalogueCategoryFilter): boolean {
  if (filter === 'all') return true;
  return filter === 'agriculture'
    ? category.slug === 'v4-submersible'
    : category.slug === 'monoblock' || category.slug === 'openwell';
}

export const categories: ProductCategory[] = [
  {
    name: 'Monoblock Pumps',
    slug: 'monoblock',
    description: 'Surface-mounted pumps for domestic water supply, garden irrigation and light agriculture.',
    icon: '🔧',
  },
  {
    name: 'Open Well Pumps',
    slug: 'openwell',
    description: 'Submersible pumps for open wells, sumps and rainwater harvesting pits.',
    icon: '💧',
  },
  {
    name: 'Submersible Pumps',
    slug: 'v4-submersible',
    description: '4-inch borewell pumps for deep installations in agriculture and buildings.',
    icon: '⚡',
  },
];

export const productNavigationCategories: ProductNavigationCategory[] = [
  {
    name: 'Domestic Pumpsets',
    slug: 'domestic-pumpsets',
    description: 'Domestic pumpset categories.',
    subcategories: [
      {
        name: 'Single Phase',
        slug: 'domestic-pumpsets-single-phase',
        description: 'Domestic pumpsets for single-phase operation.',
        view: 'domestic-single-phase',
      },
    ],
  },
  {
    name: '4″ Borewell Submersible Pumpsets',
    slug: '4-inch-borewell-submersible-pumpsets',
    description: '4-inch borewell submersible pumpsets.',
    subcategories: [
      {
        name: 'Single Phase',
        slug: '4-inch-borewell-submersible-pumpsets-single-phase',
        description: '4-inch borewell submersible pumpsets for single-phase operation.',
        view: 'v4-single-phase',
      },
      {
        name: 'Three Phase',
        slug: '4-inch-borewell-submersible-pumpsets-three-phase',
        description: '4-inch borewell submersible pumpsets for three-phase operation.',
        view: 'v4-three-phase',
      },
    ],
  },
  {
    name: '6″ Borewell Submersible Pumpsets',
    slug: '6-inch-borewell-submersible-pumpsets',
    description: '6-inch borewell submersible pumpsets.',
    subcategories: [
      {
        name: 'Radial Flow',
        slug: '6-inch-borewell-submersible-pumpsets-radial-flow',
        description: '6-inch radial-flow borewell submersible pumpsets.',
        view: 'v6-radial-flow',
      },
      {
        name: 'Mixed Flow',
        slug: '6-inch-borewell-submersible-pumpsets-mixed-flow',
        description: '6-inch mixed-flow borewell submersible pumpsets.',
        view: 'v6-mixed-flow',
      },
    ],
  },
  {
    name: 'Horizontal Openwell',
    slug: 'horizontal-openwell',
    description: 'Three phase with copper rotor',
    view: 'horizontal-openwell',
  },
  {
    name: 'Vertical Openwell',
    slug: 'vertical-openwell',
    description: 'Vertical openwell pump products.',
    view: 'vertical-openwell',
  },
  {
    name: '5″ Borewell Submersible Pumpsets',
    slug: '5-inch-borewell-submersible-pumpsets',
    description: '5-inch borewell submersible pumpsets.',
    subcategories: [
      {
        name: 'Three Phase High Head',
        slug: '5-inch-borewell-submersible-pumpsets-three-phase-high-head',
        description: '5-inch three-phase high-head borewell submersible pumpsets.',
        view: 'v5-three-phase-high-head',
      },
      {
        name: 'Three Phase Low Head',
        slug: '5-inch-borewell-submersible-pumpsets-three-phase-low-head',
        description: '5-inch three-phase low-head borewell submersible pumpsets.',
        view: 'v5-three-phase-low-head',
      },
    ],
  },
];

export const productNavigationCategoryBySlug = (slug: string) =>
  productNavigationCategories
    .flatMap((category) => [category, ...(category.subcategories ?? [])])
    .find((category) => category.slug === slug);

export const products: ProductModel[] = [
  {
    slug: 'maxbe-monoblock-0-5hp',
    name: 'MAXBEE Monoblock Pump',
    model: 'MB-0.5HP',
    categorySlug: 'monoblock',
    description: 'Compact self-priming monoblock pump for domestic water supply, garden irrigation and small-scale agriculture.',
    motorPower: '0.5 HP (0.37 kW)',
    maxHead: 'Up to 25 m',
    specifications: [
      { label: 'Motor Power', value: '0.5 HP (0.37 kW)' },
      { label: 'Voltage', value: '220–240 V, 50 Hz, Single Phase' },
      { label: 'Max Flow Rate', value: 'Up to 30 LPM' },
      { label: 'Max Head', value: 'Up to 25 m' },
      { label: 'Suction Head', value: 'Up to 7 m' },
      { label: 'Outlet Size', value: '25 mm (1 inch)' },
      { label: 'Body Material', value: 'Cast Iron' },
      { label: 'Impeller', value: 'Brass' },
      { label: 'Motor Type', value: 'TEFC (Totally Enclosed Fan Cooled)' },
      { label: 'Insulation Class', value: 'F' },
    ],
    features: ['Self-priming up to 7 m', 'Compact lightweight design', 'Thermal overload protection', 'Low noise operation', 'Easy maintenance access'],
    applications: ['Domestic water supply', 'Garden irrigation', 'Small farms', 'Water boosting'],
  },
  {
    slug: 'maxbe-monoblock-1hp',
    name: 'MAXBEE Monoblock Pump',
    model: 'MB-1HP',
    categorySlug: 'monoblock',
    description: 'A single-phase monoblock pump for medium-duty household and agricultural water use.',
    motorPower: '1 HP (0.75 kW)',
    maxHead: 'Up to 32 m',
    specifications: [
      { label: 'Motor Power', value: '1 HP (0.75 kW)' },
      { label: 'Voltage', value: '220–240 V, 50 Hz, Single Phase' },
      { label: 'Max Flow Rate', value: 'Up to 50 LPM' },
      { label: 'Max Head', value: 'Up to 32 m' },
      { label: 'Suction Head', value: 'Up to 7 m' },
      { label: 'Outlet Size', value: '25 mm (1 inch)' },
      { label: 'Body Material', value: 'Cast Iron' },
      { label: 'Impeller', value: 'Brass' },
      { label: 'Motor Type', value: 'TEFC' },
      { label: 'Insulation Class', value: 'F' },
    ],
    features: ['Heavy-duty cast iron body', 'Stainless steel shaft', 'Built-in thermal protection', 'Smooth vibration-free operation', 'Wide voltage tolerance'],
    applications: ['Domestic water supply', 'Agriculture', 'Water boosting', 'Industrial light duty'],
  },
  {
    slug: 'maxbe-monoblock-2hp',
    name: 'MAXBEE Monoblock Pump',
    model: 'MB-2HP',
    categorySlug: 'monoblock',
    description: 'A 2 HP monoblock pump for agriculture, irrigation and industrial fluid transfer.',
    motorPower: '2 HP (1.5 kW)',
    maxHead: 'Up to 35 m',
  },
  {
    slug: 'maxbe-openwell-0-5hp',
    name: 'MAXBEE Open Well Submersible Pump',
    model: 'OW-0.5HP',
    categorySlug: 'openwell',
    description: 'A single-phase submersible pump for open wells, sump pits and rainwater harvesting tanks.',
    motorPower: '0.5 HP (0.37 kW)',
    maxHead: 'Up to 15 m',
    specifications: [
      { label: 'Motor Power', value: '0.5 HP (0.37 kW)' },
      { label: 'Voltage', value: '220–240 V, 50 Hz, Single Phase' },
      { label: 'Max Flow Rate', value: 'Up to 40 LPM' },
      { label: 'Max Head', value: 'Up to 15 m' },
      { label: 'Max Submergence', value: '10 m' },
      { label: 'Outlet Size', value: '32 mm (1.25 inch)' },
      { label: 'Body Material', value: 'Cast Iron + SS304' },
      { label: 'Impeller', value: 'Nylon / Noryl' },
      { label: 'Cable Length', value: '10 m (standard)' },
      { label: 'Protection', value: 'IP68' },
    ],
    features: ['Fully submersible waterproof design', 'IP68 rated motor enclosure', 'Stainless steel shaft and fasteners', 'Thermal overload protection', 'Suitable for slightly sandy water'],
    applications: ['Open wells', 'Sump pits', 'Rainwater tanks', 'Residential water supply'],
  },
  {
    slug: 'maxbe-openwell-1hp',
    name: 'MAXBEE Open Well Submersible Pump',
    model: 'OW-1HP',
    categorySlug: 'openwell',
    description: 'A 1 HP open well submersible pump for medium-depth wells and agricultural sump applications.',
    motorPower: '1 HP (0.75 kW)',
    maxHead: 'Up to 20 m',
  },
  {
    slug: 'maxbe-openwell-2hp',
    name: 'MAXBEE Open Well Submersible Pump',
    model: 'OW-2HP',
    categorySlug: 'openwell',
    description: 'A 2 HP open well submersible pump for deep wells and heavy agricultural irrigation.',
    motorPower: '2 HP (1.5 kW)',
    maxHead: 'Up to 25 m',
  },
  {
    slug: 'maxbe-v4-submersible-1hp',
    name: 'MAXBEE V4 Submersible Pump',
    model: 'V4-1HP',
    categorySlug: 'v4-submersible',
    description: 'A 4-inch borewell submersible pump for deep installations.',
    motorPower: '1 HP (0.75 kW)',
    maxHead: 'Up to 60 m',
    specifications: [
      { label: 'Motor Power', value: '1 HP (0.75 kW)' },
      { label: 'Voltage', value: '220–240 V, 50 Hz, Single Phase' },
      { label: 'Max Flow Rate', value: 'Up to 60 LPM' },
      { label: 'Max Head', value: 'Up to 60 m' },
      { label: 'Borewell Size', value: '4 inch (100 mm) minimum' },
      { label: 'Stages', value: '4' },
      { label: 'Outlet Size', value: '32 mm (1.25 inch)' },
      { label: 'Body Material', value: 'SS304 Bowl Assembly' },
      { label: 'Impeller', value: 'Engineered Polymer' },
      { label: 'Cable Length', value: 'As per depth requirement' },
      { label: 'Protection', value: 'IP68' },
    ],
    features: ['Slim 4-inch profile for narrow borewells', 'Stainless steel bowl and diffuser', 'High head multi-stage design', 'Sand-resistant floating impeller', 'Thermal motor protection'],
    applications: ['Deep borewells', 'Residential water supply', 'Farm irrigation', 'Community water schemes'],
  },
  {
    slug: 'maxbe-v4-submersible-2hp',
    name: 'MAXBEE V4 Submersible Pump',
    model: 'V4-2HP',
    categorySlug: 'v4-submersible',
    description: 'A 2 HP V4 borewell submersible pump for deep, high-head agricultural and residential applications.',
    motorPower: '2 HP (1.5 kW)',
    maxHead: 'Up to 90 m',
  },
  {
    slug: 'maxbe-v4-submersible-3hp',
    name: 'MAXBEE V4 Submersible Pump',
    model: 'V4-3HP',
    categorySlug: 'v4-submersible',
    description: 'A 3 HP V4 submersible pump for high-demand deep borewell applications.',
    motorPower: '3 HP (2.24 kW)',
    maxHead: 'Up to 120 m',
  },
];

export const productBySlug = (slug: string) => categories.find((category) => category.slug === slug);
export const productModelBySlug = (slug: string) => products.find((product) => product.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((category) => category.slug === slug);
