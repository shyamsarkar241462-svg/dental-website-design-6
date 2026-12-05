export type BusinessNiche =
  | 'Dentist'
  | 'MedicalClinic'
  | 'LocalBusiness'
  | 'PhotographyBusiness'
  | 'BeautySalon';

export type TreatmentCategory = 'All' | 'Cosmetic' | 'Implants' | 'General';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  duration: string;
  badge?: string;
  featuredTier?: 'primary' | 'dark' | 'standard';
  iconName: 'Sparkles' | 'ShieldCheck' | 'Smile' | 'HeartHandshake' | 'Sun' | 'Baby';
  procedureSteps: string[];
  faqs: FaqItem[];
}

export interface LocalityItem {
  slug: string;
  name: string;
  city: string;
  postalCode: string;
  landmarks: string[];
  description: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface OpeningHoursItem {
  dayOfWeek: string[];
  opens: string;
  closes: string;
  label: string;
}

export interface QuizGoalOption {
  id: string;
  label: string;
  sublabel: string;
  recommendedProtocol: string;
  estimatedTimeline: string;
  estimatedCost: string;
  icon: 'Smile' | 'ShieldCheck' | 'HeartHandshake' | 'Sun';
}

export interface SampleProtocolPlan {
  id: string;
  profileTag: string;
  title: string;
  bullets: string[];
  timeline: string;
  startingCost: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  matchedFor: string;
  treatment: string;
  rating: number;
  date: string;
  text: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  degrees: string;
  registrationNumber: string;
  experience: string;
  locationBadge: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export interface SiteConfig {
  shortName: string;
  subtitle: string;
  name: string;
  niche: BusinessNiche;
  nicheLabel: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  ogImage: string;
  priceRange: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  bookingUrl?: string;
  address: {
    street: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    landmark: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  openingHours: OpeningHoursItem[];
  hero: {
    pill: string;
    headline: string;
    subtext: string;
    image: string;
  };
  quiz: {
    goals: QuizGoalOption[];
    durations: string[];
    preferences: string[];
  };
  howItWorks: { step: string; title: string; description: string }[];
  samplePlans: SampleProtocolPlan[];
  comparison: {
    genericPoints: string[];
    tailoredPoints: string[];
  };
  doctor: DoctorProfile;
  reviews: ReviewItem[];
  services: ServiceItem[];
  localities: LocalityItem[];
  faqs: FaqItem[];
  socials: {
    instagram?: string;
    facebook?: string;
    justdial?: string;
    practo?: string;
    googleReviewsUrl?: string;
    ratingValue: number;
    reviewCount: number;
  };
}

export const siteConfig: SiteConfig = {
  shortName: 'Arvane',
  subtitle: 'PERSONALIZED DENTAL CARE',
  name: 'Arvane Dental Clinic',
  niche: 'Dentist',
  nicheLabel: 'Personalized Dental Clinic',
  tagline: 'Find your exact dental treatment plan & cost in 60 seconds.',
  description:
    'Take a 60-second dental self-assessment at Arvane Dental Clinic, Raja Park, Jaipur. Personalized protocols reviewed by Dr. Aian Khan (MDS).',
  url: 'https://arvanedental.vercel.app',
  logo: '/images/hero-studio.jpg',
  ogImage: '/images/hero-studio.jpg',
  priceRange: '₹₹',
  phone: '63772732XX',
  whatsappNumber: '9163772732XX',
  email: 'care@arvanedental.in',
  bookingUrl: 'https://cal.com/example/consultation',
  address: {
    street: '362/1, Lane No. 1, Behind Ramada Hotel',
    locality: 'Raja Park',
    city: 'Jaipur',
    state: 'Rajasthan',
    postalCode: '302004',
    country: 'IN',
    landmark: 'Behind Ramada Hotel, Raja Park (Near Bees Dukaan)',
  },
  geo: {
    latitude: 26.8986,
    longitude: 75.8266,
  },
  googleMapsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Raja+Park+Jaipur+Rajasthan+302004&output=embed',
  openingHours: [
    {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:30',
      closes: '20:00',
      label: '9:30 AM – 1:30 PM & 5:30 PM – 8:00 PM',
    },
    {
      dayOfWeek: ['Sunday'],
      opens: '11:00',
      closes: '13:30',
      label: '11:00 AM – 1:30 PM (By Appointment)',
    },
  ],
  hero: {
    pill: '60-Second Free Assessment • 12,000+ Smile Plans Created',
    headline: 'Not sure what works for your teeth? Find your exact plan in 3 clicks.',
    subtext:
      'Answer 3 quick questions below — Dr. Aian Khan’s team will map your tailored dental protocol & upfront cost estimate.',
    image: '/images/hero-studio.jpg',
  },
  quiz: {
    goals: [
      {
        id: 'align-gaps',
        label: 'Fix Crooked Teeth or Gaps',
        sublabel: 'Clear aligners or ultra-thin veneers',
        recommendedProtocol: '3Shape 3D Scan + Clear Aligner / E-Max Veneer Protocol',
        estimatedTimeline: '2 Visits (Veneers) or 6–10 Months (Aligners)',
        estimatedCost: '₹12,000/tooth or ₹45,000+ Aligners',
        icon: 'Smile',
      },
      {
        id: 'missing-teeth',
        label: 'Replace Missing Teeth',
        sublabel: 'Permanent zirconia dental implants',
        recommendedProtocol: '3D CBCT Guided Keyhole Zirconia Implant Protocol',
        estimatedTimeline: '1-Day Loading • Final Crown in 8–12 Weeks',
        estimatedCost: '₹22,000 – ₹45,000 per implant',
        icon: 'ShieldCheck',
      },
      {
        id: 'tooth-pain',
        label: 'Stop Toothache or Sensitivity',
        sublabel: 'Single-sitting painless root canal',
        recommendedProtocol: 'Topical Numbing + Single-Sitting Rotary Endodontics',
        estimatedTimeline: '45 Minutes (Single Visit Relief)',
        estimatedCost: '₹4,500 – ₹7,500',
        icon: 'HeartHandshake',
      },
      {
        id: 'brighten-smile',
        label: 'Brighten Yellow or Stained Teeth',
        sublabel: 'Zero-sensitivity laser whitening',
        recommendedProtocol: 'Biolase Cold-Light Laser + Mineral Desensitising',
        estimatedTimeline: '45 Minutes (4–6 Shades Brighter)',
        estimatedCost: '₹7,500 – ₹12,000',
        icon: 'Sun',
      },
    ],
    durations: [
      'Just Started',
      '6+ Months',
      '2+ Years',
      'Tried Other Clinics, Didn’t Work',
    ],
    preferences: [
      'Fastest Clinical Results',
      'Gentle & Pain-Free First',
      'Exact Cost & Timeline Estimate First',
    ],
  },
  howItWorks: [
    {
      step: '01',
      title: 'Take the 60-Sec Check',
      description:
        'Share your dental goal, how long you’ve had it, and your comfort preference—zero guesswork.',
    },
    {
      step: '02',
      title: 'MDS Specialist Review',
      description:
        'Dr. Aian Khan’s clinical team reviews your answers personally—no generic copy-paste quotes.',
    },
    {
      step: '03',
      title: 'Clear Roadmap on WhatsApp',
      description:
        'Receive your expected session count, recovery timeline, and written cost range directly on WhatsApp.',
    },
  ],
  samplePlans: [
    {
      id: 'plan-aligners',
      profileTag: 'PROFILE TYPE: FRONT GAPS / CROWDING',
      title: 'Discreet Aligner & Smile Blueprint',
      bullets: [
        'Root Cause Focus: Bite alignment & enamel symmetry',
        '3Shape 3D digital scan with zero messy putty',
        'Includes custom sequential trays & retainers',
      ],
      timeline: '6–12 Months',
      startingCost: 'From ₹45,000',
    },
    {
      id: 'plan-implant',
      profileTag: 'PROFILE TYPE: MISSING TOOTH / LOOSE DENTURE',
      title: 'Keyhole Zirconia Implant Plan',
      bullets: [
        'Root Cause Focus: Bone density & permanent chewing stability',
        '3D CBCT-guided painless keyhole placement',
        'US-FDA approved implant with 20+ year structural warranty',
      ],
      timeline: '1-Day Loading',
      startingCost: 'From ₹22,000',
    },
    {
      id: 'plan-rct',
      profileTag: 'PROFILE TYPE: SEVERE PAIN / DEEP DECAY',
      title: 'Single-Sitting Painless Salvage',
      bullets: [
        'Root Cause Focus: Nerve infection clearance & tooth preservation',
        'Topical numbing gel + apex-locator rotary cleaning',
        'Protective monolithic zirconia crown fit',
      ],
      timeline: '45 Mins',
      startingCost: 'From ₹4,500',
    },
  ],
  comparison: {
    genericPoints: [
      'Same generic package pitched to every patient',
      'Unclear session counts and surprise mid-treatment bills',
      'Messy traditional putty impressions and long waits',
      'No written roadmap before you sit in the chair',
    ],
    tailoredPoints: [
      'Custom protocol matched to your exact goal and timeline',
      'Written session count & total cost before starting',
      '60-second 3Shape 3D digital scan & pain-free numbing',
      'Personal review by Dr. Aian Khan (BDS, MDS)',
    ],
  },
  doctor: {
    slug: 'dr-aian-khan',
    name: 'Dr. Aian Khan',
    initials: 'AK',
    role: 'Chief Implantologist & Cosmetic Dentist',
    degrees: 'BDS, MDS — Periodontology & Oral Implantology',
    registrationNumber: 'Reg. No. RJ-4821-MDS',
    experience: '10+ Years',
    locationBadge: 'Raja Park, Jaipur',
    quote:
      'Every assessment is personally reviewed by our clinical team before we recommend a single session.',
    bio: 'Dr. Aian Khan leads Arvane Dental Clinic with a diagnostic-first philosophy—ensuring you understand your exact options, timeline, and investment before visiting.',
    credentials: [
      'BDS, MDS — Periodontology & Oral Implantology',
      '12,000+ personalized smile & implant plans mapped',
      '7-step Class-B autoclave sterilisation for every visit',
    ],
  },
  reviews: [
    {
      id: 'rev-1',
      name: 'Meera Khandelwal',
      initials: 'MK',
      matchedFor: 'Matched for: Front Gap & Aligners',
      treatment: 'Clear Aligners',
      rating: 5,
      date: '1 month ago',
      text: 'I took the quick assessment before visiting. Everything Dr. Aian Khan explained matched the exact timeline and cost—zero surprises.',
    },
    {
      id: 'rev-2',
      name: 'Raghavendra Singh',
      initials: 'RS',
      matchedFor: 'Matched for: Severe Toothache',
      treatment: 'Single-Sitting RCT',
      rating: 5,
      date: '2 weeks ago',
      text: 'Used the 60-second check because I had severe pain and dental anxiety. Got a same-day painless 45-minute root canal.',
    },
    {
      id: 'rev-3',
      name: 'Ankur Agarwal',
      initials: 'AA',
      matchedFor: 'Matched for: Missing Molar Implant',
      treatment: 'Dental Implant',
      rating: 5,
      date: '3 weeks ago',
      text: 'Got my father’s protocol and cost range on WhatsApp first, then met Dr. Aian Khan. Super smooth keyhole implant.',
    },
  ],
  services: [
    {
      id: 'dental-implants',
      slug: 'dental-implants-jaipur',
      title: 'Dental Implants',
      category: 'Implants',
      shortDescription:
        'Permanent, natural-feeling titanium & zirconia implants planned with 3D CBCT.',
      fullDescription:
        'Guided keyhole implant placement with 3D CBCT planning for rapid healing and lifelike strength.',
      priceRange: '₹22,000 – ₹45,000',
      duration: 'From 1-Day Loading',
      badge: 'From 1-Day Loading',
      featuredTier: 'primary',
      iconName: 'ShieldCheck',
      procedureSteps: [
        '3D CBCT digital jaw scan & bone density assessment',
        'Painless keyhole placement under local anaesthesia',
        'Custom shade-matched zirconia crown fixation',
      ],
      faqs: [
        {
          question: 'Kya Dental Implant lagwane me dard hota hai?',
          answer: 'Bilkul nahi. Digital keyhole technique aur topical numbing use hota hai.',
        },
      ],
    },
    {
      id: 'smile-makeover',
      slug: 'smile-makeover-veneers-jaipur',
      title: 'Smile Makeover & Veneers',
      category: 'Cosmetic',
      shortDescription:
        'Ultra-thin E-Max porcelain veneers calibrated to your natural facial harmony.',
      fullDescription:
        'Preview your new smile digitally before we touch a single tooth. Minimally invasive E-max porcelain crafted for natural facial harmony.',
      priceRange: '₹12,000 – ₹18,000 / tooth',
      duration: '2–3 Visits',
      badge: 'Most Requested',
      featuredTier: 'dark',
      iconName: 'Sparkles',
      procedureSteps: [
        '3D Digital Smile Design & trial smile preview',
        'Minimal enamel preparation & digital intraoral scan',
        'Precision bonding of handcrafted E-max porcelain veneers',
      ],
      faqs: [
        {
          question: 'Kya veneers natural lagte hain?',
          answer: 'Haan, natural enamel translucency ke hisaab se custom shade match hota hai.',
        },
      ],
    },
    {
      id: 'clear-aligners',
      slug: 'clear-aligners-braces-jaipur',
      title: 'Clear Aligners & Braces',
      category: 'Cosmetic',
      shortDescription:
        'Invisible, removable 3D-printed trays calibrated for discreet tooth movement.',
      fullDescription:
        'Custom 3D-printed clear aligners designed for working professionals and teens.',
      priceRange: '₹45,000 – ₹1,10,000',
      duration: '6–14 Months',
      featuredTier: 'standard',
      iconName: 'Smile',
      procedureSteps: [
        'Zero-mess 3D intraoral scan & alignment simulation',
        'Custom sequential aligner trays delivered',
        'Bi-monthly progress checks & retainers',
      ],
      faqs: [
        {
          question: 'Kya aligners pehen kar baat karne me dikkat hoti hai?',
          answer: 'Pehle 2–3 din halka feel hota hai, uske baad bilkul normal speech rehti hai.',
        },
      ],
    },
    {
      id: 'painless-root-canal',
      slug: 'painless-root-canal-jaipur',
      title: 'Painless Root Canal',
      category: 'General',
      shortDescription:
        'Save your natural tooth in a single, pain-free 45-minute visit.',
      fullDescription:
        'Apex-locator guided single-sitting root canal therapy with painless numbing gel.',
      priceRange: '₹4,500 – ₹7,500',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'HeartHandshake',
      procedureSteps: [
        'Digital X-ray & topical numbing gel',
        'Rotary automated cleaning in 45 minutes',
        'Protective zirconia crown placement',
      ],
      faqs: [
        {
          question: 'Kya Root Canal ek hi sitting me ho jata hai?',
          answer: 'Haan, 90% cases me single sitting me complete ho jata hai.',
        },
      ],
    },
    {
      id: 'laser-whitening',
      slug: 'laser-teeth-whitening-jaipur',
      title: 'Laser Teeth Whitening',
      category: 'Cosmetic',
      shortDescription:
        '45 minutes me 4–6 shades brighter smile with zero enamel sensitivity.',
      fullDescription:
        'Desensitising-infused Diode laser whitening ideal before weddings or special events.',
      priceRange: '₹7,500 – ₹12,000',
      duration: 'Single Sitting (45 min)',
      featuredTier: 'standard',
      iconName: 'Sun',
      procedureSteps: [
        'Shade assessment & gentle polishing',
        'Gum barrier protection & desensitising gel',
        '3 cycles of cold-light laser activation',
      ],
      faqs: [
        {
          question: 'Whitening ke baad sensitivity hoti hai kya?',
          answer: 'Desensitising mineral paste se sensitivity minimal ya zero rehti hai.',
        },
      ],
    },
    {
      id: 'kids-preventive',
      slug: 'kids-preventive-dentistry-jaipur',
      title: 'Kids & Preventive Care',
      category: 'General',
      shortDescription:
        'Gentle fluoride protection, painless fillings & cavity-free habits.',
      fullDescription:
        'Calm, fear-free paediatric dental visits designed so kids actually enjoy checkups.',
      priceRange: '₹800 – ₹2,500',
      duration: '30 Mins',
      featuredTier: 'standard',
      iconName: 'Baby',
      procedureSteps: [
        'Tell-Show-Do gentle introduction',
        'Painless checkup & fluoride varnish',
        'Brushing & nutrition guidance',
      ],
      faqs: [
        {
          question: 'Bachche ka pehla checkup kab karwana chahiye?',
          answer: 'Har 6 mahine me preventive checkup best rehta hai.',
        },
      ],
    },
  ],
  localities: [
    {
      slug: 'raja-park',
      name: 'Raja Park',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Behind Ramada Hotel', '2 mins from Bees Dukaan', 'M.D. Road'],
      description:
        'Located at 362/1, Lane No. 1 behind Ramada Hotel in Raja Park, Arvane Dental Clinic brings personalized implantology, aligners, and painless dental care.',
      highlights: [
        'Led by Dr. Aian Khan (BDS, MDS)',
        'Personalized 60-second treatment assessment',
        'Morning & Evening slots + Sunday mornings',
      ],
      faqs: [
        {
          question: 'Where is Arvane Dental Clinic in Raja Park?',
          answer: '362/1, Lane No. 1, Behind Ramada Hotel, Raja Park, Jaipur 302004.',
        },
      ],
    },
    {
      slug: 'adarsh-nagar',
      name: 'Adarsh Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['Bees Dukaan', 'Acharya Kriplani Marg', '2 mins from Raja Park'],
      description:
        'Patients from Adarsh Nagar and Jawahar Nagar trust Arvane Dental Clinic for personalized clear aligners, painless RCT, and dental implants.',
      highlights: [
        'MDS Specialist Care by Dr. Aian Khan',
        'Class-B autoclave sterilisation',
        'Zero waiting room overlap',
      ],
      faqs: [
        {
          question: 'Do you offer Clear Aligners near Adarsh Nagar?',
          answer: 'Yes, just 2 minutes from Bees Dukaan, Adarsh Nagar.',
        },
      ],
    },
    {
      slug: 'tilak-nagar',
      name: 'Tilak Nagar',
      city: 'Jaipur',
      postalCode: '302004',
      landmarks: ['JLN Marg', 'Tilak Nagar Park', 'Malviya Nagar Corridor'],
      description:
        'Same-day dental pain relief and personalized cosmetic dentistry for residents of Tilak Nagar and C-Scheme.',
      highlights: [
        'Single-sitting painless root canal',
        'Direct WhatsApp plan & cost review',
        'Easy parking outside our Raja Park studio',
      ],
      faqs: [
        {
          question: 'Can I get a same-day appointment from Tilak Nagar?',
          answer: 'Yes. Complete the 60-second check or call 63772732XX.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Kya ye online assessment aur initial plan free hai?',
      answer:
        '100% haan. 3-click assessment bilkul free hai aur aapko bina kisi charge ke expected protocol aur approximate cost range mil jati hai.',
    },
    {
      question: 'Quiz bharne ke kitni der baad expert contact karte hain?',
      answer:
        'Submit karte hi aapka WhatsApp pre-filled answers ke saath khul jata hai, aur clinic hours me 10–15 minute ke andar Dr. Aian Khan ki team reply karti hai.',
    },
    {
      question: 'Kya plan lene ke liye koi force ya hidden commitment hai?',
      answer:
        'Bilkul nahi. Aap pehle apna roadmap aur written pricing dekh sakte hain, aur sirf tabhi visit book karein jab aap fully comfortable hon.',
    },
    {
      question: 'Kya online / WhatsApp photo consultation bhi available hai?',
      answer:
        'Haan! Assessment ke baad aap WhatsApp par apni tooth ya smile photo share karke preliminary guidance le sakte hain.',
    },
  ],
  socials: {
    instagram: 'https://www.instagram.com/arvanedental/',
    googleReviewsUrl: 'https://maps.google.com/?q=26.8986,75.8266',
    ratingValue: 4.9,
    reviewCount: 1200,
  },
};
