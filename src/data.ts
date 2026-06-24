import bridalGlow from './assets/images/bridal_glow_1781717152458.jpg';
import hydraglowFacial from './assets/images/hydraglow_facial_1781717171235.jpg';
import classicFacial from './assets/images/classic_facial_1781717186897.jpg';
import haircutBlowdry from './assets/images/haircut_blowdry_1781717199920.jpg';
import keratinTreatment from './assets/images/keratin_treatment_1781717215679.jpg';
import aromatherapyMassage from './assets/images/aromatherapy_massage_1781717232562.jpg';
import spaManipedi from './assets/images/spa_manipedi_1781717248039.jpg';
import threadingLips from './assets/images/threading_lips_1781717261201.jpg';
import fullBodyWaxing from './assets/images/full_body_waxing_1781717273549.jpg';

import straightRazorShave from './assets/images/straight_razor_shave_1781717288362.jpg';
import mensHairColor from './assets/images/mens_hair_color_1781717301910.jpg';
import charcoalFacial from './assets/images/charcoal_facial_1781717314566.jpg';
import hotStone from './assets/images/hot_stone_1781717335432.jpg';
import mensGroomingCombo from './assets/images/mens_grooming_combo_1781717349644.jpg';
import mensManipedi from './assets/images/mens_manipedi_1781717363173.jpg';
import mensDtan from './assets/images/mens_dtan_1781717378656.jpg';

import kidsFunHaircut from './assets/images/kids_fun_haircut_1781717396809.jpg';
import mundanCeremony from './assets/images/mundan_ceremony_1781717412329.jpg';
import seniorHaircut from './assets/images/senior_haircut_1781717425816.jpg';

import vitaminCFacial from './assets/images/vitamin_c_facial_1781718321116.jpg';
import ayurvedicHairSpa from './assets/images/ayurvedic_hair_spa_1781718339894.jpg';
import preBridalPackage from './assets/images/pre_bridal_package_1781718357534.jpg';
import mensScalpTreatment from './assets/images/mens_scalp_treatment_1781718376106.jpg';
import seniorHandMassage from './assets/images/senior_hand_massage_1781718392743.jpg';

import { Service, Professional, PackageConfig } from './types';

