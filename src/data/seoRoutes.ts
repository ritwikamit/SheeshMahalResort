export type PageRoute =
  | 'home'
  | 'venues'
  | 'catering'
  | 'rituals'
  | 'gallery'
  | 'packages'
  | 'faqs'
  | 'terms'
  | 'cookies'
  | 'feedback';

export interface RouteSEO {
  route: PageRoute;
  path: string;
  canonical: string;
  title: string;
  description: string;
  breadcrumbName: string;
  robots: string;
  heroImage: string;
}

export const SITE_URL = 'https://www.sheeshmahalresorts.com';

export const SEO_ROUTES: Record<PageRoute, RouteSEO> = {
  home: {
    route: 'home',
    path: '/',
    canonical: `${SITE_URL}/`,
    title: 'Sheesh Mahal Resort Patna — Wedding Venues & Lawns',
    description:
      "Royal wedding venue on Ashiana–Digha Road opposite St. Xavier's College, Patna. 45,000+ sq. ft. starlit lawns, AC Sheesh ballroom, valet parking & catering.",
    breadcrumbName: 'Home',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/reels_posters/DgMrZjGzn_o.webp`,
  },
  venues: {
    route: 'venues',
    path: '/venues',
    canonical: `${SITE_URL}/venues`,
    title: 'Wedding Venues & Banquet Halls | Sheesh Mahal Resort Patna',
    description:
      'Explore 45,000+ sq. ft. of wedding venues in Patna: AC Grand Sheesh Ballroom, Shahi Utsav Lawn, Vedic Mandap & Poolside Courtyard for 200 to 2,000+ guests.',
    breadcrumbName: 'Wedding Venues',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/heroes/venues-hero.webp`,
  },
  packages: {
    route: 'packages',
    path: '/packages',
    canonical: `${SITE_URL}/packages`,
    title: 'Wedding Packages & Pricing Tiers | Sheesh Mahal Resort',
    description:
      'Explore transparent wedding packages in Patna for 300 to 2,000+ guests, including AC ballrooms, multi-cuisine catering, mandap decor, and bridal suites.',
    breadcrumbName: 'Wedding Packages',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/heroes/packages-hero.webp`,
  },
  catering: {
    route: 'catering',
    path: '/catering',
    canonical: `${SITE_URL}/catering`,
    title: 'Wedding Catering & Shahi Banquets | Sheesh Mahal Patna',
    description:
      'In-house wedding catering in Patna featuring Awadhi Dum Pukht, Bihari heritage dishes, live chaat counters, and segregated pure-vegetarian & Jain kitchens.',
    breadcrumbName: 'Shahi Catering',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/heroes/catering-hero.webp`,
  },
  faqs: {
    route: 'faqs',
    path: '/faqs',
    canonical: `${SITE_URL}/faqs`,
    title: 'Wedding FAQs & Booking Info | Sheesh Mahal Resort Patna',
    description:
      'Find verified answers on guest capacity, pure-vegetarian catering, power backup, valet parking, location, and date booking at Sheesh Mahal Resort Patna.',
    breadcrumbName: 'Wedding FAQs',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/heroes/faqs-hero.webp`,
  },
  gallery: {
    route: 'gallery',
    path: '/gallery',
    canonical: `${SITE_URL}/gallery`,
    title: 'Wedding Photo & Video Gallery | Sheesh Mahal Resort Patna',
    description:
      'Browse real photographs of wedding celebrations, illuminated Baraat lawns, revolving Varmala stages, and banquet setups at Sheesh Mahal Resort Patna.',
    breadcrumbName: 'Photo & Video Gallery',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/heroes/gallery-hero.webp`,
  },
  rituals: {
    route: 'rituals',
    path: '/rituals',
    canonical: `${SITE_URL}/rituals`,
    title: 'Wedding Rituals & Ceremonies | Sheesh Mahal Resort Patna',
    description:
      "Dedicated setups for Haldi, Mehndi, Sangeet, Baraat, Vedic Saat Phere, Nikah, and Anand Karaj ceremonies at Sheesh Mahal Resort, Ashiana–Digha Road, Patna.",
    breadcrumbName: 'Wedding Rituals',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/images/heroes/rituals-hero.webp`,
  },
  feedback: {
    route: 'feedback',
    path: '/feedback',
    canonical: `${SITE_URL}/feedback`,
    title: 'Guest Reviews & Feedback | Sheesh Mahal Resort Patna',
    description:
      'Share your genuine wedding celebration feedback and guest experience for Sheesh Mahal Resort on Ashiana–Digha Road, Patna, or print our QR standee.',
    breadcrumbName: 'Guest Reviews',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    heroImage: `${SITE_URL}/og-preview.jpg`,
  },
  terms: {
    route: 'terms',
    path: '/terms',
    canonical: `${SITE_URL}/terms`,
    title: 'Terms & Booking Protocols | Sheesh Mahal Resort Patna',
    description:
      'Official reservation terms, venue booking protocols, cancellation guidelines, and event policies for Sheesh Mahal Resort, Ashiana–Digha Road, Patna.',
    breadcrumbName: 'Terms & Conditions',
    robots: 'index, follow',
    heroImage: `${SITE_URL}/images/heroes/terms-hero.webp`,
  },
  cookies: {
    route: 'cookies',
    path: '/cookies',
    canonical: `${SITE_URL}/cookies`,
    title: 'Cookie Policy & Privacy | Sheesh Mahal Resort Patna',
    description:
      'Cookie policy and digital privacy notice explaining essential browser storage and preferences on the official Sheesh Mahal Resort Patna website.',
    breadcrumbName: 'Cookies Policy',
    robots: 'index, follow',
    heroImage: `${SITE_URL}/images/heroes/cookies-hero.webp`,
  },
};

export const VALID_PAGE_ROUTES = Object.keys(SEO_ROUTES) as PageRoute[];

export function buildRouteStructuredData(route: PageRoute): string {
  const seo = SEO_ROUTES[route];
  const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`,
    },
  ];

  if (route !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: seo.breadcrumbName,
      item: seo.canonical,
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Sheesh Mahal Resort',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo-header.png`,
      },
      sameAs: [
        'https://maps.google.com/?cid=10689324122540236485',
        'https://www.google.com/maps?ftid=0x39ed57923806b4a3:0x94581ba7ad065ec5',
        'https://rajresortpatna.com',
        'https://www.instagram.com/sheeshmahalresort/',
        'https://www.facebook.com/61591536904994/',
      ],
      parentOrganization: {
        '@type': 'Organization',
        name: 'Raj Resort Group Patna',
        url: 'https://rajresortpatna.com',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Sheesh Mahal Resort Patna',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${seo.canonical}#webpage`,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#venue` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: seo.heroImage,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': ['EventVenue', 'LocalBusiness'],
      '@id': `${SITE_URL}/#venue`,
      name: 'Sheesh Mahal Resort',
      alternateName: [
        'Sheesh Mahal Resorts',
        'Sheesh Mahal Wedding Resort Patna',
        'Sheesh Mahal Banquet Hall Ashiana Digha Road',
      ],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/logo-header.png`,
      image: [
        `${SITE_URL}/og-preview.jpg`,
        `${SITE_URL}/images/hero-reel-poster.webp`,
      ],
      description:
        "Wedding venue and banquet destination on Ashiana–Digha Road opposite St. Xavier's College Gate, Patna. Hosting weddings and receptions with an air-conditioned ballroom, open-air lawns, Vedic Mandap, in-house catering, and valet parking.",
      telephone: '+917360800001',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, Credit Card, Bank Transfer, UPI',
      address: {
        '@type': 'PostalAddress',
        streetAddress: "Opposite Gate of St. Xavier's College, near Bharat Petrol Pump, Mica Colony, Yadav Colony, Digha",
        addressLocality: 'Patna',
        addressRegion: 'Bihar',
        postalCode: '800011',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 25.64514,
        longitude: 85.10119,
      },
      hasMap: 'https://maps.google.com/?cid=10689324122540236485',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Central Air Conditioning', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Industrial Generator Power Backup', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Dedicated Valet Parking', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Segregated Pure Vegetarian Kitchen', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Hydraulic Revolving Varmala Stage', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Consecrated Vedic Mandap Pavilion', value: true },
      ],
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Patna' },
        { '@type': 'AdministrativeArea', name: 'Bihar' },
      ],
      sameAs: [
        'https://maps.google.com/?cid=10689324122540236485',
        'https://www.google.com/maps?ftid=0x39ed57923806b4a3:0x94581ba7ad065ec5',
        'https://rajresortpatna.com',
        'https://www.instagram.com/sheeshmahalresort/',
        'https://www.facebook.com/61591536904994/',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${seo.canonical}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  if (route === 'home' || route === 'faqs') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${seo.canonical}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where is Sheesh Mahal Resort located in Patna?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Sheesh Mahal Resort is located opposite the main gate of St. Xavier's College, near Bharat Petrol Pump, Mica Colony, Yadav Colony, Ashiana–Digha Road, Digha, Patna, Bihar 800011.",
          },
        },
        {
          '@type': 'Question',
          name: 'What is the guest capacity at Sheesh Mahal Resort, Patna?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sheesh Mahal Resort accommodates from intimate gatherings of 200 guests up to grand weddings of 2,000+ guests across the air-conditioned Grand Sheesh Ballroom, Shahi Utsav Lawn, Vedic Mandap Pavilion, and Poolside Courtyard.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you host weddings of all religions and communities?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We host Hindu Vedic Saat Phere, Muslim Nikah and Walima receptions, Sikh Anand Karaj, Christian ceremonies, and Jain weddings with dedicated pure-vegetarian and customized catering setups.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does in-house wedding catering work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We provide in-house wedding catering featuring Awadhi, Mughlai, and Bihari cuisine with completely separated pure-vegetarian kitchens and gourmet non-vegetarian preparation lines.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is 100% power backup and valet parking available?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Heavy-duty industrial generators provide uninterrupted power for centralized AC and lighting, and dedicated valet parking is available for 100+ vehicles.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I enquire about wedding dates and packages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can contact our 24-hour wedding desk via phone or WhatsApp at +91 73608 00001 or submit a date enquiry through the website.',
          },
        },
      ],
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
