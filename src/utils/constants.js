/**
 * @typedef {Object} NavLinkItem
 * @property {string} name
 * @property {string} path
 */

/**
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * @typedef {Object} SocialLinkItem
 * @property {string} name
 * @property {string} url
 * @property {string} icon
 */

/**
 * @type {SocialLinkItem[]}
 */
export const SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://facebook.com/odiobom', icon: 'Link' }, // Using Link as a generic social icon
  { name: 'Instagram', url: 'https://instagram.com/odiobom', icon: 'Globe' }, // Using Globe as a generic social icon
  { name: 'Twitter', url: 'https://twitter.com/odiobom', icon: 'MessageCircle' }, // Using MessageCircle as a generic social icon
];

/**
 * @typedef {Object} ServiceItem
 * @property {string} title
 * @property {string} description
 * @property {string} icon
 */

/**
 * @type {ServiceItem[]}
 */
export const SERVICES_DATA = [
  {
    title: 'Donat Klasik',
    description: 'Donat lembut dengan taburan gula halus atau glaze vanila. Kesederhanaan yang tak lekang oleh waktu.',
    icon: 'Heart',
  },
  {
    title: 'Donat Premium',
    description: 'Varian donat dengan topping dan isian mewah, seperti cokelat Belgia, matcha, atau tiramisu.',
    icon: 'Star',
  },
  {
    title: 'Donat Buah Segar',
    description: 'Donat dengan topping buah-buahan segar musiman, memberikan rasa manis dan asam yang seimbang.',
    icon: 'Image',
  },
  {
    title: 'Donat Custom',
    description: 'Pesan donat sesuai keinginan Anda untuk acara spesial. Desain dan rasa bisa disesuaikan.',
    icon: 'Edit',
  },
];

/**
 * @typedef {Object} TestimonialItem
 * @property {string} quote
 * @property {string} author
 * @property {string} role
 */

/**
 * @type {TestimonialItem[]}
 */
export const TESTIMONIALS_DATA = [
  {
    quote: "Donat OdioBom selalu jadi pilihan utama keluarga kami. Rasanya autentik dan teksturnya lembut banget!",
    author: "Budi Santoso",
    role: "Pelanggan Setia",
  },
  {
    quote: "Saya suka sekali varian donat premiumnya, terutama yang cokelat. Benar-benar memanjakan lidah!",
    author: "Siti Aminah",
    role: "Food Blogger",
  },
  {
    quote: "Pelayanan cepat dan ramah, donatnya fresh setiap hari. OdioBom memang juaranya donat!",
    author: "Rina Dewi",
    role: "Penyelenggara Acara",
  },
];

/**
 * @typedef {Object} GalleryItem
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

/**
 * @type {GalleryItem[]}
 */
export const GALLERY_IMAGES = [
  { id: '1', src: '/images/donut-1.svg', alt: 'Donat Cokelat Klasik', category: 'Klasik' },
  { id: '2', src: '/images/donut-2.svg', alt: 'Donat Stroberi Glaze', category: 'Buah' },
  { id: '3', src: '/images/donut-3.svg', alt: 'Donat Matcha', category: 'Premium' },
  { id: '4', src: '/images/donut-4.svg', alt: 'Donat Karamel Kacang', category: 'Premium' },
  { id: '5', src: '/images/donut-5.svg', alt: 'Donat Blueberry', category: 'Buah' },
  { id: '6', src: '/images/donut-6.svg', alt: 'Donat Gula Halus', category: 'Klasik' },
  { id: '7', src: '/images/donut-1.svg', alt: 'Donat Cokelat Sprinkle', category: 'Klasik' },
  { id: '8', src: '/images/donut-2.svg', alt: 'Donat Red Velvet', category: 'Premium' },
  { id: '9', src: '/images/donut-3.svg', alt: 'Donat Lemon Glaze', category: 'Buah' },
];

/**
 * @typedef {Object} PricingPlan
 * @property {string} name
 * @property {string} price
 * @property {string} description
 * @property {string[]} features
 */

/**
 * @type {PricingPlan[]}
 */
export const PRICING_PLANS = [
  {
    name: 'Paket Personal',
    price: 'Rp 25.000',
    description: 'Untuk menikmati donat favorit Anda sendiri.',
    features: ['3 Donat Pilihan', '1 Minuman Kopi/Teh', 'Kemasan Personal'],
  },
  {
    name: 'Paket Keluarga',
    price: 'Rp 85.000',
    description: 'Berbagi kebahagiaan dengan keluarga tercinta.',
    features: ['1 Lusin Donat Campur', '4 Minuman Kopi/Teh', 'Kemasan Keluarga', 'Gratis Pengiriman*'],
  },
  {
    name: 'Paket Acara',
    price: 'Mulai Rp 250.000',
    description: 'Sempurna untuk pesta, rapat, atau acara spesial.',
    features: ['2 Lusin Donat Custom', 'Pilihan Topping Eksklusif', 'Desain Logo Donat', 'Diskon Volume'],
  },
];