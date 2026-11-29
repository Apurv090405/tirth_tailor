// ─────────────────────────────────────────────────────────────
//  All shop details and text live here. Edit this file to update
//  the website — no code changes needed.
// ─────────────────────────────────────────────────────────────

export type Bi = { gu: string; en: string };

export const site = {
  name: { gu: "તીર્થ ટેલર", en: "Teerth Tailor" },
  tagline: { gu: "લેડીઝ ડ્રેસ સ્પેશિયાલિસ્ટ", en: "Ladies Dress Specialist" },
  owner: { gu: "પરેશ ચુડાસમા", en: "Paresh Chudasama" },
  city: { gu: "જામનગર, ગુજરાત", en: "Jamnagar, Gujarat" },

  phone: "9909515646",
  phoneIntl: "919909515646",
  phoneDisplay: "+91 99095 15646",

  address: {
    gu: "કનખરા સમાજ પાસે, ખોજા નાકા રોડ, ખંભાળિયા પોલીસ ગેટ શેરી, ખંભાળિયા ગેટ, જામનગર",
    en: "Nr. Knakhara Samaj, Khoja Naka Road, Khambhaliya Police Gate Street, Khambhaliya Gate, Jamnagar, Gujarat",
  },
  mapQuery: "Hanifbhai Hasanbhai Teli, Khoja Naka Road, Jamnagar, Gujarat",

  years: 26,
  customers: 5000,

  // 24h format. Sunday = half day (morning only).
  hours: {
    weekdays: [
      ["09:30", "13:00"],
      ["16:00", "21:00"],
    ] as [string, string][],
    sunday: [["09:30", "13:00"]] as [string, string][],
  },
  hoursText: {
    weekdays: { gu: "સોમ – શનિ: સવારે 9:30 – 1:00, સાંજે 4:00 – 9:00", en: "Mon – Sat: 9:30 AM – 1 PM, 4 PM – 9 PM" },
    sunday: { gu: "રવિવાર: સવારે 9:30 – 1:00 (અડધો દિવસ)", en: "Sunday: 9:30 AM – 1 PM (half day)" },
  },
};

export const telLink = `tel:+${site.phoneIntl}`;
export const waLink = (text = "નમસ્તે તીર્થ ટેલર, મારે સિલાઈ વિશે માહિતી જોઈએ છે. / Hello Teerth Tailor, I'd like to know about stitching.") =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

export const nav: { href: string; gu: string; en: string }[] = [
  { href: "/", gu: "હોમ", en: "Home" },
  { href: "/about/", gu: "અમારા વિશે", en: "About" },
  { href: "/services/", gu: "સેવાઓ", en: "Services" },
  { href: "/gallery/", gu: "ડિઝાઇન", en: "Gallery" },
  { href: "/measurement/", gu: "માપ", en: "Measurement" },
  { href: "/contact/", gu: "સંપર્ક", en: "Contact" },
];

export type ArtKind =
  | "blouse"
  | "choli"
  | "kurti"
  | "punjabi"
  | "anarkali"
  | "gown"
  | "lehenga"
  | "frock"
  | "alteration";

export type Service = {
  slug: string;
  art: ArtKind;
  palette: number;
  title: Bi;
  desc: Bi;
  points: Bi[];
};

