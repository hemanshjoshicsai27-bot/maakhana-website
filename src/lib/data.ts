export const navLinks = [
  { name: 'Student Meals', href: '/student' },
  { name: 'Corporate', href: '/corporate' },
  { name: 'Elderly', href: '/elderly' },
];

export const heroHeadlines = [
  'From Maa’s hands to your table — Maakhana.',
  'Because nothing feels like Maa’s cooking.',
  'Homely food. Real ingredients. Made by loving hands.',
];

export const categories = [
  {
    title: 'Student Meals',
    id: 'student',
    imageId: 'student-meals',
  },
  {
    title: 'Elderly Meals',
    id: 'elderly',
    imageId: 'elderly-meals',
  },
  {
    title: 'Corporate Meals',
    id: 'corporate',
    imageId: 'corporate-meals',
  },
];

export const subscriptions = [
  {
    id: 'special-thali',
    name: 'Special Thali',
    imageId: 'special-thali',
    description: 'For days when you want a little something extra. A feast from home.',
    price: '₹150-₹200',
  },
  {
    id: 'classical-comfort-thali',
    name: 'Classical Comfort Thali',
    imageId: 'classical-comfort-thali',
    description: 'Your everyday perfect meal. Balanced, wholesome, and full of love.',
    price: '₹120-₹150',
  },
  {
    id: 'gentle-thali',
    name: 'Gentle Thali',
    imageId: 'gentle-thali',
    description: 'Light on the stomach, high on comfort. Perfect for easy digestion.',
    price: '₹100-₹130',
  },
  {
    id: 'rice-combo',
    name: 'Rice Combo',
    imageId: 'rice-combo',
    description: 'A simple, fulfilling meal with our flavorful rice and a side of curry.',
    price: '₹80-₹100',
  },
  {
    id: 'mini-meals',
    name: 'Mini Meals',
    imageId: 'mini-meals',
    description: 'A smaller portion for a lighter appetite, without compromising on taste.',
    price: '₹70-₹90',
  },
];

export const reviews = [
  {
    name: 'Ankit Sharma',
    rating: 5,
    comment: 'Feels just like my mom’s cooking. Being away from home, this is a blessing. The delivery is always on time!',
    imageId: 'review-1',
  },
  {
    name: 'Priya Singh',
    rating: 5,
    comment: 'I order for my elderly parents and they love it. The food is simple, not too spicy, and feels very fresh. Thank you, Maakhana!',
    imageId: 'review-2',
  },
  {
    name: 'Rahul Verma',
    rating: 4,
    comment: 'The best part is the variety. I don’t get bored of the food. It’s a reliable service for any student living in a hostel.',
    imageId: 'review-3',
  },
  {
    name: 'Sneha Gupta',
    rating: 5,
    comment: 'The quality and hygiene are top-notch. It\'s my go-to for daily lunch at the office. So much better than canteen food.',
    imageId: 'review-1'
  }
];

export const stats = [
  { value: '30,000+', label: 'Meals Delivered' },
  { value: '50+', label: 'Home Chefs' },
  { value: 'Jaipur', label: 'Serving All Across' },
  { value: '100%', label: 'Homely Preparation' },
];

export const footerLinks = [
  { name: 'Home', href: '/' },
  { name: 'Student Meals', href: '/student' },
  { name: 'Corporate', href: '/corporate' },
  { name: 'Elderly', href: '/elderly' },
  { name: 'Contact', href: 'tel:+917976801537' },
  { name: 'WhatsApp', href: 'https://wa.me/917976801537' },
];

export const coupons = [
    { code: 'WELCOME100', discount: 'Flat ₹100 OFF', description: 'On your first order with us.' },
    { code: 'YUMMY200', discount: 'Flat ₹200 OFF', description: 'On monthly subscription plans.' },
];

export const categoryData: Record<string, { heroImageId: string; thalis: { name: string; price: number; description: string; }[] }> = {
    student: {
        heroImageId: 'student-hero',
        thalis: [
            { name: 'Deluxe Student Thali', price: 140, description: '4 Chapatis, 1 Sabzi, Dal, Rice, Salad. Perfect for hungry students!' },
            { name: 'Special Student Thali', price: 120, description: '3 Chapatis, 1 Sabzi, Dal, Rice. The balanced, everyday choice.' },
            { name: 'Mini Student Thali', price: 90, description: '3 Chapatis, 1 Sabzi, Dal. Light, yet fulfilling for a quick meal.' },
        ],
    },
    elderly: {
        heroImageId: 'elderly-hero',
        thalis: [
            { name: 'Gentle Care Thali', price: 110, description: '2 Soft Chapatis, 1 Low-spice Sabzi, Moong Dal, Khichdi, Salad.' },
            { name: 'Simple Delight Thali', price: 130, description: '3 Soft Chapatis, 1 Seasonal Sabzi, Dal, Rice. Comfort in every bite.' },
            { name: 'Light Mini Meal', price: 80, description: '2 Soft Chapatis, 1 simple Dal. Easy to digest and nutritious.' },
        ],
    },
    corporate: {
        heroImageId: 'corporate-hero',
        thalis: [
            { name: 'Executive Lunch Thali', price: 160, description: '3 Chapatis, Paneer Sabzi, Dal Makhani, Jeera Rice, Sweet, Salad.' },
            { name: 'Working Pro Thali', price: 130, description: '4 Chapatis, 1 Sabzi, Dal Fry, Rice. The perfect power lunch.' },
            { name: 'Quick Bite Combo', price: 100, description: 'Dal-Rice or Kadhi-Rice combo for a fast and tasty meal.' },
        ],
    },
};

export const addOns = [
  { id: 'extra-chapati', label: 'Extra Chapati (2 pcs)', price: 20 },
  { id: 'extra-sabzi', label: 'Extra Sabzi', price: 40 },
  { id: 'extra-rice', label: 'Extra Rice', price: 30 },
  { id: 'raita', label: 'Raita', price: 25 },
];

    