import type { ChatAnswer, ChatLang, QuickReply } from "@/types/chat";

const email = "kakadikroproduct@gmail.com";

const emailLink = { href: `mailto:${email}`, label: email };
const contactLinkEn = { href: "/contactUs", label: "Contact us" };
const contactLinkHi = { href: "/contactUs", label: "संपर्क करें" };
const contactLinkGu = { href: "/contactUs", label: "સંપર્ક કરો" };
const trackLinkEn = { href: "/trackOrder", label: "Track Order" };
const trackLinkHi = { href: "/trackOrder", label: "ऑर्डर ट्रैक करें" };
const trackLinkGu = { href: "/trackOrder", label: "ઓર્ડર ટ્રેક કરો" };
const productsLinkEn = { href: "/products", label: "View products" };
const productsLinkHi = { href: "/products", label: "प्रोडक्ट देखें" };
const productsLinkGu = { href: "/products", label: "પ્રોડક્ટ જુઓ" };
const crossLifeEn = { href: "/products?type=CROSSLIFE", label: "Cross Life foods and spices" };
const crossLifeHi = { href: "/products?type=CROSSLIFE", label: "क्रॉस लाइफ फूड्स और मसाले" };
const crossLifeGu = { href: "/products?type=CROSSLIFE", label: "ક્રોસ લાઇફ ફૂડ્સ અને મસાલા" };
const crossLineEn = { href: "/products?type=CROSSLINE", label: "Cross Line agri equipment" };
const crossLineHi = { href: "/products?type=CROSSLINE", label: "क्रॉस लाइन एग्री उपकरण" };
const crossLineGu = { href: "/products?type=CROSSLINE", label: "ક્રોસ લાઇન એગ્રી સાધનો" };

export const languagePrompt =
  "Please choose your language / कृपया भाषा चुनें / કૃપા કરીને ભાષા પસંદ કરો";

export const languageReplies: QuickReply[] = [
  { id: "lang-hi", label: "हिंदी", kind: "language", lang: "hi" },
  { id: "lang-gu", label: "ગુજરાતી", kind: "language", lang: "gu" },
  { id: "lang-en", label: "English", kind: "language", lang: "en" },
];

export const languageLabels: Record<ChatLang, string> = {
  en: "English",
  hi: "हिंदी",
  gu: "ગુજરાતી",
};

type LocaleCopy = {
  greeting: string;
  languageSelected: string;
  pickLanguageFirst: string;
  askAnything: string;
  changeLanguage: string;
  quickReplies: QuickReply[];
  answers: Record<AnswerId, ChatAnswer>;
};

const answerIds = [
  "products",
  "natural",
  "storage",
  "deliveryArea",
  "deliveryTime",
  "shippingCharge",
  "payment",
  "account",
  "order",
  "cancel",
  "address",
  "refund",
  "bulk",
  "contact",
  "price",
  "greetingReply",
  "thanks",
  "bye",
  "fallback",
] as const;

export type AnswerId = (typeof answerIds)[number];