export const services: Service[] = [
  {
    slug: "blouse",
    art: "blouse",
    palette: 0,
    title: { gu: "ડિઝાઇનર બ્લાઉઝ", en: "Designer Blouse" },
    desc: {
      gu: "સાદા રોજિંદા બ્લાઉઝથી લઈને ભારે બ્રાઇડલ બ્લાઉઝ સુધી — દરેક બ્લાઉઝ તમારા માપ પ્રમાણે પરફેક્ટ ફિટિંગમાં.",
      en: "From simple daily-wear to heavy bridal blouses — every blouse cut to your exact measurements.",
    },
    points: [
      { gu: "પેડેડ અને પ્રિન્સેસ કટ", en: "Padded & princess cut" },
      { gu: "ડીપ નેક, બોટ નેક, હાઇ નેક", en: "Deep, boat & high neck" },
      { gu: "ડોરી, લટકણ અને પાઇપિંગ", en: "Dori, latkan & piping" },
    ],
  },
  {
    slug: "chaniya-choli",
    art: "choli",
    palette: 3,
    title: { gu: "ચણિયા ચોળી", en: "Chaniya Choli" },
    desc: {
      gu: "નવરાત્રી અને લગ્નપ્રસંગ માટે ઘેરદાર ચણિયા અને સુંદર ચોળી — ગરબામાં ઘૂમવા માટે તૈયાર.",
      en: "Flared chaniya with a beautiful choli for Navratri and weddings — ready to twirl in garba.",
    },
    points: [
      { gu: "ઘેરદાર કળીવાળા ચણિયા", en: "Full-flare kali chaniya" },
      { gu: "કચ્છી અને આભલા વર્ક ફિનિશિંગ", en: "Kutchi & mirror-work finishing" },
      { gu: "નવરાત્રી સ્પેશિયલ", en: "Navratri special" },
    ],
  },
  {
    slug: "kurti",
    art: "kurti",
    palette: 1,
    title: { gu: "કુર્તી", en: "Kurti" },
    desc: {
      gu: "ઓફિસ, કોલેજ કે રોજિંદા ઉપયોગ માટે આરામદાયક અને સ્ટાઇલિશ કુર્તી.",
      en: "Comfortable, stylish kurtis for office, college and everyday wear.",
    },
    points: [
      { gu: "સ્ટ્રેટ, એ-લાઇન, ફ્રોક સ્ટાઇલ", en: "Straight, A-line, frock style" },
      { gu: "અલગ-અલગ નેક અને સ્લીવ ડિઝાઇન", en: "Many neck & sleeve designs" },
      { gu: "સાઇડ સ્લિટ અને પાઇપિંગ", en: "Side slits & piping" },
    ],
  },
  {
    slug: "punjabi-dress",
    art: "punjabi",
    palette: 2,
    title: { gu: "પંજાબી ડ્રેસ", en: "Punjabi Suit & Salwar" },
    desc: {
      gu: "સલવાર, પટિયાલા, પ્લાઝો કે ચૂડીદાર — તમને ગમે તે સ્ટાઇલમાં સંપૂર્ણ ડ્રેસ.",
      en: "Salwar, patiala, palazzo or churidar — a complete suit in the style you love.",
    },
    points: [
      { gu: "પટિયાલા અને ચૂડીદાર", en: "Patiala & churidar" },
      { gu: "પ્લાઝો અને સિગારેટ પેન્ટ", en: "Palazzo & cigarette pants" },
      { gu: "દુપટ્ટા ફિનિશિંગ", en: "Dupatta finishing" },
    ],
  },
  {
    slug: "anarkali",
    art: "anarkali",
    palette: 4,
    title: { gu: "અનારકલી", en: "Anarkali" },
    desc: {
      gu: "ઘણી કળીઓવાળો, લાંબો અને રાજવી દેખાવ આપતો અનારકલી ડ્રેસ.",
      en: "A long, many-panelled Anarkali with a royal, graceful flow.",
    },
    points: [
      { gu: "ફ્લોર લેન્થ ફ્લેર", en: "Floor-length flare" },
      { gu: "ફિટેડ બોડીસ", en: "Fitted bodice" },
      { gu: "પ્રસંગ માટે ખાસ", en: "Perfect for functions" },
    ],
  },
  {
    slug: "gown",
    art: "gown",
    palette: 5,
    title: { gu: "ગાઉન", en: "Gown" },
    desc: {
      gu: "રિસેપ્શન, પાર્ટી અને ખાસ પ્રસંગ માટે ઇન્ડો-વેસ્ટર્ન અને પાર્ટી ગાઉન.",
      en: "Indo-western and party gowns for receptions and special evenings.",
    },
    points: [
      { gu: "પાર્ટી અને રિસેપ્શન ગાઉન", en: "Party & reception gowns" },
      { gu: "ઇન્ડો-વેસ્ટર્ન સ્ટાઇલ", en: "Indo-western styles" },
      { gu: "લેયર્ડ ફ્લેર", en: "Layered flare" },
    ],
  },
  {
    slug: "lehenga",
    art: "lehenga",
    palette: 0,
    title: { gu: "બ્રાઇડલ લહેંગા", en: "Bridal Lehenga" },
    desc: {
      gu: "તમારા જીવનના સૌથી ખાસ દિવસ માટે — ખૂબ કાળજીથી તૈયાર કરેલો બ્રાઇડલ લહેંગા.",
      en: "For the most special day of your life — a bridal lehenga made with utmost care.",
    },
    points: [
      { gu: "ભારે વર્ક માટે મજબૂત સિલાઈ", en: "Strong stitching for heavy work" },
      { gu: "કેન-કેન અને ફ્લેર", en: "Can-can & flare" },
      { gu: "ટ્રાયલ સાથે ફિટિંગ", en: "Fitting with trials" },
    ],
  },
  {
    slug: "kids-frock",
    art: "frock",
    palette: 2,
    title: { gu: "બાળકોના ફ્રોક", en: "Kids' Frock" },
    desc: {
      gu: "નાની દીકરીઓ માટે ક્યૂટ ફ્રોક, ચણિયા ચોળી અને પાર્ટી ડ્રેસ.",
      en: "Cute frocks, chaniya cholis and party dresses for little girls.",
    },
    points: [
      { gu: "ફ્રિલ અને બો ડિઝાઇન", en: "Frills & bows" },
      { gu: "નાની ચણિયા ચોળી", en: "Mini chaniya choli" },
      { gu: "આરામદાયક ફિટ", en: "Comfortable fit" },
    ],
  },
  {
    slug: "alteration",
    art: "alteration",
    palette: 1,
    title: { gu: "અલ્ટરેશન અને ફોલ-પીકો", en: "Alteration & Fall-Pico" },
    desc: {
      gu: "ઢીલું-ટાઇટ કરવું, લંબાઈ ઓછી-વધારે કરવી, સાડીનો ફોલ-પીકો — બધું જ એક જગ્યાએ.",
      en: "Loosen, tighten, shorten or lengthen, plus saree fall-pico — all under one roof.",
    },
    points: [
      { gu: "ફિટિંગ સુધારો", en: "Fitting corrections" },
      { gu: "સાડી ફોલ-પીકો", en: "Saree fall & pico" },
      { gu: "ઝડપી કામ", en: "Quick turnaround" },
    ],
  },
];

