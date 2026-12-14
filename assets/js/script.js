'use strict';

/**
 * element toggle function
 */

const elemToggleFunc = function (elem) { elem.classList.toggle("active"); }



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const overlay = document.querySelector("[data-overlay]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
let navbarScrollPosition = 0;

function openNavbar() {
  if (!navbar) return;
  navbarScrollPosition = window.scrollY;
  navbar.classList.add("active");
  overlay.classList.add("active");
  document.body.classList.add("nav-open");
  document.body.style.position = "fixed";
  document.body.style.top = "-" + navbarScrollPosition + "px";
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
  navOpenBtn?.setAttribute("aria-expanded", "true");
  navCloseBtn?.focus();
}

function closeNavbar(options) {
  if (!navbar) return;
  const settings = options || {};
  navbar.classList.remove("active");
  overlay.classList.remove("active");
  document.body.classList.remove("nav-open");
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  window.scrollTo({ top: navbarScrollPosition, behavior: "auto" });
  navOpenBtn?.setAttribute("aria-expanded", "false");
  if (settings.restoreFocus && navOpenBtn) navOpenBtn.focus();
}

navOpenBtn?.setAttribute("aria-expanded", "false");
navOpenBtn?.setAttribute("aria-controls", "mobile-navigation");
navbar?.setAttribute("id", "mobile-navigation");

navOpenBtn?.addEventListener("click", openNavbar);
navCloseBtn?.addEventListener("click", function () { closeNavbar({ restoreFocus: true }); });
overlay?.addEventListener("click", function () { closeNavbar({ restoreFocus: true }); });

navbarLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    closeNavbar();
    const targetId = link.getAttribute("href");
    const target = targetId?.startsWith("#") ? document.querySelector(targetId) : null;
    if (!target) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(function () {
      if (history.pushState) history.pushState(null, "", targetId);
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    }, 30);
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navbar?.classList.contains("active")) {
    closeNavbar({ restoreFocus: true });
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth >= 992 && navbar?.classList.contains("active")) {
    closeNavbar();
  }
});



/**
 * header active state
 */

const header = document.querySelector("[data-header]");

window.addEventListener("scroll", function () {
  window.scrollY >= 400 ? header.classList.add("active")
    : header.classList.remove("active");
}); 


/**
 * bilingual content
 */