const enAnswers: Record<AnswerId, ChatAnswer> = {
  products: {
    text: "Kaka Dikro has two lines. Cross Life is foods and spices, and Cross Line is agri equipment such as torches and water pumps.",
    links: [crossLifeEn, crossLineEn],
  },
  natural: {
    text: "Spices are sourced from farms in India and are free of preservatives, artificial colors, and additives.",
  },
  storage: {
    text: "Keep them in an airtight container, away from sunlight, heat, and moisture.",
  },
  deliveryArea: {
    text: "We deliver across Gujarat and all of India.",
  },
  deliveryTime: {
    text: "Delivery usually takes 3–5 business days in Gujarat and 5–7 days in other states. An exact date for a PIN code is not available.",
  },
  shippingCharge: {
    text: "The shipping charge is not published. The cart total shown at checkout is the product total.",
  },
  payment: {
    text: "You can pay online with UPI, card, or netbanking, or choose cash on delivery. Login is required to buy.",
  },
  account: {
    text: "Yes, you need an account to add to the cart and check out. Track Order can be opened from the link below.",
    links: [trackLinkEn],
  },
  order: {
    text: "Open Track Order and enter your order id. Statuses are pending, confirmed, dispatched, delivered, or cancelled, and after dispatch the page shows a courier name and tracking ID only if the order has them.",
    links: [trackLinkEn],
  },
  cancel: {
    text: "Yes, you can cancel only while the order is pending or confirmed, from Track Order. After dispatch, cancellation is not available.",
    links: [trackLinkEn],
  },
  address: {
    text: "Yes, you can change the address only while the order is pending or confirmed, on Track Order.",
    links: [trackLinkEn],
  },
  refund: {
    text: "A return or refund policy is not published. Please email kakadikroproduct@gmail.com.",
    links: [emailLink],
  },
  bulk: {
    text: "Yes, we take bulk orders for restaurants, shops, and wholesalers. Pricing is not listed, so please email kakadikroproduct@gmail.com or use the contact page.",
    links: [emailLink, contactLinkEn],
  },
  contact: {
    text: "Email kakadikroproduct@gmail.com. Our address is Parvat Patiya, Surat, 395010, Gujarat.",
    links: [emailLink, contactLinkEn],
  },
  price: {
    text: "Prices and stock are on each product page and are not available in chat.",
    links: [productsLinkEn],
  },
  greetingReply: {
    text: "Hello. I can help with products, delivery, payment, tracking, and contact.",
  },
  thanks: {
    text: "You are welcome. I can help with products, delivery, payment, tracking, and contact.",
  },
  bye: {
    text: "Goodbye. Open the chat again anytime for products, delivery, payment, tracking, or contact.",
  },
  fallback: {
    text: "That detail is not on the website. Email kakadikroproduct@gmail.com or visit the contact page.",
    links: [emailLink, contactLinkEn],
  },
};