export const processSteps: { title: Bi; desc: Bi }[] = [
  {
    title: { gu: "મુલાકાત લો", en: "Visit or WhatsApp" },
    desc: { gu: "દુકાને આવો અથવા WhatsApp પર તમારી ડિઝાઇન મોકલો.", en: "Walk in or send us your design on WhatsApp." },
  },
  {
    title: { gu: "ચોક્કસ માપ", en: "Precise Measurement" },
    desc: { gu: "અનુભવી હાથે તમારું ચોક્કસ માપ લેવામાં આવે છે.", en: "Experienced hands take your exact measurements." },
  },
  {
    title: { gu: "કાળજીથી સિલાઈ", en: "Careful Stitching" },
    desc: { gu: "દરેક ટાંકો ધ્યાનથી — ફિનિશિંગમાં કોઈ કચાશ નહીં.", en: "Every stitch with attention — no compromise on finish." },
  },
  {
    title: { gu: "ટ્રાયલ અને ડિલિવરી", en: "Trial & Delivery" },
    desc: { gu: "ટ્રાયલ કરો, જરૂરી ફેરફાર કરીએ અને સમયસર ડિલિવરી.", en: "Try it on, we fine-tune it, delivered on time." },
  },
];

export const whyUs: { title: Bi; desc: Bi; icon: string }[] = [
  { icon: "years", title: { gu: "26 વર્ષનો અનુભવ", en: "26 Years of Experience" }, desc: { gu: "જામનગરમાં પેઢી જેવો ભરોસો.", en: "A name Jamnagar has trusted for decades." } },
  { icon: "fit", title: { gu: "પરફેક્ટ ફિટિંગ", en: "Perfect Fitting" }, desc: { gu: "તમારા શરીરના માપ પ્રમાણે જ.", en: "Tailored to your body, not a size chart." } },
  { icon: "clock", title: { gu: "સમયસર ડિલિવરી", en: "On-Time Delivery" }, desc: { gu: "આપેલી તારીખે તમારો ડ્રેસ તૈયાર.", en: "Your outfit ready on the promised date." } },
  { icon: "spark", title: { gu: "નવી ડિઝાઇન", en: "Latest Designs" }, desc: { gu: "ટ્રેન્ડ પ્રમાણે નવી નેક અને સ્લીવ ડિઝાઇન.", en: "Trending necklines and sleeve styles." } },
  { icon: "rupee", title: { gu: "વાજબી ભાવ", en: "Affordable Rates" }, desc: { gu: "ઉત્તમ કામ, પોસાય તેવા ભાવે.", en: "Quality work at prices that feel fair." } },
  { icon: "heart", title: { gu: "ફક્ત લેડીઝ માટે", en: "Only for Ladies" }, desc: { gu: "મહિલાઓના ડ્રેસના સ્પેશિયાલિસ્ટ.", en: "Specialists in ladies' wear only." } },
];

