export const pages = {
  home: {
    path: '/',
    label: 'Home',
    title: 'Beauty, thoughtfully presented.',
    description: 'Explore the Sparkora storefront preview.',
  },
  shop: {
    path: '/shop',
    label: 'Shop',
    title: 'Shop all',
    description:
      'The catalogue is empty. Products and prices will appear here once the collection is ready.',
  },
  brands: {
    path: '/brands',
    label: 'Brands',
    title: 'Our brands',
    description: 'The brand directory is awaiting confirmation. No brands are listed yet.',
  },
  about: {
    path: '/about',
    label: 'About',
    title: 'About Sparkora',
    description:
      'Sparkora brings beauty products from multiple brands and retail branches together in one place.',
  },
  contact: {
    path: '/contact',
    label: 'Contact',
    title: 'Contact us',
    description: 'Customer care email, phone number and service hours are pending confirmation.',
  },
  stores: {
    path: '/stores',
    label: 'Our stores',
    title: 'Store locations',
    description:
      'Branch addresses, opening hours and local contact details are pending confirmation.',
  },
  account: {
    path: '/account',
    label: 'My account',
    title: 'Guest account',
    description:
      'You’re browsing as a guest. Sign-in and order history are unavailable in this preview.',
  },
  policies: {
    path: '/policies',
    label: 'Delivery & returns',
    title: 'Delivery & returns',
    description:
      'Delivery areas, fees and return terms are still under review. This preview accepts no orders or payments.',
  },
};

export type Page = (typeof pages)[keyof typeof pages];

export const mainLinks = [pages.home, pages.shop, pages.brands, pages.about, pages.contact];
