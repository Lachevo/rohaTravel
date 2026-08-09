export type Language = 'en' | 'am';

export interface Translations {
  // Navbar
  nav: {
    home: string;
    about: string;
    services: string;
    destinations: string;
    testimonials: string;
    contact: string;
    planTrip: string;
  };
  // Hero
  hero: {
    badge: string;
    titleMain: string;
    titleSub: string;
    description: string;
    exploreBtn: string;
    contactBtn: string;
    destLabel: string;
    allDestinations: string;
    categoryLabel: string;
    allCategories: string;
    searchBtn: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };

  // Services Section
  services: {
    badge: string;
    title: string;
    description: string;
    tabs: {
      all: string;
      international: string;
      pilgrimage: string;
      ethiopia: string;
      medical: string;
      adventure: string;
    };
    viewPackage: string;
    inquireBtn: string;
    // International Tours
    intl: {
      heading: string;
      subheading: string;
      italy: {
        badge: string;
        title: string;
        description: string;
        f1: string; f2: string; f3: string;
        btn: string;
      };
      france: {
        badge: string;
        title: string;
        description: string;
        f1: string; f2: string; f3: string;
        btn: string;
      };
      germany: {
        badge: string;
        title: string;
        description: string;
        f1: string; f2: string; f3: string;
        btn: string;
      };
    };
    // Pilgrimage
    pilg: {
      badgeLabel: string;
      heading: string;
      description: string;
      site1Title: string; site1Desc: string;
      site2Title: string; site2Desc: string;
      btn: string;
      imgBadge: string;
      imgDesc: string;
    };
    // Ethiopian Heritage
    eth: {
      heading: string;
      subheading: string;
      lalibelaBadge: string;
      lalibelaTitle: string;
      lalibelaDesc: string;
      lalibelaBtn: string;
      simienBadge: string;
      simienTitle: string;
      simienDesc: string;
      simienBtn: string;
      axumTitle: string;
      axumDesc: string;
      axumBtn: string;
      gondarTitle: string;
      gondarDesc: string;
      gondarBtn: string;
      afarTitle: string;
      afarDesc: string;
      afarBtn: string;
    };
    // Medical Tourism
    med: {
      badgeLabel: string;
      heading: string;
      description: string;
      f1Title: string; f1Desc: string;
      f2Title: string; f2Desc: string;
      f3Title: string; f3Desc: string;
      f4Title: string; f4Desc: string;
      btn: string;
      partnerBadge: string;
      partnerDesc: string;
    };
    // Adventure
    adv: {
      badgeLabel: string;
      heading: string;
      description: string;
      imageBadge: string;
      imageTitle: string;
      card1Title: string;
      card1Desc: string;
      card2Title: string;
      card2Desc: string;
      btn: string;
    };
  };
  // Modal & Forms
  plannerModal: {
    badge: string;
    title: string;
    subtitle: string;
    destinationLabel: string;
    travelersLabel: string;
    travelStyleLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submitBtn: string;
    submitting: string;
  };
  // Confirmation
  confirmation: {
    title: string;
    subtitle: string;
    refLabel: string;
    refSub: string;
    summaryTitle: string;
    destination: string;
    travelers: string;
    style: string;
    name: string;
    phone: string;
    nextStepsTitle: string;
    step1Title: string;
    step1Desc: string;
    step1Time: string;
    step2Title: string;
    step2Desc: string;
    step2Time: string;
    step3Title: string;
    step3Desc: string;
    step3Time: string;
    whatsappBtn: string;
    closeBtn: string;
  };
  // Contact
  contact: {
    badge: string;
    title: string;
    description: string;
    hqTitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    formDesc: string;
    nameLabel: string;
    emailLabelForm: string;
    phoneLabelForm: string;
    serviceLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    sending: string;
    successTitle: string;
    successMsg: string;
  };
  // CTA Banner
  ctaBanner: {
    badge: string;
    title: string;
    description: string;
    planBtn: string;
    contactBtn: string;
  };
  // Destination Gallery
  gallery: {
    badge: string;
    title: string;
    description: string;
    filterAll: string;
    filterEurope: string;
    filterJerusalem: string;
    filterLalibela: string;
    filterAxum: string;
    filterAfar: string;
    filterIndia: string;
    filterAdventure: string;
    items: {
      i1Title: string; i1Loc: string; i1Desc: string;
      i2Title: string; i2Loc: string; i2Desc: string;
      i3Title: string; i3Loc: string; i3Desc: string;
      i4Title: string; i4Loc: string; i4Desc: string;
      i5Title: string; i5Loc: string; i5Desc: string;
      i6Title: string; i6Loc: string; i6Desc: string;
      i7Title: string; i7Loc: string; i7Desc: string;
      i8Title: string; i8Loc: string; i8Desc: string;
      i9Title: string; i9Loc: string; i9Desc: string;
    };
  };
  // Testimonials
  testimonials: {
    badge: string;
    title: string;
    description: string;
    reviews: Array<{
      id: number;
      name: string;
      role: string;
      trip: string;
      text: string;
      stars: number;
      date: string;
    }>;
  };
  // Why Choose Us — feature cards
  whyChooseUs: {
    badge: string;
    title: string;
    description: string;
    f1Title: string; f1Sub: string; f1Desc: string; f1Badge: string;
    f2Title: string; f2Sub: string; f2Desc: string; f2Badge: string;
    f3Title: string; f3Sub: string; f3Desc: string; f3Badge: string;
    f4Title: string; f4Sub: string; f4Desc: string; f4Badge: string;
    f5Title: string; f5Sub: string; f5Desc: string; f5Badge: string;
    f6Title: string; f6Sub: string; f6Desc: string; f6Badge: string;
    rohaStd: string;
  };
  // Footer
  footer: {
    desc: string;
    license: string;
    quickLinks: string;
    servicesTitle: string;
    specializations: string;
    contactDirect: string;
    spec1: string;
    spec2: string;
    spec3: string;
    spec4: string;
    spec5: string;
    contactInfo: string;
    rights: string;
    privacy: string;
    terms: string;
    cookies: string;
  };
  // Common / Package Page
  packagePage: {
    backToServices: string;
    overview: string;
    itinerary: string;
    included: string;
    excluded: string;
    selectPackage: string;
    mostPopular: string;
    perPerson: string;
    planThisTrip: string;
    freeConsultation: string;
    needHelp: string;
    day: string;
  };
}