// ⚠️ SAMPLE reviews — please replace with real customer reviews before going live.
export const testimonials: { name: Bi; text: Bi }[] = [
  {
    name: { gu: "ગ્રાહક ૧", en: "Customer 1" },
    text: {
      gu: "મારા લગ્નનો બ્લાઉઝ એકદમ પરફેક્ટ ફિટિંગમાં બન્યો. ખૂબ ખૂબ આભાર!",
      en: "My wedding blouse fit perfectly. Thank you so much!",
    },
  },
  {
    name: { gu: "ગ્રાહક ૨", en: "Customer 2" },
    text: {
      gu: "નવરાત્રીની ચણિયા ચોળી સમયસર અને સુંદર બની. દર વર્ષે અહીંથી જ સિવડાવું છું.",
      en: "My Navratri chaniya choli was on time and beautiful. I get it stitched here every year.",
    },
  },
  {
    name: { gu: "ગ્રાહક ૩", en: "Customer 3" },
    text: {
      gu: "વાજબી ભાવ અને ઉત્તમ ફિનિશિંગ. પરેશભાઈ દરેક વિગત ધ્યાનથી સમજે છે.",
      en: "Fair prices and excellent finishing. Pareshbhai understands every detail.",
    },
  },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: { gu: "સિલાઈનો ભાવ શું છે?", en: "What are your stitching charges?" },
    a: {
      gu: "ભાવ ડિઝાઇન અને કામ પ્રમાણે હોય છે. અમારા ભાવ વાજબી છે — ચોક્કસ ભાવ માટે ફોન અથવા WhatsApp કરો.",
      en: "Charges depend on the design and work. Our rates are affordable — call or WhatsApp us for an exact quote.",
    },
  },
  {
    q: { gu: "ડ્રેસ કેટલા દિવસમાં તૈયાર થાય?", en: "How long does stitching take?" },
    a: {
      gu: "કામ પ્રમાણે સમય લાગે છે. ઓર્ડર લેતી વખતે જ ડિલિવરીની તારીખ જણાવીએ છીએ. અર્જન્ટ કામ માટે પૂછો.",
      en: "It depends on the work. We give you a delivery date when taking the order. Ask us for urgent orders.",
    },
  },
  {
    q: { gu: "શું માપ આપવા દુકાને આવવું જરૂરી છે?", en: "Do I need to visit for measurements?" },
    a: {
      gu: "દુકાને આવવું શ્રેષ્ઠ છે, પણ તમે અમારી માપ માર્ગદર્શિકા વડે ઘરે માપ લઈ WhatsApp પર મોકલી શકો છો, અથવા માપનો જૂનો ડ્રેસ આપી શકો છો.",
      en: "Visiting is best, but you can measure at home with our guide and send it on WhatsApp, or give us a well-fitting garment.",
    },
  },
  {
    q: { gu: "દુકાનનો સમય શું છે?", en: "What are your shop timings?" },
    a: {
      gu: "સોમથી શનિ: સવારે 9:30 – 1:00 અને સાંજે 4:00 – 9:00. રવિવારે અડધો દિવસ: સવારે 9:30 – 1:00.",
      en: "Mon–Sat: 9:30 AM – 1 PM and 4 PM – 9 PM. Sunday half day: 9:30 AM – 1 PM.",
    },
  },
  {
    q: { gu: "ફિટિંગમાં ફેરફાર થઈ શકે?", en: "Can you adjust the fitting after trial?" },
    a: {
      gu: "હા, ટ્રાયલ પછી જરૂરી ફેરફાર કરીને જ ડ્રેસ આપીએ છીએ.",
      en: "Yes, after the trial we make the needed adjustments before delivery.",
    },
  },
];