const hiAnswers: Record<AnswerId, ChatAnswer> = {
  products: {
    text: "काका दिकरो की दो लाइनें हैं। क्रॉस लाइफ में फूड्स और मसाले हैं, और क्रॉस लाइन में एग्री उपकरण जैसे टॉर्च और वॉटर पंप हैं।",
    links: [crossLifeHi, crossLineHi],
  },
  natural: {
    text: "मसाले भारत के खेतों से आते हैं और इनमें प्रिजर्वेटिव, कृत्रिम रंग या एडिटिव नहीं होते।",
  },
  storage: {
    text: "इन्हें एयरटाइट डिब्बे में रखें, धूप, गर्मी और नमी से दूर।",
  },
  deliveryArea: {
    text: "हम पूरे गुजरात और पूरे भारत में डिलीवरी करते हैं।",
  },
  deliveryTime: {
    text: "गुजरात में डिलीवरी आमतौर पर 3–5 कामकाजी दिन और अन्य राज्यों में 5–7 दिन लगती है। पिन कोड के लिए सटीक तारीख उपलब्ध नहीं है।",
  },
  shippingCharge: {
    text: "शिपिंग शुल्क प्रकाशित नहीं है। चेकआउट पर दिखाया गया कुल राशि प्रोडक्ट का टोटल है।",
  },
  payment: {
    text: "आप ऑनलाइन UPI, कार्ड या नेट बैंकिंग से पेमेंट कर सकते हैं, या कैश ऑन डिलीवरी चुन सकते हैं। खरीदने के लिए लॉगिन ज़रूरी है।",
  },
  account: {
    text: "हाँ, कार्ट में जोड़ने और चेकआउट के लिए अकाउंट चाहिए। नीचे दिए लिंक से ऑर्डर ट्रैक कर सकते हैं।",
    links: [trackLinkHi],
  },
  order: {
    text: "ट्रैक ऑर्डर खोलें और अपना ऑर्डर आईडी डालें। स्टेटस पेंडिंग, कन्फर्म्ड, डिस्पैच्ड, डिलीवर्ड या कैंसल्ड हो सकता है। डिस्पैच के बाद कूरियर नाम और ट्रैकिंग आईडी तभी दिखती है जब ऑर्डर में हो।",
    links: [trackLinkHi],
  },
  cancel: {
    text: "हाँ, ऑर्डर पेंडिंग या कन्फर्म्ड होने तक ट्रैक ऑर्डर से कैंसल कर सकते हैं। डिस्पैच के बाद कैंसलेशन उपलब्ध नहीं है।",
    links: [trackLinkHi],
  },
  address: {
    text: "हाँ, पता सिर्फ तभी बदल सकते हैं जब ऑर्डर पेंडिंग या कन्फर्म्ड हो, ट्रैक ऑर्डर पर।",
    links: [trackLinkHi],
  },
  refund: {
    text: "रिटर्न या रिफंड नीति प्रकाशित नहीं है। कृपया kakadikroproduct@gmail.com पर ईमेल करें।",
    links: [emailLink],
  },
  bulk: {
    text: "हाँ, रेस्तरां, दुकानों और थोक विक्रेताओं के लिए बल्क ऑर्डर लेते हैं। कीमत सूचीबद्ध नहीं है, इसलिए ईमेल करें या संपर्क पेज उपयोग करें।",
    links: [emailLink, contactLinkHi],
  },
  contact: {
    text: "ईमेल: kakadikroproduct@gmail.com। पता: परवत पटिया, सूरत, 395010, गुजरात।",
    links: [emailLink, contactLinkHi],
  },
  price: {
    text: "कीमत और स्टॉक हर प्रोडक्ट पेज पर हैं; चैट में उपलब्ध नहीं हैं।",
    links: [productsLinkHi],
  },
  greetingReply: {
    text: "नमस्ते। मैं प्रोडक्ट, डिलीवरी, पेमेंट, ट्रैकिंग और संपर्क में मदद कर सकता हूँ।",
  },
  thanks: {
    text: "आपका स्वागत है। प्रोडक्ट, डिलीवरी, पेमेंट, ट्रैकिंग और संपर्क में मदद कर सकता हूँ।",
  },
  bye: {
    text: "अलविदा। प्रोडक्ट, डिलीवरी, पेमेंट, ट्रैकिंग या संपर्क के लिए कभी भी चैट खोलें।",
  },
  fallback: {
    text: "यह जानकारी वेबसाइट पर नहीं है। kakadikroproduct@gmail.com पर ईमेल करें या संपर्क पेज देखें।",
    links: [emailLink, contactLinkHi],
  },
};