export const dictionary: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      destinations: 'Destinations',
      testimonials: 'Testimonials',
      contact: 'Contact',
      planTrip: 'Plan My Trip',
    },
    hero: {
      badge: "Ethiopia's Premier International Travel Agency",
      titleMain: 'Explore Beyond Borders with',
      titleSub: 'Roha Travel',
      description:
        'From unforgettable European vacations and spiritual pilgrimages to Ethiopia\'s timeless heritage, medical tourism, and thrilling adventure experiences, Roha Travel creates journeys you\'ll remember for a lifetime.',
      exploreBtn: 'Explore Destinations',
      contactBtn: 'Contact Us',
      destLabel: 'Destination',
      allDestinations: 'All Destinations',
      categoryLabel: 'Travel Category',
      allCategories: 'All Travel Types',
      searchBtn: 'Search Journeys',
      trust1: 'Top Rated Agency',
      trust2: '100% Verified Partners',
      trust3: 'Custom Tailored Experiences',
    },
    whyChooseUs: {
      badge: 'Why Roha Travel',
      title: 'Your Trusted Companion For Seamless Travel',
      description: 'We handle every detail from visas and ticketing to luxury stays and local guides.',
      f1Title: 'Trusted Travel Experts', f1Sub: 'Decades of Combined Excellence', f1Desc: 'Our senior travel specialists hold extensive regional and international travel expertise, ensuring every detail of your journey is flawlessly planned.', f1Badge: 'Certified Team',
      f2Title: 'Personalized Itineraries', f2Sub: 'Tailored Exactly to Your Vision', f2Desc: 'No template trips. We craft bespoke daily schedules, accommodation selections, and local excursions based strictly on your individual style.', f2Badge: '100% Bespoke',
      f3Title: 'Competitive Pricing', f3Sub: 'Luxury Without Compromise', f3Desc: 'Direct relationships with international airlines, hotels, and local ground operators allow us to offer institutional rate advantages.', f3Badge: 'Best Value Guarantee',
      f4Title: 'Seamless Visa Assistance', f4Sub: 'Hassle-Free Documentation', f4Desc: 'Comprehensive guidance for Schengen, Israel, India medical, and international visa applications with maximum approval success rates.', f4Badge: 'Fast Track',
      f5Title: '24/7 Customer Support', f5Sub: 'Always by Your Side', f5Desc: 'From pre-departure briefings to dedicated on-trip concierge assistance, our support desk operates around the clock in multiple languages.', f5Badge: '24/7 Concierge',
      f6Title: 'Reliable Travel Partners', f6Sub: 'Global Vetted Network', f6Desc: 'We collaborate exclusively with certified international tour operators, insured transport providers, and top-tier hospitality groups.', f6Badge: 'Verified Partners',
      rohaStd: 'Roha Standard',
    },
    ctaBanner: {
      badge: 'Begin Your Journey',
      title: 'Ready for Your Next Journey?',
      description: 'Contact our travel advisors today to craft your bespoke international vacation, spiritual pilgrimage, medical itinerary, or Ethiopian highland expedition.',
      planBtn: 'Plan Custom Itinerary',
      contactBtn: 'Contact Us Now',
    },
    gallery: {
      badge: 'Visual Portfolio',
      title: 'Curated Destination Gallery',
      description: 'Glimpse into the extraordinary landscapes, cultural sanctuaries, and high-altitude adventures waiting for you.',
      filterAll: 'All Locations',
      filterEurope: 'Europe',
      filterJerusalem: 'Jerusalem',
      filterLalibela: 'Lalibela',
      filterAxum: 'Axum',
      filterAfar: 'Afar',
      filterIndia: 'India',
      filterAdventure: 'Adventure',
      items: {
        i1Title: 'Positano Coastal Beauty', i1Loc: 'Amalfi Coast, Italy', i1Desc: 'Cliffside colorful villas cascading down to Mediterranean turquoise waters.',
        i2Title: 'Lalibela Rock Sanctuary', i2Loc: 'Lalibela, Ethiopia', i2Desc: 'The iconic cross-shaped Church of St. George carved into volcanic rock.',
        i3Title: 'Jerusalem Golden Roofs', i3Loc: 'Old City, Jerusalem', i3Desc: 'Ancient sacred skyline of Holy Sepulchre and Mount of Olives.',
        i4Title: 'Simien Highland Escarpments', i4Loc: 'Simien Mountains, Ethiopia', i4Desc: 'Majestic African highland peaks and endangered gelada wildlife.',
        i5Title: 'World-Class India Healthcare', i5Loc: 'Agra / Delhi, India', i5Desc: 'JCI-accredited super specialty medical complexes surrounded by greenery.',
        i6Title: 'Paragliding Mountain Flight', i6Loc: 'Rift Valley Escarpment', i6Desc: 'Tandem aerial flights soaring over dramatic green valleys.',
        i7Title: 'Eiffel Tower Romance', i7Loc: 'Paris, France', i7Desc: 'Blue hour over Seine river with shimmering Paris skyline.',
        i8Title: 'Axum Stelae Obelisks', i8Loc: 'Axum Ancient Kingdom', i8Desc: 'Towering ancient stone monuments of the Axumite Empire.',
        i9Title: 'Danakil Salt Depression', i9Loc: 'Afar Region, Ethiopia', i9Desc: 'Vivid yellow sulfur springs and alien geothermal landscapes.',
      },
    },
    testimonials: {
      badge: 'Verified Traveler Stories',
      title: 'Stories From Our Valued Journeys',
      description: 'Read authentic experiences shared by travelers who trusted Roha Travel with their international holidays, pilgrimages, and medical trips.',
      reviews: [
        {
          id: 1,
          name: 'Dr. Samuel Tadesse',
          role: 'Cardiac Surgery Patient Traveler',
          trip: 'Medical Tourism to India',
          text: 'Roha Travel took complete care of my father’s complex valve replacement journey to Apollo Delhi. From visa approvals within 48 hours to airport pick-ups and hospital liaison, they turned a stressful situation into a smooth healing experience.',
          stars: 5,
          date: 'June 2026'
        },
        {
          id: 2,
          name: 'Bethlehem Alemu',
          role: 'Family Vacationer',
          trip: 'European Tour (Italy & France)',
          text: 'Our 10-day vacation to Rome, Florence, and Paris was meticulously organized! The hotels were exquisite, transfers were seamless, and we never had to worry about a single detail. Roha Travel is truly top class.',
          stars: 5,
          date: 'May 2026'
        },
        {
          id: 3,
          name: 'Deacon Yared Bekele',
          role: 'Pilgrimage Group Leader',
          trip: 'Jerusalem Holy Land Pilgrimage',
          text: 'Leading our parish group of 24 pilgrims to Jerusalem with Roha Travel was a divine blessing. The spiritual guides were knowledgeable, the hotels near the Old City were ideal, and the visa process was effortless.',
          stars: 5,
          date: 'April 2026'
        },
        {
          id: 4,
          name: 'Eleni Kassa',
          role: 'Eco Adventure Enthusiast',
          trip: 'Simien Mountains & Lalibela Expedition',
          text: 'As an Ethiopian diaspora returning after 12 years, showing my children Lalibela and Simien Mountains through Roha Travel was unforgettable. Their local expertise and luxury vehicles made all the difference.',
          stars: 5,
          date: 'March 2026'
        }
      ]
    },
    services: {
      badge: 'Bespoke Travel Solutions',
      title: 'Tailored Experiences Designed For Discerning Travelers',
      description:
        'From international European getaways and ancient spiritual pilgrimages to world-class medical travel and high-adrenaline adventure, Roha Travel delivers end-to-end excellence.',
      tabs: {
        all: 'All Offerings',
        international: 'International Tours',
        pilgrimage: 'Pilgrimage Tours',
        ethiopia: 'Ethiopian Heritage',
        medical: 'Medical Tourism',
        adventure: 'Adventure Travel',
      },
      viewPackage: 'View Package',
      inquireBtn: 'Inquire Package',
      intl: {
        heading: 'International Tours',
        subheading: 'Curated European getaways with full luxury concierge support',
        italy: {
          badge: 'Featured Destination',
          title: 'Italy & The Amalfi Riviera',
          description: "Experience Rome's ancient majesty, Florence's Renaissance art, and romantic coastal retreats along Positano and Capri.",
          f1: 'Guided Vatican & Colosseum access',
          f2: 'Private wine tasting in Tuscany',
          f3: '5-Star Boutique accommodation',
          btn: 'View Italy Package',
        },
        france: {
          badge: 'Classical Luxury',
          title: 'Paris & French Riviera',
          description: 'Walk the Champs-Élysées, admire Versailles palace, and soak in the sun at Nice and Cannes with VIP handling.',
          f1: 'Seine River luxury dinner cruise',
          f2: 'Express Schengen Visa assistance',
          f3: 'Personal shopping guide',
          btn: 'View France Package',
        },
        germany: {
          badge: 'Historic Castles',
          title: 'Germany & Bavarian Alps',
          description: 'Discover Munich, Neuschwanstein Castle, Berlin history, and scenic Alpine roads with tailored itineraries.',
          f1: 'Neuschwanstein fairytale tour',
          f2: 'Luxury train & chauffeur transfers',
          f3: 'Full multi-city itinerary',
          btn: 'View Germany Package',
        },
      },
      pilg: {
        badgeLabel: 'Sacred Spiritual Journeys',
        heading: 'Regional Pilgrimage Tours: Holy Land Jerusalem',
        description: 'Embark on a profound spiritual pilgrimage to the Holy Land of Jerusalem. Roha Travel coordinates every detail—from religious scholar guides and spiritual ceremonies to comfortable hotels and visa processing—allowing you to focus entirely on your faith and reflection.',
        site1Title: 'Old City & Golgotha',
        site1Desc: 'Church of Holy Sepulchre, Via Dolorosa & Mount of Olives',
        site2Title: 'Bethlehem & Jordan River',
        site2Desc: 'Church of Nativity & Holy Baptism site experiences',
        btn: 'View Jerusalem Package',
        imgBadge: 'Group & Private Pilgrimages',
        imgDesc: 'Full spiritual support with experienced Amharic & English guides.',
      },
      eth: {
        heading: 'Ethiopian Heritage & Eco Tourism',
        subheading: "Immerse yourself in Ethiopia's 3,000-year history and untamed landscapes",
        lalibelaBadge: 'UNESCO World Heritage',
        lalibelaTitle: 'Lalibela Rock-Hewn Churches',
        lalibelaDesc: 'Explore the 11 monolithic medieval churches carved out of solid volcanic rock—the 8th wonder of the ancient world.',
        lalibelaBtn: 'View Lalibela Package',
        simienBadge: 'Highland Wildlife Trek',
        simienTitle: 'Simien Mountains Park',
        simienDesc: 'Trek alongside rare Gelada baboons, Ethiopian wolves, and dramatic 1,500m mountain escarpments.',
        simienBtn: 'View Simien Package',
        axumTitle: 'Axum Stelae Kingdom',
        axumDesc: 'Discover ancient obelisks, royal tombs, and the legendary resting sanctuary of the Ark of the Covenant.',
        axumBtn: 'Explore Lalibela',
        gondarTitle: 'Gondar Royal Enclosure',
        gondarDesc: 'Walk through Fasil Ghebbi, the Camelot of Africa, featuring 17th-century castles and imperial palaces.',
        gondarBtn: 'Explore Gondar',
        afarTitle: 'Afar & Danakil Depression',
        afarDesc: "Experience Earth's lowest volcanic salt desert, Erta Ale active lava lake, and neon hydrothermal springs.",
        afarBtn: 'Explore Afar',
      },
      med: {
        badgeLabel: 'Global Healthcare Travel',
        heading: 'Medical Tourism in India',
        description: 'Roha Travel provides compassionate, seamless medical travel coordination to premier JCI-accredited super-specialty hospitals in India (New Delhi, Mumbai, Bangalore). We handle everything so patients and families can focus entirely on recovery.',
        f1Title: 'Hospital Coordination',
        f1Desc: 'Direct doctor consultations and appointment priority with top surgeons.',
        f2Title: 'Medical Visa Assistance',
        f2Desc: 'Fast-track medical visa invitation letters and processing.',
        f3Title: 'Travel & Accommodation',
        f3Desc: 'Flights, airport ambulance pick-ups, and patient-friendly hotels.',
        f4Title: 'End-to-End Concierge',
        f4Desc: 'Dedicated Amharic translator and 24/7 personal coordinator on site.',
        btn: 'View Medical Tourism Package',
        partnerBadge: 'Trusted Medical Partner Network',
        partnerDesc: 'Partnered with Apollo Hospitals, Fortis Healthcare, Max Healthcare & Manipal.',
      },
      adv: {
        badgeLabel: 'Extreme & Aerial Sports',
        heading: 'Adventure Tourism: Paramotoring & Paragliding',
        description: "Soar high above breathtaking Ethiopian rift valleys and mountain ranges with certified international flight instructors. Experience the adrenaline of tandem paramotoring and thermal paragliding with top-grade safety equipment.",
        imageBadge: 'High-Aerial Thrill',
        imageTitle: 'Sky High Freedom',
        card1Title: 'Tandem Paragliding',
        card1Desc: 'Silent glide over lush mountain peaks with seasoned pilots.',
        card2Title: 'Paramotoring Flights',
        card2Desc: 'Powered flight exploration over lakes and scenic valleys.',
        btn: 'View Adventure Package',
      },
    },
    plannerModal: {
      badge: 'Interactive Builder',
      title: 'Plan Your Roha Travel Journey',
      subtitle: 'Select your travel preferences and our advisor will construct a tailored package.',
      destinationLabel: 'Target Destination',
      travelersLabel: 'Travelers',
      travelStyleLabel: 'Travel Style',
      fullNameLabel: 'Your Full Name',
      fullNamePlaceholder: 'Enter your name',
      phoneLabel: 'Phone Number (Required for Callback)',
      phonePlaceholder: '+251 911 000 000',
      submitBtn: 'Request Custom Proposal',
      submitting: 'Submitting your request…',
    },
    confirmation: {
      title: 'Request Confirmed!',
      subtitle: 'Your custom travel proposal has been submitted to a senior Roha Travel advisor.',
      refLabel: 'Booking Reference',
      refSub: 'Keep this reference for your callback',
      summaryTitle: 'Your Request Summary',
      destination: 'Destination',
      travelers: 'Travelers',
      style: 'Travel Style',
      name: 'Contact Name',
      phone: 'Callback Number',
      nextStepsTitle: 'What Happens Next',
      step1Title: 'Advisor Review',
      step1Desc: 'A senior advisor reviews your request within 2 hours',
      step1Time: 'Within 2 hours',
      step2Title: 'Callback',
      step2Desc: 'We call you at the provided number to discuss your itinerary',
      step2Time: 'Same day',
      step3Title: 'Custom Proposal',
      step3Desc: 'A detailed, priced proposal is prepared and sent to you',
      step3Time: 'Within 24 hours',
      whatsappBtn: 'WhatsApp Us',
      closeBtn: 'Close',
    },
    contact: {
      badge: 'Connect With Us',
      title: 'Start Planning Your Extraordinary Journey',
      description:
        'Our expert advisors are ready to tailor your travel experience down to the finest detail. Reach out to us via form, phone, or visit our office.',
      hqTitle: 'Roha Travel Headquarters',
      addressLabel: 'Office Address',
      phoneLabel: 'Telephone & WhatsApp',
      emailLabel: 'Email Address',
      hoursLabel: 'Business Hours',
      hoursValue: 'Mon - Sat: 8:30 AM - 6:00 PM (EAT) | 24/7 Emergency Medical Support',
      formTitle: 'Send Us a Message',
      formDesc: 'Fill out the details below and an itinerary specialist will contact you within 4 hours.',
      nameLabel: 'Full Name *',
      emailLabelForm: 'Email Address *',
      phoneLabelForm: 'Phone Number *',
      serviceLabel: 'Travel Service Interest',
      messageLabel: 'Your Message / Travel Request',
      messagePlaceholder: 'Tell us about your planned travel dates, preferences, number of travelers, or specific requests...',
      submitBtn: 'Send Travel Inquiry',
      sending: 'Sending your inquiry…',
      successTitle: 'Inquiry Received Successfully!',
      successMsg: 'Our senior travel advisor will contact you within 4 hours with your customized proposal.',
    },
    footer: {
      desc: 'Roha Travel is Ethiopia\'s premier bespoke travel agency specializing in international holidays, holy land pilgrimages, Ethiopian cultural heritage tours, India medical tourism, and adventure sports.',
      license: 'Licensed Ethiopian Civil Aviation & Tourism Partner',
      quickLinks: 'Quick Navigation',
      servicesTitle: 'Our Travel Services',
      specializations: 'Our Specializations',
      contactDirect: 'Contact Direct',
      spec1: 'European Luxury Getaways',
      spec2: 'Jerusalem Holy Land Tours',
      spec3: 'Lalibela & Simien Treks',
      spec4: 'India Medical Travel Desk',
      spec5: 'Paramotoring & Paragliding',
      contactInfo: 'Contact Information',
      rights: 'All rights reserved. Designed with luxury precision.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookie Policy',
    },
    packagePage: {
      backToServices: 'Back to Services',
      overview: 'Overview',
      itinerary: 'Day-by-Day Itinerary',
      included: 'Included',
      excluded: 'Not Included',
      selectPackage: 'Select Your Package',
      mostPopular: 'Most Popular',
      perPerson: '/person',
      planThisTrip: 'Plan This Trip',
      freeConsultation: 'Free consultation · No commitment required',
      needHelp: 'Need Help?',
      day: 'Day',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኛ',
      services: 'አገልግሎቶች',
      destinations: 'መድረሻዎች',
      testimonials: 'ምስክርነቶች',
      contact: 'ግንኙነት',
      planTrip: 'ጉዞዬን አቅድ',
    },
    hero: {
      badge: 'የኢትዮጵያ ቀዳሚ ዓለም አቀፍ የጉዞ ኤጀንሲ',
      titleMain: 'ከሮሃ ትራቭል ጋር ድንበር ተሻግረው',
      titleSub: 'ይመርምሩ',
      description:
        'ከተረሱ የአውሮፓ የእረፍት ጊዜያት እና ቅዱስ የመንፈሳዊ ንግደት ጉዞዎች እስከ ኢትዮጵያ ታሪካዊ ቅርሶች፣ የሕክምና ቱሪዝም እና አስደሳች የጀብዱ እንቅስቃሴዎች፣ ሮሃ ትራቭል ለዘላለም የሚያስታውሱትን ጉዞ ያዘጋጅልዎታል።',
      exploreBtn: 'መድረሻዎችን ይመልከቱ',
      contactBtn: 'አሁኑኑ ያግኙን',
      destLabel: 'የጉዞ መድረሻ',
      allDestinations: 'ሁሉም መድረሻዎች',
      categoryLabel: 'የጉዞ ዓይነት',
      allCategories: 'ሁሉም የጉዞ ዓይነቶች',
      searchBtn: 'ጉዞዎችን ፈልግ',
      trust1: 'ከፍተኛ ደረጃ የተሰጠው ኤጀንሲ',
      trust2: '100% የታመኑ አጋሮች',
      trust3: 'ልዩ የተዘጋጁ የጉዞ አማራጮች',
    },
    whyChooseUs: {
      badge: 'ለምን ሮሃ ትራቭል?',
      title: 'ለተሟላና አስተማማኝ ጉዞዎ የታመነ አጋር',
      description: 'ከቪዛ እና ከአየር መንገድ ቲኬት ጀምሮ እስከ የቅንጦት ሆቴሎችና አስጎብኚዎች ድረስ ሁሉንም በዝርዝር እናመቻቻለን።',
      f1Title: 'የታመኑ የጉዞ ባለሙያዎች', f1Sub: 'አስርተ ዓመታት ተደማምሮ', f1Desc: 'ሲኒየር የጉዞ ባለሙያዎቻችን ሰፊ ክልላዊ እና ዓለም አቀፋዊ የጉዞ ልምድ አላቸው፤ የጉዞዎ ሁሉም ዝርዝር በጥንቃቄ ይታቀዳል።', f1Badge: 'የምስክር ወረቀት ያለው ቡድን',
      f2Title: 'ልዩ የጉዞ ፕሮግራሞች', f2Sub: 'ለእርስዎ ፍላጎት ብቻ', f2Desc: 'ቅጥ ያለው ጉዞ አይደለም። ለዕለት ዕቅድ፣ ለሆቴል ምርጫ እና ለአካባቢ ጉዞ ሙሉ ልዩ ፕሮግራም እናዘጋጃለን።', f2Badge: '100% ልዩ',
      f3Title: 'ተወዳዳሪ ዋጋ', f3Sub: 'ቅንጦት ሳይቀንስ', f3Desc: 'ከዓለም አቀፍ አየር መንገዶች፣ ሆቴሎችና የአካባቢ ኦፕሬተሮች ጋር ቀጥተኛ ግንኙነት ስላለን ምርጥ ዋጋ እናቀርባለን።', f3Badge: 'ምርጥ ዋጋ ዋስትና',
      f4Title: 'ቀላል የቪዛ ድጋፍ', f4Sub: 'ምንም ውጥረት የሌለው', f4Desc: 'ለሼንገን፣ ለእስራኤል፣ ለህንድ ህክምና እና ለዓለም አቀፍ ቪዛ ሙሉ ድጋፍ — ከፍተኛ ሥኬት።', f4Badge: 'ፈጣን ቪዛ',
      f5Title: '24/7 የደንበኛ ድጋፍ', f5Sub: 'ሁልጊዜ ጎናችሁ', f5Desc: 'ከጉዞ በፊት ዝግጅት እስከ ጉዞ ላይ ኮንሺዬርዝ ድጋፍ፣ ሰዓቱ ሳይወሰን ብዙ ቋንቋ ድጋፍ እናቀርባለን።', f5Badge: '24/7 ኮንሺዬርዝ',
      f6Title: 'አስተማማኝ የጉዞ አጋሮች', f6Sub: 'ዓለም አቀፍ ሰፊ አውታር', f6Desc: 'ከተረጋገጡ ዓለም አቀፍ ኦፕሬተሮች፣ ከተደበቁ ትራንስፖርት አቅራቢዎችና ከፍተኛ ደረጃ ሆቴሎች ጋር ብቻ እንሰራለን።', f6Badge: 'የተረጋገጡ አጋሮች',
      rohaStd: 'የሮሃ ደረጃ',
    },
    ctaBanner: {
      badge: 'ጉዞዎን ይጀምሩ',
      title: 'ለቀጣዩ ጉዞዎ ዝግጁ ናቸው?',
      description: 'ዛሬ ከጉዞ አማካሪዎቻችን ጋር ተናጋሩ — ዓለም አቀፍ፣ ቅዱስ ስፍራ፣ ህክምና ወይም የኢትዮጵያ ጀብዱ ጉዞ ያቅዱ።',
      planBtn: 'ልዩ ጉዞ አቅድ',
      contactBtn: 'አሁኑኑ ያግኙን',
    },
    gallery: {
      badge: 'የፎቶ ፖርትፎሊዮ',
      title: 'የተዋቀሩ የመድረሻ ፎቶዎች',
      description: 'ልዩ ተፈጥሮዎችን፣ ባህላዊ ቦታዎችን እና ጀብዱ ጉዞዎችን ቅድሚያ ይዩ።',
      filterAll: 'ሁሉም',
      filterEurope: 'አውሮፓ',
      filterJerusalem: 'ኢየሩሳሌም',
      filterLalibela: 'ላሊበላ',
      filterAxum: 'አክሱም',
      filterAfar: 'አፋር',
      filterIndia: 'ህንድ',
      filterAdventure: 'ጀብዱ',
      items: {
        i1Title: 'የፖሲታኖ የባህር ዳርቻ ውበት', i1Loc: 'አማልፊ ኮስት፣ ጣሊያን', i1Desc: 'በሜዲትራኒያን የባህር ዳርቻ ላይ የተገነቡ ውብ ህንፃዎችና መዝናኛዎች።',
        i2Title: 'የላሊበላ ውቅር አብያተ ክርስቲያናት', i2Loc: 'ላሊበላ፣ ኢትዮጵያ', i2Desc: 'ከአንድ ድንጋይ የተቀረጸው ድንቅ የቅዱስ ጊዮርጊስ ቤተ ክርስቲያን።',
        i3Title: 'የኢየሩሳሌም ወርቃማ ማማዎች', i3Loc: 'ብሉይ ከተማ፣ ኢየሩሳሌም', i3Desc: 'የቅዱስ መቃብር እና የደብረ ዘይት ተራራ ታሪካዊ ቅዱስ ስፍራዎች።',
        i4Title: 'የስሜን ተራሮች አስደናቂ እይታ', i4Loc: 'ስሜን ተራሮች፣ ኢትዮጵያ', i4Desc: 'የአፍሪካ ጣሪያ የሆኑት ተራሮች እና የጭላዳ ባቡን የዱር እንስሳት።',
        i5Title: 'የህንድ ዘመናዊ የሕክምና ማዕከላት', i5Loc: 'ኒው ዴሊ፣ ህንድ', i5Desc: 'በአለም አቀፍ ደረጃ የተረጋገጡ ዘመናዊ ሆስፒታሎች እና ልዩ ህክምና።',
        i6Title: 'የአየር ላይ ፓራግላይዲንግ በረራ', i6Loc: 'ስምጥ ሸለቆ፣ ኢትዮጵያ', i6Desc: 'በስምጥ ሸለቆ አረንጓዴ ተፈጥሮ ላይ የሚደረግ አስደሳች የበረራ ጀብዱ።',
        i7Title: 'የኤፌል ታወር የፓሪስ ውበት', i7Loc: 'ፓሪስ፣ ፈረንሳይ', i7Desc: 'በሴን ወንዝ ዳርቻ የሚገኘው ታዋቂው የፓሪስ የኤፌል ታወር እይታ።',
        i8Title: 'የአክሱም ሐውልቶች', i8Loc: 'አክሱም፣ ኢትዮጵያ', i8Desc: 'የጥንታዊው የአክሱም ሥልጣኔ ድንቅ የድንጋይ ሐውልቶች።',
        i9Title: 'የዳናኪል ጨው በረሃ', i9Loc: 'አፋር ክልል፣ ኢትዮጵያ', i9Desc: 'የዳልኦል ድንቅ ቢጫ የሰልፈር ፍልውሃዎች እና የተፈጥሮ ድንቅ እይታዎች።',
      },
    },
    testimonials: {
      badge: 'የተረጋገጡ የተጓዦች ታሪኮች',
      title: 'ከተጓዦቻችን የሰማናቸው ታሪኮች',
      description: 'ሮሃ ትራቭልን ላመኑ ተጓዦች ትክክለኛ ልምዶቻቸውን ያንብቡ።',
      reviews: [
        {
          id: 1,
          name: 'ዶክተር ሳሙኤል ታደሰ',
          role: 'የልብ ቀዶ ጥገና ታካሚ ተጓዥ',
          trip: 'የህንድ ህክምና ቱሪዝም',
          text: 'ሮሃ ትራቭል የአባቴን የልብ ቫልቭ ቅያሬ ጉዞ ወደ አፖሎ ዴሊ ሙሉ በሙሉ ተንከባክቧል። በ48 ሰዓታት ውስጥ ከቪዛ ጀምሮ እስከ አየር መንገድ መቀበል እና ሆስፒታል ግንኙነት ድረስ ውጥረቱን ወደ ለስላሳ ፈውስ ቀይረውታል።',
          stars: 5,
          date: 'ሰኔ 2026'
        },
        {
          id: 2,
          name: 'ቤተልሔም አለሙ',
          role: 'የቤተሰብ እረፍት ተጓዥ',
          trip: 'የአውሮፓ ጉዞ (ጣሊያን እና ፈረንሳይ)',
          text: 'ወደ ሮም፣ ፍሎረንስ እና ፓሪስ ያደረግነው የ10 ቀን እረፍት በጥራት የተደራጀ ነበር! ሆቴሎቹ ድንቅ ነበሩ፣ ትራንስፖርቱ የተስተካከለ ነበር፣ በአንድም ዝርዝር አልተጨነቅንም። ሮሃ ትራቭል በእውነት ከፍተኛ ደረጃ ነው።',
          stars: 5,
          date: 'ግንቦት 2026'
        },
        {
          id: 3,
          name: 'ዲያቆን ያሬድ በቀለ',
          role: 'የንግደት ቡድን መሪ',
          trip: 'የኢየሩሳሌም ቅዱስ ስፍራ ንግደት',
          text: 'የ24 ምእመናን ቡድናችንን ወደ ኢየሩሳሌም ከሮሃ ትራቭል ጋር መምራት ታላቅ በረከት ነበር። መንፈሳዊ አስጎብኚዎቹ እውቀት ያላቸው ነበሩ፣ ሆቴሎቹ ለብሉይ ከተማ ቅርብ ነበሩ፣ የቪዛ ሂደቱም በጣም ቀላል ነበር።',
          stars: 5,
          date: 'ሚያዝያ 2026'
        },
        {
          id: 4,
          name: 'እሌኒ ካሳ',
          role: 'የተፈጥሮ ጀብዱ ወዳጅ',
          trip: 'የስሜን ተራሮች እና ላሊበላ ጉዞ',
          text: 'ከ12 ዓመታት በኋላ የተመለስኩ ዳያስፖራ እንደመሆኔ መጠን፣ ለልጆቼ ላሊበላንና የስሜን ተራሮችን በሮሃ ትራቭል ማሳየት የማይረሳ ነበር። የአካባቢ እውቀታቸውና ዘመናዊ መኪኖቻቸው ልዩ ልዩነት ፈጥረዋል።',
          stars: 5,
          date: 'መጋቢት 2026'
        }
      ]
    },
    services: {
      badge: 'ልዩ የጉዞ አማራጮች',
      title: 'ለተመረጡ ተጓዦች በልዩ ሁኔታ የተዘጋጁ አገልግሎቶች',
      description:
        'ከዓለም አቀፍ የአውሮፓ ጉዞዎች እና ታሪካዊ የኢየሩሳሌም ንግደት እስከ የህንድ ህክምና ቱሪዝም እና የአየር ላይ ስፖርቶች፣ ሮሃ ትራቭል ሙሉ አገልግሎት ይሰጣል።',
      tabs: {
        all: 'ሁሉም አገልግሎቶች',
        international: 'ዓለም አቀፍ ጉዞዎች',
        pilgrimage: 'የንግደት ጉዞዎች',
        ethiopia: 'የኢትዮጵያ ቅርሶች',
        medical: 'የሕክምና ቱሪዝም',
        adventure: 'የአየር ላይ ስፖርትና ጀብዱ',
      },
      viewPackage: 'ፓኬጁን ይመልከቱ',
      inquireBtn: 'ስለ ፓኬጁ ይጠይቁ',
      intl: {
        heading: 'ዓለም አቀፍ ጉዞዎች',
        subheading: 'ሙሉ ቅንጦት ኮንሲዬርዝ ድጋፍ ያለው የተዋቀረ የአውሮፓ ጉዞ',
        italy: {
          badge: 'ዋና መድረሻ',
          title: 'ጣሊያን እና አማልፊ ሪቪዬራ',
          description: 'የሮምን ጥንታዊ ግርማ፣ የፍሎሬንስ ህዳሴ ጥበብ፣ እና በፖዚታኖ እና ካፕሪ የሚደረጉ ፍቅራዊ ጉዞዎችን ይለምዱ።',
          f1: 'ቫቲካን እና ኮሎሲዬም ጭምር ጉብኝት',
          f2: 'በቱስካኒ የወይን ቅምሻ',
          f3: '5-ኮከብ ቡቲክ 숙소',
          btn: 'የጣሊያን ፓኬጅ ይመልከቱ',
        },
        france: {
          badge: 'ክላሲካል ቅንጦት',
          title: 'ፓሪስ እና ፈረንሳይ ሪቪዬራ',
          description: 'ቻምፕ ኤሊዜን ይጓዙ፣ ቬርሳይን ቤተ መንግሥት ያሳዩ፣ ናይስ እና ካን ፀሐይ ይቅሙ።',
          f1: 'ሴን ወንዝ ቅንጦት እራት ክሩዝ',
          f2: 'ሼንጀን ቪዛ ፈጣን ድጋፍ',
          f3: 'የግል ግዢ መምሪያ',
          btn: 'የፈረንሳይ ፓኬጅ ይመልከቱ',
        },
        germany: {
          badge: 'ታሪካዊ ቤተ መንግሥቶች',
          title: 'ጀርመን እና ባቫሪያ ተራሮች',
          description: 'ሙኒክ፣ ኖይሽቫንስቴይን ቤተ መንግሥት፣ የበርሊን ታሪክ እና ውብ አልፓይን መንገዶችን ያስሱ።',
          f1: 'ኖይሽቫንስቴይን ጉብኝት',
          f2: 'ቅንጦት ባቡር እና ሾፌር ሽግግር',
          f3: 'ሙሉ ብዙ-ከተማ ፕሮግራም',
          btn: 'የጀርመን ፓኬጅ ይመልከቱ',
        },
      },
      pilg: {
        badgeLabel: 'ቅዱስ የመንፈሳዊ ጉዞዎች',
        heading: 'ክልላዊ ንግደት ጉዞዎች: ቅዱስ ምድር ኢየሩሳሌም',
        description: 'ወደ ቅዱስ ምድር ኢየሩሳሌም ጥልቅ የሆነ የመንፈሳዊ ንግደት ጉዞ ይጀምሩ። ሮሃ ትራቭል ሁሉንም ዝርዝሮች ያስተናግዳል—ከሃይማኖታዊ ሊቃውንት መምሪያዎች እና ቅዱስ ሥርዓቶች እስከ ምቹ ሆቴሎችና ቪዛ ሂደት—ሙሉ ትኩረትዎን በእምነት እና ስሜትዎ ላይ እንዲያደርጉ።',
        site1Title: 'ብሉይ ከተማ እና ጎልጎታ',
        site1Desc: 'ቅዱስ መቃብር ቤተ ክርስቲያን፣ ቪያ ዶሎሮሳ እና የወይራ ተራራ',
        site2Title: 'ቤተ ልሔም እና ዮርዳኖስ ወንዝ',
        site2Desc: 'የልደት ቤተ ክርስቲያን እና ቅዱስ ጥምቀት ቦታ ልምዶች',
        btn: 'የኢየሩሳሌም ፓኬጅ ይመልከቱ',
        imgBadge: 'ቡድን እና ግል ንግደቶች',
        imgDesc: 'ሙሉ የመንፈሳዊ ድጋፍ ካለው ልምድ ያላቸው አማርኛ እና እንግሊዝኛ መምሪያዎች ጋር።',
      },
      eth: {
        heading: 'የኢትዮጵያ ቅርሶች እና ኢኮ ቱሪዝም',
        subheading: 'ለ3,000 ዓመታት ታሪካዊ ቅርሶች እና ሰፊ ተፈጥሮ ወሰን ውስጥ ይዝፈቁ',
        lalibelaBadge: 'የዩኔስኮ ቅርስ',
        lalibelaTitle: 'ላሊበላ ዓለቱ የተፈለፈሉ አብያተ ክርስቲያናት',
        lalibelaDesc: 'ከጠጠር ቋጥኝ ዓለት ተፈልፍለው የተሠሩ 11 ጥንታዊ አብያተ ክርስቲያናትን ያስሱ— የጥንቱ ዓለም 8ኛ ድንቅ ቦታ።',
        lalibelaBtn: 'የላሊበላ ፓኬጅ ይመልከቱ',
        simienBadge: 'ከፍተኛ ቦታ የዱር እንስሳ ጉዞ',
        simienTitle: 'ሲሜን ተራሮች ፓርክ',
        simienDesc: 'ከብርቅዬ ጀላዳ ዝንጀሮዎች፣ የኢትዮጵያ ተኩላዎች እና 1,500 ሜ. ዊ/ቁ ቁርጥ ጋር ጎን ለጎን ይሂዱ።',
        simienBtn: 'የሲሜን ፓኬጅ ይመልከቱ',
        axumTitle: 'አክሱም ሐውልት መንግሥት',
        axumDesc: 'ጥንታዊ ሐውልቶችን፣ የንጉሣዊ መቃብሮችን እና የቃሉ ታቦት መቀመጫ ቅዱስ ቦታን ያግኙ።',
        axumBtn: 'ላሊበላን ይዳስሱ',
        gondarTitle: 'ጎንደር ንጉሣዊ ምሽግ',
        gondarDesc: 'ፋሲል ግቢን፣ 17ኛው ክፍለ ዘመን ቤተ መንግሥቶቹን እና ሌሎችን ያስሱ።',
        gondarBtn: 'ጎንደርን ይዳስሱ',
        afarTitle: 'አፋር እና ዳናኪል ረጋ',
        afarDesc: 'የምድር ዝቅተኛ የጨው ሜዳ፣ ኤርታ አሌ ንቁ ላቫ ሐይቅ እና ዝቅ ያሉ ሙቅ ምንጮችን ያሳምሩ።',
        afarBtn: 'አፋርን ይዳስሱ',
      },
      med: {
        badgeLabel: 'ዓለም አቀፍ የጤና ቱሪዝም',
        heading: 'በህንድ የሕክምና ቱሪዝም',
        description: 'ሮሃ ትራቭል ወደ ህንድ ዓለም ደረጃ ሆስፒታሎች (አዲስ ዴሊ፣ ሙምባይ፣ ባንጋሎር) ሙሉ እና ቀልብ ያዥ የሕክምና ጉዞ ማስተባበርን ይሰጣል። ሕሙማን እና ቤተሰቦቻቸው ሙሉ ትኩረታቸውን ማዳን ላይ እንዲያደርጉ ሁሉንም ዝርዝር እናስተናግዳለን።',
        f1Title: 'ሆስፒታል ማስተባበር',
        f1Desc: 'ቀጥተኛ የዶክተር ምክክር እና ቅድሚያ ቀጠሮ ከምርጥ የቀዶ ሕክምና ሐኪሞች ጋር።',
        f2Title: 'የሕክምና ቪዛ ድጋፍ',
        f2Desc: 'ፈጣን የሕክምና ቪዛ ግብዣ ደብዳቤዎች እና ሂደት።',
        f3Title: 'ጉዞ እና숙소',
        f3Desc: 'አውሮፕላን ትኬቶች፣ የአውሮፕላን ማረፊያ አምቡላንስ እና ለሕሙማን ምቹ ሆቴሎች።',
        f4Title: 'ሙሉ ኮንሲዬርዝ',
        f4Desc: 'ሰዓቱ ሳይወሰን 24/7 ልዩ አማርኛ ተርጓሚ እና ፐርሰናል ኮኦርዲኔተር።',
        btn: 'የሕክምና ቱሪዝም ፓኬጅ ይመልከቱ',
        partnerBadge: 'የታመኑ የሕክምና አጋር አውታር',
        partnerDesc: 'አፖሎ ሆስፒታልስ፣ ፎርቲስ ሄልዝኬር፣ ማክስ ሄልዝኬር እና ማኒፓል ጋር ሽርክና ተፈጥሯል።',
      },
      adv: {
        badgeLabel: 'ከፍተኛ እና አየር ላይ ስፖርቶች',
        heading: 'የጀብዱ ቱሪዝም: ፓራሞተሪንግ እና ፓራግላይዲንግ',
        description: 'ከተረጋገጡ ዓለም አቀፍ የበረራ አስተምሮዎች ጋር ልዩ ያሆን የኢትዮጵያ ሸለቆዎች እና ተራሮቸ ላይ ይብሩ። ምርጥ የደህንነት መሳሪያ ያለው ታንደም ፓራሞተሪንግ እና ቴርማል ፓራግላይዲንግ ፍሆሙን ይለምዱ።',
        imageBadge: 'ከፍተኛ አየር ውስጥ ፍጥነት',
        imageTitle: 'ሰማይ ላይ ነፃነት',
        card1Title: 'ታንደም ፓራግላይዲንግ',
        card1Desc: 'ልምድ ካላቸው ፓይለቶች ጋር ምቾት ባለው ድምፃቸው ምትሃታዊ ተወርዋሪ ጉዞ።',
        card2Title: 'ፓራሞተሪንግ ጉዞዎች',
        card2Desc: 'ሀይቆች እና ቆንጆ ሸለቆዎች ላይ ሞተር ያለው የበረራ ቱር።',
        btn: 'የጀብዱ ፓኬጅ ይመልከቱ',
      },
    },
    plannerModal: {
      badge: 'የጉዞ ማዘጋጃ',
      title: 'የሮሃ ትራቭል ጉዞዎን ያቅዱ',
      subtitle: 'ምርጫዎን ይምረጡ፤ የጉዞ አማካሪያችን ልዩ ፓኬጅ ያዘጋጅልዎታል።',
      destinationLabel: 'የሚፈልጉት መድረሻ',
      travelersLabel: 'የተጓዦች ብዛት',
      travelStyleLabel: 'የጉዞ ዓይነት',
      fullNameLabel: 'ሙሉ ስምዎ',
      fullNamePlaceholder: 'ስምዎን እዚህ ያስገቡ',
      phoneLabel: 'ስልክ ቁጥር (ለመልሶ ጥሪ ያስፈልጋል)',
      phonePlaceholder: '+251 911 000 000',
      submitBtn: 'ልዩ የጉዞ ፕሮፖዛል ጠይቅ',
      submitting: 'ጥያቄዎ በመላክ ላይ ነው…',
    },
    confirmation: {
      title: 'ጥያቄዎ ተቀብለናል!',
      subtitle: 'የጉዞ ፕሮፖዛል ጥያቄዎ ለሮሃ ትራቭል የጉዞ አማካሪ ተልኳል።',
      refLabel: 'የቦታ ማስያዣ መለያ ቁጥር',
      refSub: 'ለጥሪ ማረጋገጫ ይህንን መለያ ቁጥር ያስቀምጡ',
      summaryTitle: 'የጥያቄዎ ማጠቃለያ',
      destination: 'መድረሻ',
      travelers: 'ተጓዦች',
      style: 'የጉዞ ዓይነት',
      name: 'የተጓዥ ስም',
      phone: 'የስልክ ቁጥር',
      nextStepsTitle: 'ቀጣይ ደረጃዎች',
      step1Title: 'የአማካሪ ግምገማ',
      step1Desc: 'የጉዞ አማካሪያችን ጥያቄዎን በ2 ሰዓት ውስጥ ይመረምራል',
      step1Time: 'በ2 ሰዓት ውስጥ',
      step2Title: 'የስልክ ጥሪ',
      step2Desc: 'ስለ ጉዞው ዝርዝር ለመወያየት በሰጡን ስልክ ቁጥር እንደውላለን',
      step2Time: 'በዛሬው ዕለት',
      step3Title: 'የተሟላ ፕሮፖዛል',
      step3Desc: 'ዝርዝር ዋጋ ያለው የጉዞ ፕሮፖዛል ተዘጋጅቶ ይላክልዎታል',
      step3Time: 'በ24 ሰዓት ውስጥ',
      whatsappBtn: 'በዋትስአፕ ያግኙን',
      closeBtn: 'ዝጋ',
    },
    contact: {
      badge: 'ያግኙን',
      title: 'ልዩ የጉዞ ልምድዎን ማቀድ ይጀምሩ',
      description: 'ባለሙያ አማካሪዎቻችን የጉዞ ልምድዎን እስከ መጨረሻው ዝርዝር ለመቅረፅ ዝግጁ ናቸው። በፎርም፣ በስልክ ወይም በቢሮአችን ይጎብኙን።',
      hqTitle: 'የሮሃ ትራቭል ዋና ቢሮ',
      addressLabel: 'የቢሮ አድራሻ',
      phoneLabel: 'ስልክ እና ዋትስአፕ',
      emailLabel: 'ኢሜይል አድራሻ',
      hoursLabel: 'የሥራ ሰዓት',
      hoursValue: 'ሰኞ - ቅዳሜ፡ ከጠዋቱ 2:30 እስከ ማታ 12:00 | 24/7 የድንገተኛ ህክምና ድጋፍ',
      formTitle: 'መልእክት ይላኩልን',
      formDesc: 'የሚከተሉትን ዝርዝሮች ይሙሉ፤ የጉዞ ባለሙያችን በ4 ሰዓት ውስጥ ያገኝዎታል።',
      nameLabel: 'ሙሉ ስም *',
      emailLabelForm: 'ኢሜይል አድራሻ *',
      phoneLabelForm: 'ስልክ ቁጥር *',
      serviceLabel: 'የሚፈልጉት የጉዞ አገልግሎት',
      messageLabel: 'መልእክትዎ / የጉዞ ጥያቄዎ',
      messagePlaceholder: 'ስለ ታቀደው የጉዞ ቀን፣ ምርጫዎች፣ የተጓዦች ብዛት ወይም ልዩ ጥያቄዎች ይንገሩን...',
      submitBtn: 'የጉዞ ጥያቄ ላክ',
      sending: 'ጥያቄዎ በመላክ ላይ ነው…',
      successTitle: 'ጥያቄዎ በተሳካ ሁኔታ ደርሶናል!',
      successMsg: 'የጉዞ አማካሪያችን በ4 ሰዓት ውስጥ ከተዘጋጀ ፕሮፖዛል ጋር ያገኝዎታል።',
    },
    footer: {
      desc: 'ሮሃ ትራቭል በዓለም አቀፍ እረፍቶች፣ በቅዱስ ስፍራዎች ንግደት፣ በኢትዮጵያ ባህላዊ ቅርሶች፣ በህንድ ህክምና ቱሪዝም እና በጀብዱ ስፖርቶች የተካነ የኢትዮጵያ ቀዳሚ የጉዞ ኤጀንሲ ነው።',
      license: 'የኢትዮጵያ ሲቪል አቪዬሽን እና ቱሪዝም ሕጋዊ አጋር',
      quickLinks: 'ፈጣን ማውጫ',
      servicesTitle: 'የጉዞ አገልግሎቶቻችን',
      specializations: 'ልዩ አገልግሎቶቻችን',
      contactDirect: 'ቀጥታ ያግኙን',
      spec1: 'የአውሮፓ የቅንጦት ጉዞዎች',
      spec2: 'የኢየሩሳሌም ቅዱስ ስፍራ ንግደት',
      spec3: 'የላሊበላ እና ስሜን ተሬክ',
      spec4: 'የህንድ ህክምና ቱሪዝም',
      spec5: 'ፓራሞተሪንግ እና ፓራግላይዲንግ',
      contactInfo: 'የመገናኛ መረጃ',
      rights: 'መብቱ በህግ የተጠበቀ ነው።',
      privacy: 'የግል ፖሊሲ',
      terms: 'የአገልግሎት ውሎች',
      cookies: 'የኩኪ ፖሊሲ',
    },
    packagePage: {
      backToServices: 'ወደ አገልግሎቶች ተመለስ',
      overview: 'አጠቃላይ እይታ',
      itinerary: 'የቀን በቀን የጉዞ ፕሮግራም',
      included: 'የተካተቱ አገልግሎቶች',
      excluded: 'ያልተካተቱ',
      selectPackage: 'የጉዞ ፓኬጅዎን ይምረጡ',
      mostPopular: 'በጣም የተመረጠ',
      perPerson: '/በሰው',
      planThisTrip: 'ይህንን ጉዞ ያቅዱ',
      freeConsultation: 'ነፃ ምክክር · ምንም ዓይነት ቅድመ ክፍያ የለውም',
      needHelp: 'እርዳታ ይፈልጋሉ?',
      day: 'ቀን',
    },
  },
};
