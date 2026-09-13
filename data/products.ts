import { Product } from '../types';

/**
 * The catalogue. It lives here rather than inside the Products page because
 * the dashboard needs it too, to seed the demo order history and to offer a
 * one-click reorder.
 */
export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Collection OALI',
    description: 'Pureté naturelle. Un design minimaliste en verre blanc.',
    fullDescription: 'La collection OALI incarne la simplicité et l\'élégance. Son verre blanc mat diffuse une lumière douce et apaisante. Parfaite pour les spas et les environnements épurés, elle offre une fragrance subtile de coton et de musc blanc.',
    category: 'Hotel',
    image: '/images/oali.jpg',
    basePrice: 35.00,
    specs: { burnTime: '60 h', weight: '240g', waxType: 'Végétal', notes: ['Coton', 'Musc Blanc', 'Jasmin'] }
  },
  {
    id: '2',
    name: 'Collection HORIANCE',
    description: 'Sophistication nocturne. Verre fumé noir et branding argenté.',
    fullDescription: 'HORIANCE est la signature des lieux d\'exception. Son contenant en verre noir profond et ses finitions luxueuses en font l\'accessoire idéal pour les bars d\'hôtels et les soirées exclusives. Notes envoûtantes d\'ambre et de cuir.',
    category: 'Event',
    image: '/images/horiance.jpg',
    basePrice: 42.00,
    specs: { burnTime: '55 h', weight: '230g', waxType: 'Soja', notes: ['Ambre', 'Cuir', 'Bois de Oud'] }
  },
  {
    id: '3',
    name: 'Collection SERENITY',
    description: 'Douceur minérale. Pot en céramique grès beige aux lignes épurées.',
    fullDescription: 'SERENITY est un retour à l\'essentiel. Son contenant en céramique artisanale au toucher velouté s\'intègre parfaitement dans les intérieurs modernes et zen. Une diffusion lente pour une ambiance apaisante.',
    category: 'Gift',
    image: '/images/serenity.jpg',
    basePrice: 29.50,
    specs: { burnTime: '45 h', weight: '200g', waxType: 'Soja', notes: ['Fleur de Coton', 'Lin', 'Musc'] }
  },
  {
    id: '4',
    name: 'Collection RASTELI',
    description: 'Art et Design. Céramique texturée aux motifs géométriques pastel.',
    fullDescription: 'Plus qu\'une bougie, RASTELI est un objet de décoration. Son contenant aux teintes pastel et aux reliefs géométriques attire le regard. Une pièce maîtresse pour les bureaux créatifs ou les boutiques design.',
    category: 'Office',
    image: '/images/rasteli.jpg',
    basePrice: 38.00,
    specs: { burnTime: '50 h', weight: '350g', waxType: 'Végétal', notes: ['Lotus', 'Thé Vert', 'Bambou'] }
  },
  {
    id: '5',
    name: 'Collection VAN REMOORTEL',
    description: 'Nature brute. Contenant en bois véritable pour une ambiance rustique.',
    fullDescription: 'Un retour aux sources avec VAN REMOORTEL. Chaque pièce est unique, habillée d\'écorce ou de bois brut. Elle diffuse une odeur boisée authentique qui transforme n\'importe quel espace en refuge forestier.',
    category: 'Hotel',
    image: '/images/van-remoortel.jpg',
    basePrice: 45.00,
    specs: { burnTime: '40 h', weight: '210g', waxType: 'Végétal', notes: ['Cèdre', 'Pin', 'Mousse de Chêne'] }
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
