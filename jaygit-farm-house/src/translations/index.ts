export type LanguageCode = 'en' | 'mr' | 'hi';

export interface TranslationDictionary {
  nav: {
    home: string;
    explore: string;
    stay: string;
    agriculture: string;
    dining: string;
    events: string;
    products: string;
    gallery: string;
    about: string;
    contact: string;
    login: string;
    dashboard: string;
    admin: string;
    bookVisit: string;
  };
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreFarm: string;
    bookExperience: string;
    scrollHint: string;
  };
  welcome: {
    eyebrow: string;
    heading: string;
    body: string;
    discoverStory: string;
  };
  sections: {
    experiencesHeading: string;
    experiencesSub: string;
    mapHeading: string;
    mapSub: string;
    nightHeading: string;
    nightSub: string;
    plannerHeading: string;
    plannerSub: string;
    seasonalHeading: string;
    faqHeading: string;
    testimonialsHeading: string;
  };
  common: {
    exploreMore: string;
    bookNow: string;
    viewDetails: string;
    requestQuote: string;
    sampleNotice: string;
    dayTheme: string;
    eveningTheme: string;
    skipIntro: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      stay: 'Stay & Camping',
      agriculture: 'Agriculture',
      dining: 'Dining',
      events: 'Events & Weddings',
      products: 'Organic Products',
      gallery: 'Gallery',
      about: 'About Us',
      contact: 'Contact',
      login: 'Login',
      dashboard: 'My Dashboard',
      admin: 'Admin',
      bookVisit: 'Book Your Visit',
    },
    hero: {
      eyebrow: 'JAYGIT Farm House · Countryside Agro-Tourism',
      heading: 'Where Nature Meets Comfort',
      subheading:
        'Discover the beauty of rural life, experience authentic agriculture, enjoy peaceful stays and create unforgettable memories at JAYGIT Farm House.',
      exploreFarm: 'Explore Our Farm',
      bookExperience: 'Book Your Experience',
      scrollHint: 'Scroll to explore',
    },
    welcome: {
      eyebrow: 'Welcome to JAYGIT',
      heading: 'Reconnect with Nature. Rediscover Life.',
      body: 'Welcome to JAYGIT Farm House, a peaceful countryside destination where agriculture, nature and hospitality come together. Walk through green fields, explore mango orchards, discover traditional farming practices, enjoy freshly prepared meals and experience memorable evenings under the stars.',
      discoverStory: 'Discover Our Story',
    },
    sections: {
      experiencesHeading: 'Explore Our Experiences',
      experiencesSub: 'Curated countryside moments across crop fields, orchards, dairy traditions, dining, and starlit evenings.',
      mapHeading: 'Interactive Farm Map',
      mapSub: 'Tap any landmark across our illustrative countryside layout to explore activities and experiences.',
      nightHeading: 'When the Sun Sets, the Memories Begin',
      nightSub: 'Warm campfire circles, live acoustic guitar, lantern-lit dinners, and unhurried stargazing beside the reservoir.',
      plannerHeading: 'Plan Your Perfect Day',
      plannerSub: 'Select the countryside activities you love to craft a personalized farm itinerary from morning tea to campfire twilight.',
      seasonalHeading: 'Seasons of JAYGIT',
      faqHeading: 'Frequently Asked Questions',
      testimonialsHeading: 'Guest Impressions (Sample)',
    },
    common: {
      exploreMore: 'Explore More',
      bookNow: 'Book Now',
      viewDetails: 'View Details',
      requestQuote: 'Request a Quote',
      sampleNotice: 'Illustrative demo content & sample pricing',
      dayTheme: 'Day',
      eveningTheme: 'Evening',
      skipIntro: 'Skip Intro',
    },
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      explore: 'अन्वेषण',
      stay: 'निवास आणि कॅम्पिंग',
      agriculture: 'शेती अनुभव',
      dining: 'भोजन',
      events: 'समारंभ आणि विवाह',
      products: 'सेंद्रिय उत्पादने',
      gallery: 'गॅलरी',
      about: 'आमच्याबद्दल',
      contact: 'संपर्क',
      login: 'लॉगिन',
      dashboard: 'माझे डॅशबोर्ड',
      admin: 'अॅडमिन',
      bookVisit: 'भेट बुक करा',
    },
    hero: {
      eyebrow: 'जयगीत फार्म हाऊस · कृषी पर्यटन',
      heading: 'जिथे निसर्ग आणि आराम एकत्र येतात',
      subheading:
        'ग्रामीण जीवनाचे सौंदर्य अनुभवा, अस्सल शेती समजून घ्या, शांत निवासाचा आनंद घ्या आणि जयगीत फार्म हाऊसवर अविस्मरणीय आठवणी तयार करा.',
      exploreFarm: 'आमचे शेत पहा',
      bookExperience: 'तुमचा अनुभव बुक करा',
      scrollHint: 'खाली स्क्रोल करा',
    },
    welcome: {
      eyebrow: 'जयगीतमध्ये आपले स्वागत आहे',
      heading: 'निसर्गाशी पुन्हा जोडा. जीवनाचा नवा शोध घ्या.',
      body: 'जयगीत फार्म हाऊसमध्ये आपले स्वागत आहे — एक शांत ग्रामीण पर्यटन स्थळ जिथे शेती, निसर्ग आणि आदरातिथ्य एकत्र येतात. हिरव्यागार शेतातून फिरा, आंब्याच्या बागा पहा, पारंपरिक शेती जाणून घ्या आणि ताज्या जेवणाचा आस्वाद घ्या.',
      discoverStory: 'आमची कथा वाचा',
    },
    sections: {
      experiencesHeading: 'आमचे अनुभव पहा',
      experiencesSub: 'शेती सफर, आंब्याची बाग, दुग्धव्यवसाय, पारंपरिक जेवण आणि तारकांखालील संध्याकाळ.',
      mapHeading: 'इंटरअॅक्टिव्ह फार्म नकाशा',
      mapSub: 'आमच्या प्रात्यक्षिक नकाशावरील कोणत्याही ठिकाणी क्लिक करून माहिती आणि उपक्रम पहा.',
      nightHeading: 'सूर्यास्तानंतर आठवणींची सुरुवात होते',
      nightSub: 'शेकोटीची ऊब, अकौस्टिक गिटार संगीत, कंदिलांच्या प्रकाशातील भोजन आणि तारांगण निरीक्षण.',
      plannerHeading: 'तुमचा परिपूर्ण दिवस नियोजित करा',
      plannerSub: 'तुमच्या आवडी निवडा आणि सकाळच्या नाश्त्यापासून संध्याकाळच्या शेकोटीपर्यंतचा दिनक्रम मिळवा.',
      seasonalHeading: 'जयगीतचे ऋतू',
      faqHeading: 'नेहमीचे प्रश्न',
      testimonialsHeading: 'पाहुण्यांचे अनुभव (नमुना)',
    },
    common: {
      exploreMore: 'अधिक पहा',
      bookNow: 'आत्ता बुक करा',
      viewDetails: 'तपशील पहा',
      requestQuote: 'अंदाजपत्रक मागवा',
      sampleNotice: 'प्रात्यक्षिक नमुना माहिती आणि दर',
      dayTheme: 'दिवस',
      eveningTheme: 'संध्याकाळ',
      skipIntro: 'प्रस्तावना वगळा',
    },
  },
  hi: {
    nav: {
      home: 'मुख्य पृष्ठ',
      explore: 'एक्सप्लोर',
      stay: 'प्रवास एवं कैंपिंग',
      agriculture: 'कृषि अनुभव',
      dining: 'खान-पान',
      events: 'समारोह एवं विवाह',
      products: 'जैविक उत्पाद',
      gallery: 'गैलरी',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      login: 'लॉगिन',
      dashboard: 'मेरा डैशबोर्ड',
      admin: 'एडमिन',
      bookVisit: 'विजिट बुक करें',
    },
    hero: {
      eyebrow: 'जयगीत फार्म हाउस · कृषि पर्यटन',
      heading: 'जहाँ प्रकृति और सुकून मिलते हैं',
      subheading:
        'ग्रामीण जीवन की सुंदरता का अनुभव करें, प्रामाणिक कृषि को समझें, शांत प्रवास का आनंद लें और जयगीत फार्म हाउस पर अविस्मरणीय यादें संजोएँ।',
      exploreFarm: 'हमारा फार्म देखें',
      bookExperience: 'अपना अनुभव बुक करें',
      scrollHint: 'नीचे स्क्रॉल करें',
    },
    welcome: {
      eyebrow: 'जयगीत में आपका स्वागत है',
      heading: 'प्रकृति से फिर जुड़ें। जीवन को फिर खोजें।',
      body: 'जयगीत फार्म हाउस में आपका स्वागत है — एक शांत ग्रामीण गंतव्य जहाँ कृषि, प्रकृति और आतिथ्य का संगम होता है। हरे-भरे खेतों में टहलें, आम के बगीचों को देखें, पारंपरिक खेती जानें और ताजे भोजन का आनंद लें।',
      discoverStory: 'हमारी कहानी जानें',
    },
    sections: {
      experiencesHeading: 'हमारे अनुभव देखें',
      experiencesSub: 'खेत भ्रमण, आम का बगीचा, डेयरी फार्म, फार्म-टू-टेबल भोजन और तारों भरी शामें।',
      mapHeading: 'इंटरैक्टिव फार्म मानचित्र',
      mapSub: 'गतिविधियों और विवरण देखने के लिए हमारे प्रतीकात्मक मानचित्र के किसी भी स्थान पर क्लिक करें।',
      nightHeading: 'सूर्यास्त के बाद यादों की शुरुआत होती है',
      nightSub: 'कैंपफायर की गर्माहट, लाइव गिटार संगीत, लालटेन की रोशनी में भोजन और तारा दर्शन।',
      plannerHeading: 'अपना आदर्श दिन प्लान करें',
      plannerSub: 'अपनी रुचियाँ चुनें और सुबह के नाश्ते से लेकर शाम के कैंपफायर तक का सुझाव कार्यक्रम पाएँ।',
      seasonalHeading: 'जयगीत के मौसम',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      testimonialsHeading: 'अतिथि विचार (नमूना)',
    },
    common: {
      exploreMore: 'और जानें',
      bookNow: 'अभी बुक करें',
      viewDetails: 'विवरण देखें',
      requestQuote: 'कोटेशन माँगें',
      sampleNotice: 'प्रदर्शनात्मक नमूना जानकारी व दरें',
      dayTheme: 'दिन',
      eveningTheme: 'शाम',
      skipIntro: 'इंट्रो छोड़ें',
    },
  },
};