export const marqueeItems: Bi[] = [
  { gu: "બ્લાઉઝ", en: "Blouse" },
  { gu: "ચણિયા ચોળી", en: "Chaniya Choli" },
  { gu: "કુર્તી", en: "Kurti" },
  { gu: "પંજાબી ડ્રેસ", en: "Punjabi Suit" },
  { gu: "અનારકલી", en: "Anarkali" },
  { gu: "ગાઉન", en: "Gown" },
  { gu: "લહેંગા", en: "Lehenga" },
  { gu: "ફ્રોક", en: "Frock" },
  { gu: "ફોલ-પીકો", en: "Fall-Pico" },
];

export type GalleryItem = { art: ArtKind; palette: number; title: Bi; category: string; image?: string };

// To use real photos: put files in /public/images and add `image: "/images/your-photo.jpg"`.
export const galleryCategories: { key: string; label: Bi }[] = [
  { key: "all", label: { gu: "બધું", en: "All" } },
  { key: "blouse", label: { gu: "બ્લાઉઝ", en: "Blouse" } },
  { key: "choli", label: { gu: "ચણિયા ચોળી", en: "Chaniya Choli" } },
  { key: "bridal", label: { gu: "બ્રાઇડલ", en: "Bridal" } },
  { key: "daily", label: { gu: "કુર્તી / ડ્રેસ", en: "Kurti / Suit" } },
  { key: "kids", label: { gu: "બાળકો", en: "Kids" } },
];

export const gallery: GalleryItem[] = [
  { art: "blouse", palette: 0, category: "blouse", title: { gu: "બ્રાઇડલ બ્લાઉઝ", en: "Bridal Blouse" } },
  { art: "choli", palette: 3, category: "choli", title: { gu: "નવરાત્રી ચણિયા ચોળી", en: "Navratri Chaniya Choli" } },
  { art: "lehenga", palette: 0, category: "bridal", title: { gu: "લાલ બ્રાઇડલ લહેંગા", en: "Red Bridal Lehenga" } },
  { art: "kurti", palette: 1, category: "daily", title: { gu: "ઓફિસ કુર્તી", en: "Office Kurti" } },
  { art: "anarkali", palette: 4, category: "daily", title: { gu: "રોયલ અનારકલી", en: "Royal Anarkali" } },
  { art: "frock", palette: 2, category: "kids", title: { gu: "પાર્ટી ફ્રોક", en: "Party Frock" } },
  { art: "blouse", palette: 1, category: "blouse", title: { gu: "પેડેડ બ્લાઉઝ", en: "Padded Blouse" } },
  { art: "gown", palette: 5, category: "bridal", title: { gu: "રિસેપ્શન ગાઉન", en: "Reception Gown" } },
  { art: "choli", palette: 1, category: "choli", title: { gu: "કચ્છી ચણિયા ચોળી", en: "Kutchi Chaniya Choli" } },
  { art: "punjabi", palette: 2, category: "daily", title: { gu: "પટિયાલા સૂટ", en: "Patiala Suit" } },
  { art: "lehenga", palette: 4, category: "bridal", title: { gu: "સગાઈ લહેંગા", en: "Engagement Lehenga" } },
  { art: "frock", palette: 3, category: "kids", title: { gu: "નાની ચણિયા ચોળી", en: "Mini Chaniya Choli" } },
  { art: "blouse", palette: 5, category: "blouse", title: { gu: "બોટ નેક બ્લાઉઝ", en: "Boat Neck Blouse" } },
  { art: "kurti", palette: 3, category: "daily", title: { gu: "કોલેજ કુર્તી", en: "College Kurti" } },
  { art: "choli", palette: 0, category: "choli", title: { gu: "ગરબા સ્પેશિયલ", en: "Garba Special" } },
  { art: "gown", palette: 1, category: "bridal", title: { gu: "ઇન્ડો-વેસ્ટર્ન ગાઉન", en: "Indo-western Gown" } },
];

