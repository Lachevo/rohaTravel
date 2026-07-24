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
  // Why Choose Us
  whyChooseUs: {
    badge: string;
    title: string;
    description: string;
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
  // Footer
  footer: {
    desc: string;
    quickLinks: string;
    servicesTitle: string;
    contactInfo: string;
    rights: string;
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
      quickLinks: 'Quick Navigation',
      servicesTitle: 'Our Travel Services',
      contactInfo: 'Contact Information',
      rights: 'All rights reserved.',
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
      quickLinks: 'ፈጣን ማውጫ',
      servicesTitle: 'የጉዞ አገልግሎቶቻችን',
      contactInfo: 'የመገናኛ መረጃ',
      rights: 'መብቱ በህግ የተጠበቀ ነው።',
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