const guAnswers: Record<AnswerId, ChatAnswer> = {
  products: {
    text: "કાકા દિકરોની બે લાઇન છે. ક્રોસ લાઇફમાં ફૂડ્સ અને મસાલા છે, અને ક્રોસ લાઇનમાં એગ્રી સાધનો જેમ કે ટોર્ચ અને વોટર પંપ છે.",
    links: [crossLifeGu, crossLineGu],
  },
  natural: {
    text: "મસાલા ભારતના ખેતરોમાંથી આવે છે અને તેમાં પ્રિઝર્વેટિવ, કૃત્રિમ રંગ કે એડિટિવ નથી.",
  },
  storage: {
    text: "તેમને એરટાઇટ ડબ્બામાં રાખો, સૂર્યપ્રકાશ, ગરમી અને ભેજથી દૂર.",
  },
  deliveryArea: {
    text: "અમે આખા ગુજરાત અને આખા ભારતમાં ડિલિવરી કરીએ છીએ.",
  },
  deliveryTime: {
    text: "ગુજરાતમાં ડિલિવરી સામાન્ય રીતે 3–5 કામકાજી દિવસ અને અન્ય રાજ્યોમાં 5–7 દિવસ લે છે. પિન કોડ માટે ચોક્કસ તારીખ ઉપલબ્ધ નથી.",
  },
  shippingCharge: {
    text: "શિપિંગ ચાર્જ પ્રકાશિત નથી. ચેકઆઉટ પર બતાવેલ કુલ રકમ પ્રોડક્ટનું ટોટલ છે.",
  },
  payment: {
    text: "તમે ઓનલાઇન UPI, કાર્ડ અથવા નેટ બેન્કિંગથી પેમેન્ટ કરી શકો છો, અથવા કેશ ઓન ડિલિવરી પસંદ કરી શકો છો. ખરીદવા માટે લૉગિન જરૂરી છે.",
  },
  account: {
    text: "હા, કાર્ટમાં ઉમેરવા અને ચેકઆઉટ માટે એકાઉન્ટ જોઈએ. નીચેની લિંકથી ઓર્ડર ટ્રેક કરી શકો છો.",
    links: [trackLinkGu],
  },
  order: {
    text: "ટ્રેક ઓર્ડર ખોલો અને તમારો ઓર્ડર આઈડી નાખો. સ્ટેટસ પેન્ડિંગ, કન્ફર્મ્ડ, ડિસ્પેચ્ડ, ડિલિવર્ડ અથવા કેન્સલ્ડ હોઈ શકે. ડિસ્પેચ પછી કુરિયર નામ અને ટ્રેકિંગ આઈડી ત્યારે જ દેખાય જ્યારે ઓર્ડરમાં હોય.",
    links: [trackLinkGu],
  },
  cancel: {
    text: "હા, ઓર્ડર પેન્ડિંગ અથવા કન્ફર્મ્ડ હોય ત્યાં સુધી ટ્રેક ઓર્ડરથી કેન્સલ કરી શકો છો. ડિસ્પેચ પછી કેન્સલેશન ઉપલબ્ધ નથી.",
    links: [trackLinkGu],
  },
  address: {
    text: "હા, સરનામું ફક્ત ત્યારે જ બદલી શકો છો જ્યારે ઓર્ડર પેન્ડિંગ અથવા કન્ફર્મ્ડ હોય, ટ્રેક ઓર્ડર પર.",
    links: [trackLinkGu],
  },
  refund: {
    text: "રિટર્ન અથવા રિફંડ નીતિ પ્રકાશિત નથી. કૃપા કરીને kakadikroproduct@gmail.com પર ઈમેલ કરો.",
    links: [emailLink],
  },
  bulk: {
    text: "હા, રેસ્ટોરન્ટ, દુકાનો અને હોલસેલર્સ માટે બલ્ક ઓર્ડર લઈએ છીએ. કિંમત યાદીમાં નથી, તેથી ઈમેલ કરો અથવા સંપર્ક પેજ વાપરો.",
    links: [emailLink, contactLinkGu],
  },
  contact: {
    text: "ઈમેલ: kakadikroproduct@gmail.com. સરનામું: પરવત પટિયા, સુરત, 395010, ગુજરાત.",
    links: [emailLink, contactLinkGu],
  },
  price: {
    text: "કિંમત અને સ્ટોક દરેક પ્રોડક્ટ પેજ પર છે; ચેટમાં ઉપલબ્ધ નથી.",
    links: [productsLinkGu],
  },
  greetingReply: {
    text: "નમસ્તે. હું પ્રોડક્ટ, ડિલિવરી, પેમેન્ટ, ટ્રેકિંગ અને સંપર્કમાં મદદ કરી શકું છું.",
  },
  thanks: {
    text: "આપનું સ્વાગત છે. પ્રોડક્ટ, ડિલિવરી, પેમેન્ટ, ટ્રેકિંગ અને સંપર્કમાં મદદ કરી શકું છું.",
  },
  bye: {
    text: "આવજો. પ્રોડક્ટ, ડિલિવરી, પેમેન્ટ, ટ્રેકિંગ અથવા સંપર્ક માટે ફરી ચેટ ખોલો.",
  },
  fallback: {
    text: "આ વિગત વેબસાઇટ પર નથી. kakadikroproduct@gmail.com પર ઈમેલ કરો અથવા સંપર્ક પેજ જુઓ.",
    links: [emailLink, contactLinkGu],
  },
};