export const services: Service[] = [
  // Women
  { id: 'w1', name: 'Royal Bridal Glow Package', category: 'Women', description: 'Bridal facial + mehendi prep + makeup trial + hair styling.', duration: '240 min', price: 8999, rating: 4.9, image: bridalGlow, isPremium: true },
  { id: 'w2', name: 'HydraGlow Premium Facial', category: 'Women', description: 'Korean-style hydration, vitamin infusion & anti-pigmentation boost.', duration: '75 min', price: 1799, rating: 4.8, image: hydraglowFacial, isPremium: true },
  { id: 'w3', name: 'Classic Glow Facial', category: 'Women', description: 'Deep cleansing, exfoliation & relaxing massage for instant radiance.', duration: '60 min', price: 899, rating: 4.7, image: classicFacial },
  { id: 'w4', name: 'Salon Haircut & Blow-dry', category: 'Women', description: 'Stylist-led cut, wash & blow-dry at your home.', duration: '45 min', price: 699, rating: 4.8, image: haircutBlowdry },
  { id: 'w5', name: 'Keratin Smoothing Treatment', category: 'Women', description: 'Frizz-free silky hair lasting up to 4 months.', duration: '180 min', price: 4999, rating: 4.9, image: keratinTreatment, isPremium: true },
  { id: 'w6', name: 'Aromatherapy Body Massage', category: 'Women', description: '60-min full body relaxation with essential oils.', duration: '60 min', price: 1499, rating: 4.8, image: aromatherapyMassage },
  { id: 'w7', name: 'Spa Mani-Pedi Combo', category: 'Women', description: 'Aromatic soak, scrub, cuticle care & polish.', duration: '90 min', price: 1299, rating: 4.7, image: spaManipedi },
  { id: 'w8', name: 'Eyebrow Threading & Upper Lip', category: 'Women', description: 'Precision shaping by senior artists.', duration: '20 min', price: 199, rating: 4.7, image: threadingLips },
  { id: 'w9', name: 'Full Body Waxing', category: 'Women', description: 'Rica wax, gentle on skin, full arms & legs + ...', duration: '90 min', price: 1599, rating: 4.6, image: fullBodyWaxing },
  { id: 'w10', name: 'Vitamin C Brightening Facial', category: 'Women', description: 'Antioxidant rich facial for glowing, even-toned skin.', duration: '60 min', price: 1499, rating: 4.8, image: vitaminCFacial },
  { id: 'w11', name: 'Ayurvedic Hair Spa', category: 'Women', description: 'Herbal hair spa for deep conditioning and scalp health.', duration: '60 min', price: 1299, rating: 4.7, image: ayurvedicHairSpa },
  { id: 'w12', name: 'Pre-Bridal Grooming Package', category: 'Women', description: 'Complete prep: wax, facial, body polishing & threading.', duration: '180 min', price: 4999, rating: 4.9, image: preBridalPackage, isPremium: true },
  
  // Men
  { id: 'm1', name: 'Royal Straight Razor Shave', category: 'Men', description: 'Hot towel prep, premium foam & precision straight razor finish.', duration: '30 min', price: 399, rating: 4.8, image: straightRazorShave },
  { id: 'm2', name: 'Men\'s Hair Color & Beard Tint', category: 'Men', description: 'Ammonia-free color for natural-looking grey coverage.', duration: '60 min', price: 1199, rating: 4.7, image: mensHairColor },
  { id: 'm3', name: 'Charcoal DeepClean Facial (Men)', category: 'Men', description: 'Detox facial with charcoal mask for oil control & blackheads.', duration: '60 min', price: 999, rating: 4.8, image: charcoalFacial },
  { id: 'm4', name: 'Hot Stone Back Massage (Men)', category: 'Men', description: 'Stress-release massage with warm basalt stones & aroma oils.', duration: '60 min', price: 1299, rating: 4.9, image: hotStone },
  { id: 'm5', name: 'Men\'s Grooming Combo', category: 'Men', description: 'Haircut + beard styling + face cleanup.', duration: '60 min', price: 799, rating: 4.8, image: mensGroomingCombo },
  { id: 'm6', name: 'Men\'s Mani-Pedi Grooming', category: 'Men', description: 'Nail shaping, callus removal & relaxing foot soak.', duration: '60 min', price: 799, rating: 4.7, image: mensManipedi },
  { id: 'm7', name: 'Men\'s D-Tan & Cleanup', category: 'Men', description: 'Refresh skin by removing sun tan and dead cells.', duration: '45 min', price: 599, rating: 4.6, image: mensDtan },
  { id: 'm8', name: 'Scalp Treatment & Massage', category: 'Men', description: 'Deep conditioning and stress-relieving scalp massage.', duration: '45 min', price: 699, rating: 4.9, image: mensScalpTreatment },

  // Children
  { id: 'c1', name: 'Kids Fun Haircut', category: 'Children', description: 'Painless, quick and stylish haircut for kids.', duration: '30 min', price: 399, rating: 4.9, image: kidsFunHaircut },
  { id: 'c2', name: 'Mundan Ceremony Styling', category: 'Children', description: 'Traditional and safe first haircut experience at home.', duration: '45 min', price: 799, rating: 4.8, image: mundanCeremony },
  { id: 'c3', name: 'Girls Hair Braiding & Styling', category: 'Children', description: 'Cute, painless braids and festival hair styling.', duration: '40 min', price: 499, rating: 4.9, image: 'https://images.unsplash.com/photo-1616428751543-982eb4b71ece?auto=format&fit=crop&w=800&q=80' },
  
  // Senior
  { id: 's1', name: 'Gentle Haircut & Grooming', category: 'Senior Citizens', description: 'Comfortable at-home grooming with extra care.', duration: '45 min', price: 499, rating: 5.0, image: seniorHaircut },
  { id: 's2', name: 'Relaxing Hand & Foot Massage', category: 'Senior Citizens', description: 'Gentle and soothing massage designed for seniors.', duration: '45 min', price: 599, rating: 4.9, image: seniorHandMassage },
];

export const packages: PackageConfig[] = [
  {
    id: 'p1',
    name: 'Basic',
    type: 'Basic',
    description: 'Essential grooming for your monthly needs.',
    price: 1499,
    features: ['Haircut & Styling', 'Basic Cleanup', 'Threading/Trimming', 'Standard Support'],
  },
  {
    id: 'p2',
    name: 'Premium',
    type: 'Premium',
    description: 'Elevated experience with spa essentials.',
    price: 2999,
    features: ['Advanced Styling', 'O3+ Facial', 'Spa Manicure & Pedicure', 'Priority Booking'],
  },
  {
    id: 'p3',
    name: 'Luxury',
    type: 'Luxury',
    description: 'The ultimate royal pampering at home.',
    price: 5999,
    features: ['Glass Skin Treatment', 'Luxury Hair Spa', 'Aromatherapy Session', 'Senior Artist Assignment', 'Free Post-Service Kit'],
  }
];

export const professionals: Professional[] = [
  {
    id: 'pro1',
    name: 'Aisha Sharma',
    experience: '8 Years',
    rating: 4.9,
    specialization: ['Bridal Makeup', 'Korean Facials'],
    languages: ['English', 'Hindi'],
    verified: true,
    image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'pro2',
    name: 'Rohan Gupta',
    experience: '5 Years',
    rating: 4.8,
    specialization: ['Men Hair Styling', 'Beard Art'],
    languages: ['English', 'Hindi'],
    verified: true,
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'pro3',
    name: 'Priya Iyer',
    experience: '12 Years',
    rating: 5.0,
    specialization: ['Senior Citizen Care', 'Hair Treatments'],
    languages: ['English', 'Tamil', 'Hindi'],
    verified: true,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  }
];