const translations = {
  ne: {
    priorityPhone: "प्रो. फोन", shortAddress: "कन्काई नगरपालिका वडा नं. ३, सुरुङ्गा बजार",
    callNow: "अहिले फोन गर्नुहोस्", brandName: "Land and Housing", brandFull: "Sabitra and Dhanapati Land and Housing",
    navHome: "होम", navAbout: "हाम्रो बारेमा", navServices: "सेवा", navListings: "जग्गा तथा घर", navContact: "सम्पर्क",
    call: "कल", menu: "मेनु", heroKicker: "कन्काई नगरपालिका, सुरुङ्गा",
    heroTitle: "विश्वसनीय जग्गा तथा आवासको सहारा", heroText: "सही स्थान, स्पष्ट मूल्य र विश्वसनीय सेवासँगै तपाईंको जग्गा तथा घरको खोजी सजिलो बनाउँछौँ।",
    viewListings: "जग्गा तथा घर हेर्नुहोस्", trustTitle: "विश्वसनीय सेवा", trustText: "कन्काई र आसपास",
    heroExcellence: "१८ वर्षको उत्कृष्टता",
    aboutKicker: "हाम्रो परिचय", aboutTitle: "जग्गा तथा आवासका विश्वसनीय साझेदार",
    aboutText: "S & D ले कन्काई नगरपालिकाका स्थानीय परिवार तथा लगानीकर्ताहरूलाई सुरक्षित, स्पष्ट तथा सही जग्गा तथा आवास सेवाहरू प्रदान गर्दछ।",
    featureLand: "जग्गा खरिद-बिक्रीमा सहयोग", featureHouse: "घर खोज, बिक्री र भाडा", featureDocs: "कागजात तथा प्रक्रिया मार्गदर्शन", featureTrust: "विश्वसनीय र पारदर्शी सेवा",
    talkExpert: "विशेषज्ञसँग कुरा गर्नुहोस्", serviceKicker: "हाम्रा सेवाहरू", serviceTitle: "तपाईंको आवश्यकता अनुसार सेवा",
    serviceLandTitle: "जग्गा खरिद वा बिक्री", serviceLandText: "सही स्थान, मूल्य तथा लगानी सम्भावनाका आधारमा जग्गा खोज्न सहयोग।",
    callForInfo: "जानकारीका लागि कल", serviceHouseTitle: "घर बिक्री वा भाडा", serviceHouseText: "आफ्नो बजेट तथा परिवारको आवश्यकता अनुसार उपयुक्त आवास खोज्न सहयोग।",
    viewOptions: "विकल्प हेर्नुहोस्", serviceGuideTitle: "व्यक्तिगत मार्गदर्शन", serviceGuideText: "सम्पत्ति छानविन तथा आवश्यक प्रक्रिया सम्बन्धी स्पष्ट मार्गदर्शन।",
    contactUs: "सम्पर्क गर्नुहोस्", propertyKicker: "सम्पत्तिहरू", propertyTitle: "उपलब्ध जग्गा तथा आवास",
    landSale: "जग्गा बिक्रीमा", landCommercial: "व्यावसायिक जग्गा", houseSale: "घर बिक्रीमा", surunga: "सुरुङ्गा, कन्काई", kankai: "कन्काई नगरपालिका",
    priceAsk: "मूल्य माग्नुहोस्", land1Title: "आवासीय जग्गा", land1Text: "सडक नजिक रहेको, बसोबास तथा लगानीका लागि उपयुक्त जग्गा।",
    land2Title: "व्यावसायिक प्लट", land2Text: "कार्यालय, पसल वा अन्य व्यवसायका लागि राम्रो स्थान र पहुँच।",
    houseTitle: "आधुनिक आवास", houseText: "सबल संरचना, सुखद वातावरण र सुविधाजनक पहुँच भएको घर।",
    ctaKicker: "जग्गा वा घर छान्न सहयोग चाहिन्छ?", ctaTitle: "आज नै विशेषज्ञसँग कुरा गर्नुहोस्",
    proprietor: "प्रो. तरनाथ प्रसाई", officeContact: "कार्यालय सम्पर्क", contactInfo: "सम्पर्क विवरण",
    fullAddress: "प्रसाई कम्प्लेक्स, क्याम्पस रोड, सुरुङ्गा बजार, कन्काई नगरपालिका वडा नं. ३",
    officeName: "कार्यालय सम्पर्क: देग्राज पाठक", footerText: "कन्काई नगरपालिका र आसपास क्षेत्रका लागि जग्गा तथा आवासको विश्वसनीय सेवा।",
    trustLocal: "स्थानीय सेवा", trustProjects: "सफल परियोजना", trustSupport: "सहायता उपलब्ध",
    searchType: "सम्पत्तिको प्रकार", searchAll: "सबै सम्पत्ति", searchLand: "जग्गा", searchHouse: "घर", searchCommercial: "व्यावसायिक",
    searchLocation: "स्थान", searchAllLocations: "सबै स्थान", searchNow: "सम्पत्ति खोज्नुहोस्",
    trustVerifiedTitle: "प्रमाणित सम्पत्ति", trustVerifiedText: "विश्वसनीय विवरण", trustDocTitle: "कागजात सहयोग", trustDocText: "बुझाउन्जेल मार्गदर्शन",
    trustExpertTitle: "स्थानीय विशेषज्ञ", trustExpertText: "क्षेत्रको अनुभवी टीम", trustPriceTitle: "स्पष्ट मूल्य", trustPriceText: "लुकाइएको शुल्क छैन",
    processKicker: "सरल प्रक्रिया", processTitle: "आफ्नो सम्पत्ति सजिलै पाउनुहोस्",
    processOneTitle: "आवश्यकता भन्नुहोस्", processOneText: "बजेट, स्थान र चाहना हामीलाई बताउनुहोस्।",
    processTwoTitle: "उपयुक्त विकल्प", processTwoText: "आफ्ना चाहनाअनुसार मिल्ने विकल्प पाउनुहोस्।",
    processThreeTitle: "स्थल निरीक्षण", processThreeText: "सम्पत्ति हेर्नुहोस्, प्रश्न गर्नुहोस् र निर्णय लिनुहोस्।",
    processFourTitle: "सुरक्षित प्रक्रिया", processFourText: "कागजात र प्रक्रियामा पूरा सहयोग प्राप्त गर्नुहोस्।",
    requestVisit: "निरीक्षण अनुरोध गर्नुहोस्", reviewKicker: "ग्राहक अनुभव", reviewTitle: "विश्वासका कथाहरू",
    reviewOne: "“सम्पूर्ण प्रक्रिया स्पष्ट र पारदर्शी थियो। सही जग्गा छान्न विशेष सहयोग पाइयो।”", reviewOneName: "स्थानीय ग्राहक",
    reviewTwo: "“बजेट अनुसार आवास खोज्ने काम धेरै सजिलो भयो। टीम समयमै उपलब्ध रह्यो।”", reviewTwoName: "परिवार",
    reviewThree: "“कागजात तथा स्थल निरीक्षणमा पूर्ण मार्गदर्शन पाइयो। विश्वसनीय अनुभव।”", reviewThreeName: "लगानीकर्ता",
    bookingKicker: "नि:शुल्क सम्पर्क", bookingTitle: "निरीक्षण वा विशेषज्ञ सल्लाह बुक गर्नुहोस्",
    bookingText: "आफ्नो आवश्यक विवरण छोड्नुहोस्। हामी फोन वा WhatsApp मार्फत तपाईंलाई सम्पर्क गर्नेछौँ।",
    bookingOne: "छिटो प्रतिक्रिया", bookingTwo: "कुनै छुपेको शुल्क छैन", bookingThree: "व्यक्तिगत मार्गदर्शन",
    formName: "तपाईंको नाम", formPhone: "फोन नम्बर", formInterest: "म कसरी सहयोग चाहन्छु",
    formLand: "जग्गा खरिद वा बिक्री", formHouse: "घर खोज वा भाडा", formAdvice: "कागजात तथा सल्लाह", formVisit: "स्थल निरीक्षण बुकिङ",
    formMessage: "सन्देश", sendRequest: "अनुरोध पठाउनुहोस्", quickLinks: "द्रुत लिंक", bookingLink: "बुकिङ",
    rights: "सर्वाधिकार सुरक्षित",
    snapshotKicker: "स्थानीय बजार", snapshotTitle: "एक नजरमा S & D सेवा",
    snapshotText: "सुरुङ्गा र कन्काई आसपासको खरिद, बिक्री, भाडा तथा लगानी सम्बन्धी स्थानिय सहायता।",
    snapshotStatOne: "सफल परियोजना", snapshotStatTwo: "दिन सेवा",
    snapshotStatThree: "मुख्य सेवा क्षेत्र", snapshotStatFour: "व्यक्तिगत सहयोग",
    cornerPlot: "कोर्नर प्लट", investmentPlot: "लगानी स्थल", familyRental: "परिवार आवास",
    rentAsk: "भाडा/मूल्य माग्नुहोस्",
    cornerTitle: "आवासीय कोर्नर प्लट", cornerText: "घर निर्माण वा दीर्घकालीन लगानीका लागि उपयुक्त खुला स्थान।",
    investmentTitle: "सडक छेउको लगानी स्थल", investmentText: "पसल, कार्यालय वा भाडा उद्यमका लागि सहर नजिकको राम्रो स्थान।",
    familyTitle: "शान्त परिवार आवास", familyText: "पारिवारिक बसोबासका लागि सुविधाजनक पहुँच, शान्त वातावरण र खुला ठाउँ।",
    dialogCornerTitle: "आवासीय कोर्नर प्लट", dialogCornerText: "राम्रो खुला स्थान तथा निर्माण वा दीर्घकालीन लगानीका लागि सुविधाजनक कोर्नर जग्गा।",
    dialogInvestmentTitle: "सडक छेउको लगानी स्थल", dialogInvestmentText: "पसल, कार्यालय वा भाडा उद्यमका लागि दृश्यता तथा पहुँच राम्रो भएको स्थान।",
    dialogFamilyTitle: "शान्त परिवार आवास", dialogFamilyText: "शान्त वातावरण, परिवार मिल्दो सजावट तथा दैनिक सुविधासँग राम्रो पहुँच भएको आवास।",
    resetSearch: "रिसेट", viewDetails: "विवरण हेर्नुहोस्",
    areaKicker: "छुट्टै क्षेत्र", areaTitle: "स्थान अनुसार राम्रो विकल्प खोज्नुहोस्", areaAll: "सबै उपलब्ध सम्पत्ति",
    surungaLabel: "सुरुङ्गा बजार", kankaiLabel: "कन्काई नगरपालिका",
    areaSurunga: "बसोबास र आवासका लागि", areaKankai: "व्यवसाय र लगानीका लागि",
    areaCustomLabel: "आफ्नो स्थान चयन गर्नुहोस्", areaCustom: "चाहेको बजेट, स्थान र उद्देश्य भन्नुहोस्",
    exploreArea: "क्षेत्र हेर्नुहोस्", askForLocation: "सल्लाह माग्नुहोस्",
    faqKicker: "प्रायः सोधिने प्रश्न", faqTitle: "सम्पत्ति किन्नुअघि जान्नुपर्ने कुरा",
    faqOneQ: "जग्गा किनमेलका लागि आवश्यक कागजात के हुन्?",
    faqOneA: "प्रमाणित लालीपुर्जा, नागरिकता, कित्ता/नक्सा विवरण, मालपोत तारेख र सम्भावित भारकागजात जाँच आवश्यक हुन्छ। हामी स्थानअनुसार जाँचमा मार्गदर्शन गर्छौँ।",
    faqTwoQ: "साइट भ्रमण गर्न शुल्क लाग्छ?",
    faqTwoA: "प्रारम्भिक जानकारी र स्थल निरीक्षणको कुरा हाम्रो कार्यालयसँग छलफलबाट निर्धारण हुन्छ। कुनै कार्य अघि शुल्क र शर्त स्पष्ट गरिन्छ।",
    faqThreeQ: "म आफूले चाहेको नयाँ सम्पत्ति जानकारी पाउन सक्छु?",
    faqThreeA: "हो। बुकिङ फाराममा स्थान, बजेट, सम्पत्तिको प्रकार र समय उल्लेख गर्नुहोस्; हामी उपयुक्त उपलब्ध विकल्पमा सम्पर्क गर्नेछौँ।",
    propertyDetailKicker: "सम्पत्ति विवरण", dialogLocation: "कन्काई र आसपास",
    dialogDocs: "कागजात जाँच उपलब्ध", dialogVisit: "निरीक्षण बुक गर्न मिल्ने",
    dialogResidentialTitle: "आवासीय जग्गा", dialogResidentialText: "सडक नजिक रहेको, बसोबास तथा दीर्घकालीन लगानीका लागि उपयुक्त स्थान।",
    dialogCommercialTitle: "व्यावसायिक प्लट", dialogCommercialText: "कार्यालय, पसल वा उद्यमका लागि राम्रो पहुँच र चहलपहल भएको स्थान।",
    dialogHouseTitle: "आधुनिक आवास", dialogHouseText: "सबल संरचना, सुखद वातावरण तथा दैनिक सुविधासँग सहज पहुँच भएको घर।"
  },
  en: {
    priorityPhone: "Proprietor phone", shortAddress: "Ward 3, Kankai Municipality, Surunga Bazaar",
    callNow: "Call Now", brandName: "Land and Housing", brandFull: "Sabitra and Dhanapati Land and Housing",
    navHome: "Home", navAbout: "About", navServices: "Services", navListings: "Land & Houses", navContact: "Contact",
    call: "Call", menu: "Menu", heroKicker: "Kankai Municipality, Surunga",
    heroTitle: "Trusted land and housing solutions", heroText: "Find the right property with clear prices, local knowledge, and dependable guidance.",
    viewListings: "View Land & Houses", trustTitle: "Reliable Service", trustText: "Across Kankai",
    heroExcellence: "18 years of excellence",
    aboutKicker: "About Us", aboutTitle: "Your trusted land and housing partner",
    aboutText: "S & D provides local families and investors in Kankai Municipality with safe, clear and reliable land and housing services.",
    featureLand: "Land buying and selling support", featureHouse: "House search, sales and rental", featureDocs: "Document and process guidance", featureTrust: "Reliable and transparent service",
    talkExpert: "Talk to an Expert", serviceKicker: "Our Services", serviceTitle: "Services for your needs",
    serviceLandTitle: "Buy or Sell Land", serviceLandText: "Get help finding land based on location, price and investment potential.",
    callForInfo: "Call for Information", serviceHouseTitle: "Buy or Rent a House", serviceHouseText: "Find a home that suits your budget and your family's needs.",
    viewOptions: "View Options", serviceGuideTitle: "Personal Guidance", serviceGuideText: "Clear guidance on property selection and the required process.",
    contactUs: "Contact Us", propertyKicker: "Properties", propertyTitle: "Available Land & Houses",
    landSale: "Land for Sale", landCommercial: "Commercial Land", houseSale: "House for Sale", surunga: "Surunga, Kankai", kankai: "Kankai Municipality",
    priceAsk: "Ask for Price", land1Title: "Residential Land", land1Text: "Land close to the road, suitable for residence or investment.",
    land2Title: "Commercial Plot", land2Text: "A convenient location for an office, shop or other business.",
    houseTitle: "Modern House", houseText: "A strong structure in a comfortable setting with convenient access.",
    ctaKicker: "Need help choosing land or a house?", ctaTitle: "Talk to an expert today",
    proprietor: "Pro. Taranath Prasai", officeContact: "Office Contact", contactInfo: "Contact Information",
    fullAddress: "Prasai Complex, Campus Road, Surunga Bazaar, Ward 3, Kankai Municipality",
    officeName: "Office contact: Degraj Pathak", footerText: "Reliable land and housing services in Kankai Municipality and nearby areas.",
    trustLocal: "Local service", trustProjects: "Successful projects", trustSupport: "7-day support",
    searchType: "Property type", searchAll: "All properties", searchLand: "Land", searchHouse: "House", searchCommercial: "Commercial",
    searchLocation: "Location", searchAllLocations: "All locations", searchNow: "Search properties",
    trustVerifiedTitle: "Verified properties", trustVerifiedText: "Reliable details", trustDocTitle: "Document support", trustDocText: "Guidance until completion",
    trustExpertTitle: "Local experts", trustExpertText: "Experienced area team", trustPriceTitle: "Clear pricing", trustPriceText: "No hidden charges",
    processKicker: "Simple process", processTitle: "Find your property easily",
    processOneTitle: "Tell us your needs", processOneText: "Share your budget, preferred location and requirements.",
    processTwoTitle: "Get matching options", processTwoText: "Receive options based on your priorities.",
    processThreeTitle: "Visit the property", processThreeText: "Inspect the site, ask questions and decide confidently.",
    processFourTitle: "Complete securely", processFourText: "Get complete support for documents and procedures.",
    requestVisit: "Request a visit", reviewKicker: "Client stories", reviewTitle: "Trusted experiences",
    reviewOne: "“The whole process was clear and transparent. I received excellent help choosing the right land.”", reviewOneName: "Local client",
    reviewTwo: "“Finding a home within our budget was much easier. The team stayed available throughout.”", reviewTwoName: "A family",
    reviewThree: "“We received full guidance for documents and the site visit. A very trustworthy experience.”", reviewThreeName: "Investor",
    bookingKicker: "Free enquiry", bookingTitle: "Book a site visit or expert consultation",
    bookingText: "Leave your details. We will contact you by phone or WhatsApp.",
    bookingOne: "Fast response", bookingTwo: "No hidden fees", bookingThree: "Personal guidance",
    formName: "Your name", formPhone: "Phone number", formInterest: "How can we help?",
    formLand: "Buy or sell land", formHouse: "Find or rent a house", formAdvice: "Documents and advice", formVisit: "Book a site visit",
    formMessage: "Message", sendRequest: "Send request", quickLinks: "Quick links", bookingLink: "Booking",
    rights: "All rights reserved",
    snapshotKicker: "Local market", snapshotTitle: "S & D at a glance",
    snapshotText: "Local support for buying, selling, renting and property investment around Surunga and Kankai.",
    snapshotStatOne: "Successful projects", snapshotStatTwo: "Days of support",
    snapshotStatThree: "Core service areas", snapshotStatFour: "Personal guidance",
    cornerPlot: "Corner plot", investmentPlot: "Investment site", familyRental: "Family home",
    rentAsk: "Ask for rent or price",
    cornerTitle: "Residential corner plot", cornerText: "Open space suited to home construction or long-term investment.",
    investmentTitle: "Roadside investment site", investmentText: "A convenient location near town for shops, offices or rental business.",
    familyTitle: "Peaceful family home", familyText: "A comfortable family setting with convenient access and quiet surroundings.",
    dialogCornerTitle: "Residential corner plot", dialogCornerText: "An open, convenient corner property suited to construction or long-term investment.",
    dialogInvestmentTitle: "Roadside investment site", dialogInvestmentText: "A visible, accessible location suited to shops, offices or rental businesses.",
    dialogFamilyTitle: "Peaceful family home", dialogFamilyText: "A comfortable family property with a quiet setting and convenient access to everyday facilities.",
    resetSearch: "Reset", viewDetails: "View details",
    areaKicker: "Explore by area", areaTitle: "Find the right location", areaAll: "View all available properties",
    surungaLabel: "Surunga Bazaar", kankaiLabel: "Kankai Municipality",
    areaSurunga: "For homes and residential living", areaKankai: "For business and investment",
    areaCustomLabel: "Choose your own location", areaCustom: "Tell us your budget, location and purpose",
    exploreArea: "Explore area", askForLocation: "Request guidance",
    faqKicker: "Frequently asked questions", faqTitle: "What to know before buying property",
    faqOneQ: "What documents are needed for a land purchase?",
    faqOneA: "You generally need the Lalpurja, citizenship, plot map, tax record and checking for any encumbrance or burden. We guide you through area-specific checks.",
    faqTwoQ: "Is there a charge for a site visit?",
    faqTwoA: "The initial enquiry and site visit terms are discussed with our office. Any fee or condition is made clear before work begins.",
    faqThreeQ: "Can I receive updates for a property I am looking for?",
    faqThreeA: "Yes. Add the preferred location, budget, property type and timing in the booking form. We will contact you about suitable available options.",
    propertyDetailKicker: "Property details", dialogLocation: "Kankai and nearby areas",
    dialogDocs: "Document checks available", dialogVisit: "Site visits can be booked",
    dialogResidentialTitle: "Residential land", dialogResidentialText: "Road-accessible land suitable for residence and long-term investment.",
    dialogCommercialTitle: "Commercial plot", dialogCommercialText: "A well-connected location suited to offices, shops or an emerging business.",
    dialogHouseTitle: "Modern house", dialogHouseText: "A strong structure in a comfortable setting with convenient access to everyday facilities."
  }
};