export const locales: Record<ChatLang, LocaleCopy> = {
  en: {
    greeting: "Hi, I can help with products, orders, and tracking. What do you need?",
    languageSelected: "Got it — we'll chat in English. Pick a topic below or type your question.",
    pickLanguageFirst: "Please choose a language first using the buttons below.",
    askAnything: "Ask us anything",
    changeLanguage: "Change language",
    quickReplies: [
      { id: "products", label: "Products", kind: "topic", prompt: "What do you sell?" },
      { id: "orders", label: "Orders", kind: "topic", prompt: "How can I pay?" },
      { id: "track", label: "Order status", kind: "topic", prompt: "Where is my order?" },
      { id: "delivery", label: "Delivery", kind: "topic", prompt: "Where do you deliver?" },
      { id: "contact", label: "Contact", kind: "topic", prompt: "How do I contact you?" },
      { id: "change-lang", label: "Change language", kind: "action", action: "change-language" },
    ],
    answers: enAnswers,
  },
  hi: {
    greeting: "नमस्ते, मैं प्रोडक्ट, ऑर्डर और ट्रैकिंग में मदद कर सकता हूँ। आपको क्या चाहिए?",
    languageSelected: "ठीक है — हम हिंदी में बात करेंगे। नीचे विषय चुनें या अपना सवाल लिखें।",
    pickLanguageFirst: "कृपया पहले नीचे दिए बटन से भाषा चुनें।",
    askAnything: "कुछ भी पूछें",
    changeLanguage: "भाषा बदलें",
    quickReplies: [
      { id: "products", label: "प्रोडक्ट", kind: "topic", prompt: "What do you sell?" },
      { id: "orders", label: "ऑर्डर", kind: "topic", prompt: "How can I pay?" },
      { id: "track", label: "ऑर्डर स्टेटस", kind: "topic", prompt: "Where is my order?" },
      { id: "delivery", label: "डिलीवरी", kind: "topic", prompt: "Where do you deliver?" },
      { id: "contact", label: "संपर्क", kind: "topic", prompt: "How do I contact you?" },
      { id: "change-lang", label: "भाषा बदलें", kind: "action", action: "change-language" },
    ],
    answers: hiAnswers,
  },
  gu: {
    greeting: "નમસ્તે, હું પ્રોડક્ટ, ઓર્ડર અને ટ્રેકિંગમાં મદદ કરી શકું છું. તમને શું જોઈએ છે?",
    languageSelected: "બરાબર — અમે ગુજરાતીમાં વાત કરીશું. નીચે વિષય પસંદ કરો અથવા તમારો પ્રશ્ન લખો.",
    pickLanguageFirst: "કૃપા કરીને પહેલા નીચેના બટનથી ભાષા પસંદ કરો.",
    askAnything: "કંઈ પણ પૂછો",
    changeLanguage: "ભાષા બદલો",
    quickReplies: [
      { id: "products", label: "પ્રોડક્ટ", kind: "topic", prompt: "What do you sell?" },
      { id: "orders", label: "ઓર્ડર", kind: "topic", prompt: "How can I pay?" },
      { id: "track", label: "ઓર્ડર સ્ટેટસ", kind: "topic", prompt: "Where is my order?" },
      { id: "delivery", label: "ડિલિવરી", kind: "topic", prompt: "Where do you deliver?" },
      { id: "contact", label: "સંપર્ક", kind: "topic", prompt: "How do I contact you?" },
      { id: "change-lang", label: "ભાષા બદલો", kind: "action", action: "change-language" },
    ],
    answers: guAnswers,
  },
};

export function getAnswer(id: AnswerId, lang: ChatLang): ChatAnswer {
  return locales[lang].answers[id];
}
