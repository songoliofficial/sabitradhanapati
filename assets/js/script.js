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

const navElemArr = [overlay, navCloseBtn, navOpenBtn];

/**
 * close navbar when click on any navbar link
 */

for (let i = 0; i < navbarLinks.length; i++) { navElemArr.push(navbarLinks[i]); }

/**
 * addd event on all elements for toggling navbar
 */

for (let i = 0; i < navElemArr.length; i++) {
  navElemArr[i].addEventListener("click", function () {
    elemToggleFunc(navbar);
    elemToggleFunc(overlay);
  });
}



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
    proprietor: "प्रोपाइटर", officeContact: "कार्यालय सम्पर्क", contactInfo: "सम्पर्क विवरण",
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
    rights: "सर्वाधिकार सुरक्षित"
  },
  en: {
    priorityPhone: "Proprietor phone", shortAddress: "Ward 3, Kankai Municipality, Surunga Bazaar",
    callNow: "Call Now", brandName: "Land and Housing", brandFull: "Sabitra and Dhanapati Land and Housing",
    navHome: "Home", navAbout: "About", navServices: "Services", navListings: "Land & Houses", navContact: "Contact",
    call: "Call", menu: "Menu", heroKicker: "Kankai Municipality, Surunga",
    heroTitle: "Trusted land and housing solutions", heroText: "Find the right property with clear prices, local knowledge, and dependable guidance.",
    viewListings: "View Land & Houses", trustTitle: "Reliable Service", trustText: "Across Kankai",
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
    proprietor: "Proprietor", officeContact: "Office Contact", contactInfo: "Contact Information",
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
    rights: "All rights reserved"
  }
};

const langToggle = document.querySelector("[data-lang-toggle]");

function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelector("[data-lang-ne]").classList.toggle("active", language === "ne");
  document.querySelector("[data-lang-en]").classList.toggle("active", language === "en");
  localStorage.setItem("sd-language", language);
}

langToggle.addEventListener("click", function () {
  setLanguage(document.documentElement.lang === "ne" ? "en" : "ne");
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
  propertyCards.forEach(function (card) {
    const typeMatch = type === "all" || card.dataset.propertyType === type;
    const locationMatch = location === "all" || card.dataset.propertyLocation === location;
    card.classList.toggle("is-hidden", !(typeMatch && locationMatch));
  });
  document.getElementById("property").scrollIntoView({ behavior: "smooth" });
});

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
  window.open("https://wa.me/9779814860470?text=" + encodeURIComponent(message), "_blank", "noopener");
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