const langToggles = document.querySelectorAll("[data-lang-toggle]");

function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll("[data-lang-ne]").forEach(function (element) {
    element.classList.toggle("active", language === "ne");
  });
  document.querySelectorAll("[data-lang-en]").forEach(function (element) {
    element.classList.toggle("active", language === "en");
  });
  localStorage.setItem("sd-language", language);
}

langToggles.forEach(function (toggle) {
  toggle.addEventListener("click", function () {
    setLanguage(document.documentElement.lang === "ne" ? "en" : "ne");
  });
});

setLanguage(localStorage.getItem("sd-language") || "ne");
document.getElementById("year").textContent = new Date().getFullYear();

/**
 * custom property and booking dropdowns
 */

const customSelects = document.querySelectorAll("[data-custom-select]");

customSelects.forEach(function (customSelect) {
  const trigger = customSelect.querySelector(".custom-select-trigger");
  const triggerText = trigger.querySelector("span");
  const menu = customSelect.querySelector(".custom-select-menu");
  const nativeSelect = customSelect.querySelector("select");

  trigger.addEventListener("click", function (event) {
    event.preventDefault();
    const isOpen = customSelect.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("li").forEach(function (option) {
    option.addEventListener("click", function () {
      const value = option.dataset.value;
      triggerText.textContent = option.textContent;
      nativeSelect.value = value;
      menu.querySelectorAll("li").forEach(function (item) {
        item.classList.toggle("selected", item === option);
        item.setAttribute("aria-selected", String(item === option));
      });
      customSelect.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      nativeSelect.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });
});

document.addEventListener("click", function (event) {
  customSelects.forEach(function (customSelect) {
    if (!customSelect.contains(event.target)) {
      customSelect.classList.remove("open");
      const trigger = customSelect.querySelector(".custom-select-trigger");
      if (trigger) trigger.setAttribute("aria-expanded", "false");
    }
  });
});

const propertySearch = document.getElementById("propertySearch");
const propertyCards = document.querySelectorAll("[data-property-type]");

propertySearch.addEventListener("submit", function (event) {
  event.preventDefault();
  const type = document.getElementById("propertyType").value;
  const location = document.getElementById("propertyLocation").value;
  let visibleCount = 0;
  propertyCards.forEach(function (card) {
    const typeMatch = type === "all" || card.dataset.propertyType === type;
    const locationMatch = location === "all" || card.dataset.propertyLocation === location;
    const isHidden = !(typeMatch && locationMatch);
    card.classList.toggle("is-hidden", isHidden);
    if (!isHidden) visibleCount += 1;
  });
  const countElement = document.querySelector("[data-search-count]");
  const countText = document.documentElement.lang === "ne"
    ? visibleCount + " वटा विकल्प भेटियो"
    : visibleCount + (visibleCount === 1 ? " property found" : " properties found");
  if (countElement) countElement.textContent = countText;
  document.getElementById("property").scrollIntoView({ behavior: "smooth" });
});

const searchReset = document.querySelector("[data-search-reset]");
if (searchReset) {
  searchReset.addEventListener("click", function () {
    window.setTimeout(function () {
      document.querySelectorAll("[data-custom-select]").forEach(function (customSelect) {
        const triggerText = customSelect.querySelector(".custom-select-trigger span");
        const nativeSelect = customSelect.querySelector("select");
        if (triggerText && nativeSelect && nativeSelect.id !== "propertyType" && nativeSelect.id !== "propertyLocation") return;
        if (nativeSelect && nativeSelect.options.length) {
          nativeSelect.selectedIndex = 0;
          triggerText.textContent = nativeSelect.options[0].textContent;
          customSelect.querySelectorAll("li").forEach(function (item, index) {
            item.classList.toggle("selected", index === 0);
            item.setAttribute("aria-selected", String(index === 0));
          });
        }
      });
      propertyCards.forEach(function (card) { card.classList.remove("is-hidden"); });
      const countElement = document.querySelector("[data-search-count]");
      if (countElement) countElement.textContent = "";
    }, 0);
  });
}

document.querySelectorAll("[data-area-search]").forEach(function (button) {
  button.addEventListener("click", function () {
    const location = button.dataset.areaSearch;
    const locationSelect = document.getElementById("propertyLocation");
    const locationCustom = locationSelect.closest("[data-custom-select]");
    locationSelect.value = location;
    const triggerText = locationCustom.querySelector(".custom-select-trigger span");
    const selectedOption = locationCustom.querySelector('[data-value="' + location + '"]');
    if (triggerText && selectedOption) triggerText.textContent = selectedOption.textContent;
    document.getElementById("propertySearch").requestSubmit();
  });
});

document.querySelectorAll("[data-location-filter]").forEach(function (button) {
  button.addEventListener("click", function () {
    const location = button.dataset.locationFilter;
    const locationSelect = document.getElementById("propertyLocation");
    const locationCustom = locationSelect.closest("[data-custom-select]");
    locationSelect.value = location;
    const triggerText = locationCustom.querySelector(".custom-select-trigger span");
    const selectedOption = locationCustom.querySelector('[data-value="' + location + '"]');
    if (triggerText && selectedOption) triggerText.textContent = selectedOption.textContent;
    document.getElementById("propertySearch").requestSubmit();
  });
});

document.querySelectorAll("[data-favorite]").forEach(function (button) {
  button.addEventListener("click", function () {
    button.classList.toggle("active");
    const icon = button.querySelector("ion-icon");
    const isActive = button.classList.contains("active");
    icon.setAttribute("name", isActive ? "heart" : "heart-outline");
    button.setAttribute("aria-pressed", String(isActive));
  });
});

document.querySelectorAll(".faq-question").forEach(function (button) {
  button.addEventListener("click", function () {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

const propertyDialog = document.querySelector("[data-property-dialog]");
const dialogData = {
  residential: {
    titleKey: "dialogResidentialTitle",
    textKey: "dialogResidentialText",
    image: "./assets/images/property-1.jpg"
  },
  commercial: {
    titleKey: "dialogCommercialTitle",
    textKey: "dialogCommercialText",
    image: "./assets/images/property-2.jpg"
  },
  house: {
    titleKey: "dialogHouseTitle",
    textKey: "dialogHouseText",
    image: "./assets/images/property-3.jpg"
  },
  corner: {
    titleKey: "dialogCornerTitle",
    textKey: "dialogCornerText",
    image: "./assets/images/property-4.png"
  },
  investment: {
    titleKey: "dialogInvestmentTitle",
    textKey: "dialogInvestmentText",
    image: "./assets/images/property-2.jpg"
  },
  family: {
    titleKey: "dialogFamilyTitle",
    textKey: "dialogFamilyText",
    image: "./assets/images/property-3.jpg"
  }
};

document.querySelectorAll("[data-property-detail]").forEach(function (button) {
  button.addEventListener("click", function () {
    const data = dialogData[button.dataset.propertyDetail];
    const language = document.documentElement.lang;
    propertyDialog.querySelector("[data-dialog-image]").src = data.image;
    propertyDialog.querySelector("[data-dialog-title]").textContent = translations[language][data.titleKey];
    propertyDialog.querySelector("[data-dialog-text]").textContent = translations[language][data.textKey];
    if (typeof propertyDialog.showModal === "function") propertyDialog.showModal();
  });
});

const dialogClose = document.querySelector("[data-dialog-close]");
const dialogCloseLink = document.querySelector("[data-dialog-close-link]");
if (dialogClose) dialogClose.addEventListener("click", function () { propertyDialog.close(); });
if (dialogCloseLink) dialogCloseLink.addEventListener("click", function () { propertyDialog.close(); });
if (propertyDialog) {
  propertyDialog.addEventListener("click", function (event) {
    if (event.target === propertyDialog) propertyDialog.close();
  });
}

/**
 * Interactive cursor and rainbow trail
 */
const finePointer = window.matchMedia("(pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches && !reducedMotion.matches) {
  const canvas = document.createElement("canvas");
  canvas.className = "cursor-trail";
  document.body.appendChild(canvas);
  const context = canvas.getContext("2d");

  let width = window.innerWidth;
  let height = window.innerHeight;
  let mouseX = width / 2;
  let mouseY = height / 2;
  const trail = [];
  let previousTrailX = mouseX;
  let previousTrailY = mouseY;

  function resizeTrail() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  resizeTrail();
  window.addEventListener("resize", resizeTrail);

  window.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;

    const distance = Math.hypot(mouseX - previousTrailX, mouseY - previousTrailY);
    if (distance > 3) {
      trail.push({
        x: mouseX,
        y: mouseY,
        previousX: previousTrailX,
        previousY: previousTrailY,
        life: 1
      });
      previousTrailX = mouseX;
      previousTrailY = mouseY;
    }
    if (trail.length > 38) trail.shift();
  });

  function drawTrail() {
    context.clearRect(0, 0, width, height);

    if (trail.length > 1) {
      context.save();
      context.lineCap = "round";
      context.lineJoin = "round";

      for (let index = trail.length - 1; index > 0; index -= 1) {
        const point = trail[index];
        const previous = trail[index - 1];
        const ratio = index / trail.length;
        const taper = 1.2 + ratio * 7.5;
        const hue = 158 - ratio * 24;

        context.beginPath();
        context.moveTo(previous.x - (point.x - previous.x) * 0.12, previous.y - (point.y - previous.y) * 0.12);
        context.quadraticCurveTo(
          previous.x,
          previous.y,
          point.x,
          point.y
        );
        context.strokeStyle = "hsla(" + hue + ", 88%, 55%, " + (ratio * point.life * 0.62) + ")";
        context.lineWidth = taper;
        context.shadowBlur = 11;
        context.shadowColor = "hsla(" + hue + ", 92%, 58%, " + (ratio * 0.58) + ")";
        context.stroke();
      }
      context.restore();

      for (let index = 0; index < trail.length; index += 1) {
        trail[index].life -= 0.018;
      }
      while (trail.length && trail[0].life <= 0) trail.shift();
    }

    window.requestAnimationFrame(drawTrail);
  }

  drawTrail();
}

const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const message = [
    "S & D Land and Housing - नयाँ अनुरोध",
    "नाम: " + formData.get("name"),
    "फोन: " + formData.get("phone"),
    "आवश्यकता: " + formData.get("interest"),
    "सन्देश: " + (formData.get("message") || "उल्लेख गरिएको छैन")
  ].join("\n");
  window.open("https://wa.me/9779814960470?text=" + encodeURIComponent(message), "_blank", "noopener");
});

const backToTop = document.querySelector("[data-back-to-top]");
window.addEventListener("scroll", function () {
  backToTop.classList.toggle("active", window.scrollY > 500);
});
backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const navLinks = document.querySelectorAll("[data-nav-link]");
const observedSections = document.querySelectorAll("main section[id]");
const navObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });
observedSections.forEach(function (section) { navObserver.observe(section); });