export const measurements: { key: string; label: Bi; hint: Bi }[] = [
  { key: "bust", label: { gu: "છાતી", en: "Bust" }, hint: { gu: "છાતીના સૌથી પહોળા ભાગ પર, ટેપ સીધી રાખો.", en: "Around the fullest part, tape level." } },
  { key: "underbust", label: { gu: "છાતી નીચે", en: "Under Bust" }, hint: { gu: "છાતીની બરાબર નીચે ગોળ માપ.", en: "Just below the bust, all around." } },
  { key: "waist", label: { gu: "કમર", en: "Waist" }, hint: { gu: "કમરના સૌથી પાતળા ભાગ પર.", en: "Around the narrowest part of the waist." } },
  { key: "hip", label: { gu: "હિપ", en: "Hip" }, hint: { gu: "હિપના સૌથી પહોળા ભાગ પર.", en: "Around the fullest part of the hips." } },
  { key: "shoulder", label: { gu: "ખભો", en: "Shoulder" }, hint: { gu: "એક ખભાના છેડાથી બીજા ખભાના છેડા સુધી પાછળથી.", en: "Across the back, shoulder tip to tip." } },
  { key: "armhole", label: { gu: "આર્મહોલ", en: "Armhole" }, hint: { gu: "ખભાથી બગલ સુધી ગોળ.", en: "Around the arm joint, over the shoulder." } },
  { key: "sleeveLength", label: { gu: "બાંયની લંબાઈ", en: "Sleeve Length" }, hint: { gu: "ખભાના છેડાથી જોઈતી લંબાઈ સુધી.", en: "Shoulder tip to desired length." } },
  { key: "sleeveRound", label: { gu: "બાંયનો ઘેર", en: "Sleeve Round" }, hint: { gu: "બાંય જ્યાં પૂરી થાય ત્યાં હાથનો ઘેર.", en: "Around the arm where the sleeve ends." } },
  { key: "frontNeck", label: { gu: "આગળનું ગળું", en: "Front Neck Depth" }, hint: { gu: "ખભાની લાઇનથી જોઈતા ગળાના ઊંડાણ સુધી.", en: "Shoulder line down to desired depth." } },
  { key: "backNeck", label: { gu: "પાછળનું ગળું", en: "Back Neck Depth" }, hint: { gu: "પાછળ ખભાની લાઇનથી ઊંડાણ સુધી.", en: "Back shoulder line to desired depth." } },
  { key: "blouseLength", label: { gu: "બ્લાઉઝ લંબાઈ", en: "Blouse Length" }, hint: { gu: "ખભાથી બ્લાઉઝ પૂરો થાય ત્યાં સુધી.", en: "Shoulder down to blouse end." } },
  { key: "topLength", label: { gu: "કુર્તી / ડ્રેસ લંબાઈ", en: "Kurti / Dress Length" }, hint: { gu: "ખભાથી જોઈતી લંબાઈ સુધી.", en: "Shoulder down to desired length." } },
  { key: "bottomLength", label: { gu: "નીચેની લંબાઈ", en: "Bottom Length" }, hint: { gu: "કમરથી પગની ઘૂંટી સુધી.", en: "Waist down to ankle." } },
];
