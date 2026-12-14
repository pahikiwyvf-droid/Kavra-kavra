import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Bell,
  Check,
  Globe2,
  Menu,
  QrCode,
  ShieldCheck,
  Smartphone,
  UtensilsCrossed,
  Wifi,
  X,
} from 'lucide-react';
import { KavraLogo } from './KavraLogo.tsx';
import { generateQrDataUrl, getHotelGuestUrl } from '../lib/qr.ts';
import type { LanguageCode, PlanName, PricingPlan } from '../types/kavra.ts';

interface MarketingSiteProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  onOpenGuestDemo: (slug?: string) => void;
  onOpenAuth: (mode?: 'hotel' | 'super_admin' | 'register') => void;
}

const MARKETING_TEXT: Record<
  LanguageCode,
  {
    navPlatform: string;
    navDemo: string;
    navPricing: string;
    navAbout: string;
    navContact: string;
    navCta: string;
    kicker: string;
    heroTitle: string;
    heroDesc: string;
    ctaStart: string;
    ctaExplore: string;
    openLiveDemo: string;
    phoneTabConcierge: string;
    phoneTabWifi: string;
    phoneTabDining: string;
    phoneCardWifi: string;
    phoneCardWifiSub: string;
    phoneCardService: string;
    phoneCardServiceSub: string;
    phoneCardMenu: string;
    phoneCardMenuSub: string;
    phoneCardLangSub: string;
    phoneNetworkLabel: string;
    phoneKeyLabel: string;
    proof1: string;
    proof2Val: string;
    proof2: string;
    proof3: string;
    proof4: string;
    qrKicker: string;
    qrTitle: string;
    qrDesc: string;
    launchRoyal: string;
    openAdmin: string;
    liveDemoLabel: string;
    liveDemoDesc: string;
    archKicker: string;
    archTitle: string;
    archCards: Array<{ step: string; title: string; desc: string }>;
    aboutKicker: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    aboutFeat1: string;
    aboutFeat1Sub: string;
    aboutFeat2: string;
    aboutFeat2Sub: string;
    pricingKicker: string;
    pricingTitle: string;
    pricingSub: string;
    perMonth: string;
    capacityLabel: string;
    qrLabel: string;
    langLabel: string;
    requestPlanPrefix: string;
    requestPlanSuffix: string;
    contactKicker: string;
    contactTitle: string;
    contactDesc: string;
    contactTrust1: string;
    contactTrust2: string;
    inquiryOk: string;
    inquiryErrRequired: string;
    formHotelLabel: string;
    formHotelPlaceholder: string;
    formNameLabel: string;
    formNamePlaceholder: string;
    formEmailLabel: string;
    formPhoneLabel: string;
    formRoomsLabel: string;
    formPlanLabel: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    formSelfServeNote: string;
    submitInquiry: string;
    footerTagline: string;
    superAdminLink: string;
  }
> = {
  en: {
    navPlatform: 'Platform',
    navDemo: 'Guest Demo',
    navPricing: 'Pricing',
    navAbout: 'About',
    navContact: 'Contact',
    navCta: 'Hotel Portal',
    kicker: 'Smart Hospitality · Better Guest Experiences',
    heroTitle: 'The Smarter Way to Experience Hospitality.',
    heroDesc:
      'KAVRA equips hotels, riads, guesthouses, and resorts with scannable in-room QR guides, instant Wi-Fi connection, multilingual dining menus, and a unified operations dashboard.',
    ctaStart: 'Get Started',
    ctaExplore: 'Explore Platform',
    openLiveDemo: 'Open Live Guest Concierge',
    phoneTabConcierge: 'Concierge',
    phoneTabWifi: 'Wi-Fi',
    phoneTabDining: 'Dining',
    phoneCardWifi: 'Instant Wi-Fi',
    phoneCardWifiSub: '1-tap connect',
    phoneCardService: 'Room Service',
    phoneCardServiceSub: 'Towels & clean',
    phoneCardMenu: 'Le Jardin Menu',
    phoneCardMenuSub: 'Order to suite',
    phoneCardLangSub: 'Full RTL guide',
    phoneNetworkLabel: 'Network Name',
    phoneKeyLabel: 'Access Key',
    proof1: 'Routine front-desk phone inquiries',
    proof2Val: '3 Languages',
    proof2: 'English, French & Arabic with RTL',
    proof3: 'Instant QR guide with zero app install',
    proof4: 'Direct spa & in-room dining requests',
    qrKicker: 'Instant QR Concierge',
    qrTitle: 'One permanent QR code per property. Updated in real time from your desk.',
    qrDesc:
      'Place printed KAVRA plaques in suites, lobbies, or dining tables. Whenever you update your Wi-Fi password, seasonal menu, or breakfast hours, your hotel QR code keeps working without reprinting a single card.',
    launchRoyal: 'Launch Royal Palace Demo',
    openAdmin: 'Open Hotel Admin',
    liveDemoLabel: 'Live Scannable Demo · Marrakech',
    liveDemoDesc:
      'Scan with your smartphone camera or open directly to inspect the full guest concierge in English, French, and Arabic.',
    archKicker: 'Platform Architecture',
    archTitle: 'Built for guests on arrival, engineered for hospitality teams.',
    archCards: [
      {
        step: '01. Guest QR & Room Routing',
        title: 'Permanent Hotel Links & Per-Room QR Tags',
        desc: 'Generate downloadable PNG and print-ready QR plaques for your entire property or individual rooms so room service requests pre-fill the guest’s suite number automatically.',
      },
      {
        step: '02. Automatic Wi-Fi QR',
        title: 'One-Tap Password Copy & Camera Auto-Connect',
        desc: 'Update your SSID or password anytime in the dashboard and KAVRA immediately regenerates a scannable WPA/WPA2 Wi-Fi QR code ready to print or display on screen.',
      },
      {
        step: '03. Live Request Desk',
        title: 'Housekeeping & Concierge',
        desc: 'Receive towel, pillow, cleaning, and maintenance tickets in real time and track status from New to Completed.',
      },
      {
        step: '04. Digital Restaurant',
        title: 'Visual Menu & Suite Ordering',
        desc: 'Showcase categorized culinary dishes with pricing, photography, and instant room tray submission.',
      },
      {
        step: '05. Multilingual RTL',
        title: 'English, French & Arabic',
        desc: 'Seamless switching with native right-to-left typography so international travelers feel welcomed immediately.',
      },
    ],
    aboutKicker: 'About KAVRA',
    aboutTitle: 'Crafted for modern riads, independent hotels, and luxury resorts.',
    aboutP1:
      'Travelers shouldn’t have to download an app just to check breakfast hours, connect to Wi-Fi, or ask for fresh towels. KAVRA bridges warm human hospitality with calm, frictionless technology.',
    aboutP2:
      'Each property receives an isolated digital workspace, instant QR provisioning, structured feedback collection, and centralized team visibility—helping boutique owners and luxury operations deliver memorable stays from arrival to checkout.',
    aboutFeat1: 'Zero App Downloads',
    aboutFeat1Sub: 'Works natively in iOS & Android mobile browsers',
    aboutFeat2: 'Isolated Multi-Tenant Data',
    aboutFeat2Sub: 'Each property accesses strictly its own records',
    pricingKicker: 'Transparent Demo Plans',
    pricingTitle: 'Flexible plans built for every property size.',
    pricingSub:
      'Preview subscription tiers below. Plans can be customized live from the KAVRA Super Admin dashboard (no real payments are processed in this prototype).',
    perMonth: '/ month',
    capacityLabel: 'Capacity',
    qrLabel: 'QR Codes',
    langLabel: 'Languages',
    requestPlanPrefix: 'Request',
    requestPlanSuffix: 'Demo',
    contactKicker: 'Partner With KAVRA',
    contactTitle: 'Bring smart digital hospitality to your property.',
    contactDesc:
      'Submit your property details to request onboarding or create a new hotel workspace instantly in our self-serve portal.',
    contactTrust1: 'Dedicated multi-tenant isolation per hotel',
    contactTrust2: 'Ready-to-print QR plaques generated in seconds',
    inquiryOk:
      'Thank you. Your inquiry has been recorded and is now visible in the KAVRA Super Admin queue.',
    inquiryErrRequired: 'Please enter your hotel name, your name, and a valid work email.',
    formHotelLabel: 'Hotel or Riad Name *',
    formHotelPlaceholder: 'e.g. Riad Atlas Sanctuary',
    formNameLabel: 'Your Name *',
    formNamePlaceholder: 'Full name',
    formEmailLabel: 'Work Email *',
    formPhoneLabel: 'Phone / WhatsApp',
    formRoomsLabel: 'Number of Rooms',
    formPlanLabel: 'Interested Plan',
    formMessageLabel: 'Message',
    formMessagePlaceholder: 'Tell us about your guest experience goals...',
    formSelfServeNote: 'Or create a hotel workspace immediately via Hotel Portal.',
    submitInquiry: 'Submit Inquiry',
    footerTagline: 'Smart Hospitality. Better Guest Experiences.',
    superAdminLink: 'KAVRA Super Admin',
  },
  fr: {
    navPlatform: 'Plateforme',
    navDemo: 'Démo Client',
    navPricing: 'Tarifs',
    navAbout: 'À Propos',
    navContact: 'Contact',
    navCta: 'Portail Hôtel',
    kicker: 'Hospitalité Intelligente · Expérience Client Augmentée',
    heroTitle: 'L’Hospitalité Réinventée pour Vos Clients.',
    heroDesc:
      'KAVRA offre aux hôtels, riads et resorts des guides digitaux par QR code, une connexion Wi-Fi instantanée, des menus multilingues et un tableau de bord centralisé.',
    ctaStart: 'Commencer',
    ctaExplore: 'Explorer la Plateforme',
    openLiveDemo: 'Ouvrir la Conciergerie Live',
    phoneTabConcierge: 'Concierge',
    phoneTabWifi: 'Wi-Fi',
    phoneTabDining: 'Resto',
    phoneCardWifi: 'Wi-Fi Instantané',
    phoneCardWifiSub: 'Connexion 1 clic',
    phoneCardService: 'Room Service',
    phoneCardServiceSub: 'Serviettes & ménage',
    phoneCardMenu: 'Carte Le Jardin',
    phoneCardMenuSub: 'Commande en suite',
    phoneCardLangSub: 'Guide RTL complet',
    phoneNetworkLabel: 'Nom du réseau',
    phoneKeyLabel: 'Clé d’accès',
    proof1: 'Appels répétitifs à la réception',
    proof2Val: '3 Langues',
    proof2: 'Français, Anglais & Arabe (RTL)',
    proof3: 'Accès QR instantané sans application',
    proof4: 'Commandes spa & room service directes',
    qrKicker: 'Conciergerie QR Instantanée',
    qrTitle: 'Un QR code permanent par établissement. Mis à jour en temps réel.',
    qrDesc:
      'Placez vos plaques KAVRA dans les suites et à la réception. Modifiez le mot de passe Wi-Fi ou la carte du restaurant à tout moment sans jamais réimprimer vos codes QR.',
    launchRoyal: 'Lancer la Démo Royal Palace',
    openAdmin: 'Ouvrir Admin Hôtel',
    liveDemoLabel: 'Démo Scannable en Direct · Marrakech',
    liveDemoDesc:
      'Scannez avec votre smartphone ou ouvrez directement la conciergerie complète en français, anglais et arabe.',
    archKicker: 'Architecture Plateforme',
    archTitle: 'Pensé pour l’arrivée des voyageurs, conçu pour vos équipes.',
    archCards: [
      {
        step: '01. QR Code & Routage Chambre',
        title: 'Liens Permanents & Plaques QR par Chambre',
        desc: 'Générez des PNG téléchargeables et prêts à imprimer pour tout l’établissement ou par suite afin de pré-remplir le numéro de chambre.',
      },
      {
        step: '02. QR Wi-Fi Automatique',
        title: 'Copie en 1 Clic & Connexion Caméra',
        desc: 'Modifiez votre SSID ou mot de passe à tout moment et KAVRA régénère instantanément un QR code Wi-Fi WPA/WPA2 scannable.',
      },
      {
        step: '03. Bureau des Demandes',
        title: 'Étages & Conciergerie Live',
        desc: 'Recevez les demandes de serviettes, ménage et maintenance en temps réel avec suivi complet des statuts.',
      },
      {
        step: '04. Restaurant Digital',
        title: 'Menu Visuel & Commande en Suite',
        desc: 'Mettez en valeur vos plats par catégorie avec photos, tarifs et envoi direct au room service.',
      },
      {
        step: '05. Multilingue RTL',
        title: 'Français, Anglais & Arabe',
        desc: 'Bascule fluide incluant l’arabe natif de droite à gauche pour accueillir chaque voyageur.',
      },
    ],
    aboutKicker: 'À Propos de KAVRA',
    aboutTitle: 'Conçu pour les riads modernes, hôtels indépendants et resorts.',
    aboutP1:
      'Vos hôtes ne devraient pas télécharger une application juste pour connaître l’heure du petit-déjeuner, obtenir le Wi-Fi ou demander des serviettes. KAVRA allie accueil chaleureux et fluidité numérique.',
    aboutP2:
      'Chaque établissement dispose d’un espace isolé, de codes QR prêts à imprimer, d’avis structurés et d’une visibilité d’équipe centralisée.',
    aboutFeat1: 'Zéro Téléchargement',
    aboutFeat1Sub: 'Fonctionne directement sur iOS & Android',
    aboutFeat2: 'Données Multi-Tenant Isolées',
    aboutFeat2Sub: 'Chaque hôtel accède strictement à ses données',
    pricingKicker: 'Offres Démo Transparentes',
    pricingTitle: 'Des formules adaptées à chaque établissement.',
    pricingSub:
      'Aperçu des formules ci-dessous. Chaque offre est personnalisable depuis la console Super Admin KAVRA (aucun paiement réel n’est traité).',
    perMonth: '/ mois',
    capacityLabel: 'Capacité',
    qrLabel: 'Codes QR',
    langLabel: 'Langues',
    requestPlanPrefix: 'Tester l’offre',
    requestPlanSuffix: '',
    contactKicker: 'Rejoindre KAVRA',
    contactTitle: 'Digitalisez l’accueil de votre établissement.',
    contactDesc:
      'Envoyez les informations de votre hôtel pour planifier une démo ou créez votre espace immédiatement via le Portail Hôtel.',
    contactTrust1: 'Isolation multi-tenant dédiée par hôtel',
    contactTrust2: 'Plaques QR prêtes à imprimer en quelques secondes',
    inquiryOk:
      'Merci. Votre demande a bien été enregistrée et transmise à l’équipe Super Admin KAVRA.',
    inquiryErrRequired: 'Veuillez saisir le nom de l’hôtel, votre nom et un e-mail valide.',
    formHotelLabel: 'Nom de l’Hôtel ou Riad *',
    formHotelPlaceholder: 'ex. Riad Atlas Sanctuary',
    formNameLabel: 'Votre Nom *',
    formNamePlaceholder: 'Nom complet',
    formEmailLabel: 'E-mail Professionnel *',
    formPhoneLabel: 'Téléphone / WhatsApp',
    formRoomsLabel: 'Nombre de Chambres',
    formPlanLabel: 'Offre Souhaitée',
    formMessageLabel: 'Message',
    formMessagePlaceholder: 'Parlez-nous de vos objectifs d’expérience client...',
    formSelfServeNote: 'Ou créez votre espace hôtel immédiatement depuis le Portail Hôtel.',
    submitInquiry: 'Envoyer la Demande',
    footerTagline: 'Hospitalité Intelligente. Expérience Client Augmentée.',
    superAdminLink: 'KAVRA Super Admin',
  },
  ar: {
    navPlatform: 'المنصة',
    navDemo: 'تجربة النزيل',
    navPricing: 'الأسعار',
    navAbout: 'عن كافرا',
    navContact: 'تواصل معنا',
    navCta: 'بوابة الفندق',
    kicker: 'ضيافة ذكية · تجربة نزلاء أفضل',
    heroTitle: 'الطريقة الأذكى لتجربة الضيافة الفندقية.',
    heroDesc:
      'تمنح منصة KAVRA الفنادق والرياضات والمنتجعات دليلاً رقمياً عبر رمز QR، واتصالاً فورياً بالواي فاي، وقوائم طعام متعددة اللغات، ولوحة تحكم شاملة لإدارة الطلبات.',
    ctaStart: 'ابدأ الآن',
    ctaExplore: 'استكشف المنصة',
    openLiveDemo: 'افتح تجربة الكونسيرج المباشرة',
    phoneTabConcierge: 'الكونسيرج',
    phoneTabWifi: 'الواي فاي',
    phoneTabDining: 'المطعم',
    phoneCardWifi: 'واي فاي فوري',
    phoneCardWifiSub: 'اتصال بلمسة واحدة',
    phoneCardService: 'خدمة الغرف',
    phoneCardServiceSub: 'مناشف وتنظيف',
    phoneCardMenu: 'قائمة المطعم',
    phoneCardMenuSub: 'الطلب للغرفة',
    phoneCardLangSub: 'دعم كامل للعربية',
    phoneNetworkLabel: 'اسم الشبكة',
    phoneKeyLabel: 'كلمة المرور',
    proof1: 'انخفاض المكالمات الروتينية للاستقبال',
    proof2Val: '3 لغات',
    proof2: 'العربية (RTL) والفرنسية والإنجليزية',
    proof3: 'وصول فوري عبر QR بدون تحميل تطبيق',
    proof4: 'زيادة طلبات المطعم والسبا من الغرفة',
    qrKicker: 'كونسيرج QR الفوري',
    qrTitle: 'رمز QR دائم لكل فندق يتحدث تلقائياً من لوحة الإدارة.',
    qrDesc:
      'ضع بطاقات KAVRA داخل الغرف واللوبي. عند تعديل كلمة مرور الواي فاي أو قائمة المطعم أو مواعيد الإفطار، يبقى نفس الرمز يعمل فوراً دون إعادة طباعة.',
    launchRoyal: 'تشغيل نموذج فندق القصر الملكي',
    openAdmin: 'فتح لوحة إدارة الفندق',
    liveDemoLabel: 'نموذج حي قابل للمسح · مراكش',
    liveDemoDesc:
      'امسح الرمز بكاميرا هاتفك أو افتحه مباشرة لاستعراض دليل النزلاء الكامل بالعربية والفرنسية والإنجليزية.',
    archKicker: 'هندسة المنصة',
    archTitle: 'مصممة لراحة النزلاء عند الوصول، ومبنية لكفاءة فرق الفندق.',
    archCards: [
      {
        step: '01. رموز QR وتوجيه الغرف',
        title: 'روابط دائمة للفندق ورموز QR لكل غرفة',
        desc: 'أنشئ رموز QR جاهزة للطباعة والتحميل بصيغة PNG للفندق بالكامل أو لكل غرفة بحيث يظهر رقم الغرفة تلقائياً في الطلبات.',
      },
      {
        step: '02. رمز QR للواي فاي تلقائياً',
        title: 'نسخ كلمة المرور والاتصال بالكاميرا فوراً',
        desc: 'عند تغيير اسم الشبكة أو كلمة المرور في لوحة الإدارة، يتحدث رمز QR للواي فاي تلقائياً ليتمكن الضيوف من الاتصال فوراً.',
      },
      {
        step: '03. مكتب الطلبات المباشر',
        title: 'التدبير المنزلي والكونسيرج',
        desc: 'استقبل طلبات المناشف والوسائد والتنظيف والصيانة في الوقت الفعلي وتابع حالتها خطوة بخطوة.',
      },
      {
        step: '04. المطعم الرقمي',
        title: 'قائمة طعام مصورة وطلب مباشر للغرفة',
        desc: 'اعرض أطباق المطعم المصنفة مع الصور والأسعار وأتِح للنزلاء إرسال الطلبات مباشرة إلى المطبخ.',
      },
      {
        step: '05. تعدد اللغات واتجاه RTL',
        title: 'العربية والفرنسية والإنجليزية',
        desc: 'تبديل سلس بين اللغات مع دعم كامل للغة العربية من اليمين إلى اليسار ليشعر كل ضيف بالترحيب.',
      },
    ],
    aboutKicker: 'عن منصة KAVRA',
    aboutTitle: 'مصممة خصيصاً للرياضات المغربية والفنادق العصرية والمنتجعات.',
    aboutP1:
      'لا ينبغي أن يضطر المسافر لتحميل تطبيق لمجرد معرفة موعد الإفطار أو الاتصال بالواي فاي أو طلب مناشف إضافية. تجمع KAVRA بين دفء الضيافة وسهولة التكنولوجيا.',
    aboutP2:
      'يحصل كل فندق على مساحة عمل مستقلة وآمنة، وإنشاء فوري لرموز QR، وتجميع منظم لتقييمات النزلاء، ورؤية واضحة لفريق الاستقبال.',
    aboutFeat1: 'بدون تحميل تطبيقات',
    aboutFeat1Sub: 'يعمل مباشرة عبر متصفح الهاتف iOS و Android',
    aboutFeat2: 'عزل تام لبيانات كل فندق',
    aboutFeat2Sub: 'كل منشأة فندقية تدير بياناتها بشكل مستقل وآمن',
    pricingKicker: 'خطط الاشتراك التجريبية',
    pricingTitle: 'باقات مرنة تناسب جميع أحجام الفنادق.',
    pricingSub:
      'استعرض الباقات التجريبية أدناه. يمكن تعديل الأسعار والميزات مباشرة من لوحة الإدارة العليا KAVRA (بدون معالجة مدفوعات حقيقية في هذا النموذج).',
    perMonth: '/ شهرياً',
    capacityLabel: 'السعة',
    qrLabel: 'رموز QR',
    langLabel: 'اللغات',
    requestPlanPrefix: 'طلب تجربة',
    requestPlanSuffix: '',
    contactKicker: 'انضم إلى KAVRA',
    contactTitle: 'ارتقِ بتجربة ضيوف فندقك اليوم.',
    contactDesc:
      'أرسل بيانات فندقك لطلب الانضمام أو أنشئ مساحة عمل فندقك فوراً عبر بوابة الفندق.',
    contactTrust1: 'عزل أمني مستقل لكل فندق ومؤسسة',
    contactTrust2: 'بطاقات QR جاهزة للطباعة في ثوانٍ معدودة',
    inquiryOk: 'شكراً لتواصلك. تم حفظ طلبك بنجاح وهو ظاهر الآن في لوحة الإدارة العليا KAVRA.',
    inquiryErrRequired: 'يرجى إدخال اسم الفندق، اسمك الكامل، وبريد إلكتروني صحيح.',
    formHotelLabel: 'اسم الفندق أو الرياض *',
    formHotelPlaceholder: 'مثال: رياض أطلس',
    formNameLabel: 'اسمك الكامل *',
    formNamePlaceholder: 'الاسم الكامل',
    formEmailLabel: 'البريد الإلكتروني للعمل *',
    formPhoneLabel: 'الهاتف / واتساب',
    formRoomsLabel: 'عدد الغرف',
    formPlanLabel: 'الخطة المطلوبة',
    formMessageLabel: 'رسالتك',
    formMessagePlaceholder: 'أخبرنا عن احتياجات فندقك وتجربة الضيوف...',
    formSelfServeNote: 'أو أنشئ حساب فندقك فوراً عبر بوابة الفندق.',
    submitInquiry: 'إرسال الطلب',
    footerTagline: 'ضيافة ذكية. تجربة نزلاء أفضل.',
    superAdminLink: 'الإدارة العليا KAVRA',
  },
};

export function MarketingSite({
  lang,
  onChangeLang,
  onOpenGuestDemo,
  onOpenAuth,
}: MarketingSiteProps) {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [qrUrl, setQrUrl] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phoneTab, setPhoneTab] = useState<'concierge' | 'wifi' | 'dining'>('concierge');

  const [hotelName, setHotelName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roomCount, setRoomCount] = useState('10–30 rooms');
  const [planInterest, setPlanInterest] = useState<PlanName>('Professional');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [formError, setFormError] = useState('');

  const t = MARKETING_TEXT[lang];
  const isRtl = lang === 'ar';
  const demoGuestUrl = getHotelGuestUrl('royal-palace');

  useEffect(() => {
    fetch('/api/public/plans')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.plans)) setPlans(data.plans);
      })
      .catch(() => {});

    generateQrDataUrl(demoGuestUrl, 280)
      .then(setQrUrl)
      .catch(() => {});
  }, [demoGuestUrl]);

  const handleSelectPlan = (planName: PlanName) => {
    setPlanInterest(planName);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedOk(false);
    if (!hotelName.trim() || !contactName.trim() || !email.includes('@')) {
      setFormError(t.inquiryErrRequired);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/public/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hotelName,
          contactName,
          email,
          phone,
          roomCount,
          planInterest,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Could not submit inquiry.');
      } else {
        setSubmittedOk(true);
        setHotelName('');
        setContactName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setFormError('Network error while sending inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-white text-[#202027]">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECE9F4]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <a href="#top" className="focus-visible:outline-2 focus-visible:outline-[#7138D8] rounded-md shrink-0">
            <KavraLogo />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#202027]/80">
            <a href="#platform" className="hover:text-[#7138D8] transition-colors whitespace-nowrap shrink-0">
              {t.navPlatform}
            </a>
            <button
              type="button"
              onClick={() => onOpenGuestDemo('royal-palace')}
              className="hover:text-[#7138D8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navDemo}
            </button>
            <a href="#pricing" className="hover:text-[#7138D8] transition-colors whitespace-nowrap shrink-0">
              {t.navPricing}
            </a>
            <a href="#about" className="hover:text-[#7138D8] transition-colors whitespace-nowrap shrink-0">
              {t.navAbout}
            </a>
            <a href="#contact" className="hover:text-[#7138D8] transition-colors whitespace-nowrap shrink-0">
              {t.navContact}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F7F6FA] border border-[#E7E4F0]">
              {(['en', 'fr', 'ar'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    lang === code ? 'bg-[#101014] text-white' : 'text-[#202027]/70 hover:text-[#101014]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth('hotel')}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-[#101014] text-white hover:bg-[#7138D8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navCta}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#101014]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#ECE9F4] bg-white px-6 py-4 space-y-2">
            <div className="flex items-center gap-1 pb-2">
              {(['en', 'fr', 'ar'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                    lang === code
                      ? 'bg-[#101014] text-white border-[#101014]'
                      : 'bg-[#F7F6FA] text-[#202027] border-[#E7E4F0]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href="#platform"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#202027]"
            >
              {t.navPlatform}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGuestDemo('royal-palace');
              }}
              className="block w-full text-start py-2.5 text-sm font-medium text-[#7138D8]"
            >
              {t.navDemo}
            </button>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#202027]"
            >
              {t.navPricing}
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#202027]"
            >
              {t.navAbout}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-[#202027]"
            >
              {t.navContact}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('hotel');
              }}
              className="mt-2 w-full py-3 rounded-lg text-sm font-medium bg-[#101014] text-white"
            >
              {t.navCta}
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="relative bg-[#101014] text-white overflow-hidden">
        <img
          src="/src/assets/images/hero_luxury_riad_1797177953634.jpg"
          alt="Luxury boutique hotel courtyard in Marrakech at twilight"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101014] via-[#101014]/88 to-[#101014]/65"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm font-medium tracking-wide text-[#B99AFF]">{t.kicker}</p>

            <h1
              className="font-semibold tracking-tight text-white leading-[1.08] max-w-2xl"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
            >
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
              {t.heroDesc}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenAuth('register')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#7138D8] text-white hover:bg-[#5E2BC0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {t.ctaStart}
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <a
                href="#platform"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                {t.ctaExplore}
              </a>
            </div>
          </div>

          {/* Interactive Smartphone Concierge Preview */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[330px] rounded-[32px] bg-[#18181F] border border-white/15 p-3 shadow-2xl">
              <div className="rounded-[24px] bg-white text-[#101014] overflow-hidden">
                <div className="relative h-36 bg-[#101014]">
                  <img
                    src="/src/assets/images/royal_palace_cover_1797177953405.jpg"
                    alt="Royal Palace Hotel Marrakech terrace"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-[#101014]/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <div className="text-[11px] text-[#B99AFF]">Marrakech · Room 205</div>
                    <div className="font-serif text-lg font-semibold leading-tight">
                      Royal Palace Hotel
                    </div>
                  </div>
                </div>

                <div className="p-3 border-b border-[#ECE9F4] bg-[#F7F6FA]">
                  <div className="grid grid-cols-3 gap-1 p-1 bg-white rounded-xl border border-[#ECE9F4]">
                    <button
                      type="button"
                      onClick={() => setPhoneTab('concierge')}
                      className={`py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        phoneTab === 'concierge'
                          ? 'bg-[#7138D8] text-white'
                          : 'text-[#202027]/70 hover:text-[#101014]'
                      }`}
                    >
                      {t.phoneTabConcierge}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneTab('wifi')}
                      className={`py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        phoneTab === 'wifi'
                          ? 'bg-[#7138D8] text-white'
                          : 'text-[#202027]/70 hover:text-[#101014]'
                      }`}
                    >
                      {t.phoneTabWifi}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhoneTab('dining')}
                      className={`py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        phoneTab === 'dining'
                          ? 'bg-[#7138D8] text-white'
                          : 'text-[#202027]/70 hover:text-[#101014]'
                      }`}
                    >
                      {t.phoneTabDining}
                    </button>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  {phoneTab === 'concierge' && (
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4]">
                        <Wifi className="w-4 h-4 text-[#7138D8] mb-1.5" />
                        <div className="text-xs font-semibold">{t.phoneCardWifi}</div>
                        <div className="text-[11px] text-[#202027]/60">{t.phoneCardWifiSub}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4]">
                        <Bell className="w-4 h-4 text-[#7138D8] mb-1.5" />
                        <div className="text-xs font-semibold">{t.phoneCardService}</div>
                        <div className="text-[11px] text-[#202027]/60">{t.phoneCardServiceSub}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4]">
                        <UtensilsCrossed className="w-4 h-4 text-[#7138D8] mb-1.5" />
                        <div className="text-xs font-semibold">{t.phoneCardMenu}</div>
                        <div className="text-[11px] text-[#202027]/60">{t.phoneCardMenuSub}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4]">
                        <Globe2 className="w-4 h-4 text-[#7138D8] mb-1.5" />
                        <div className="text-xs font-semibold">EN · FR · AR</div>
                        <div className="text-[11px] text-[#202027]/60">{t.phoneCardLangSub}</div>
                      </div>
                    </div>
                  )}

                  {phoneTab === 'wifi' && (
                    <div className="p-3 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4] space-y-2">
                      <div className="text-xs text-[#202027]/60">{t.phoneNetworkLabel}</div>
                      <div className="font-mono text-xs font-semibold" dir="ltr">
                        RoyalPalace_Guest_5G
                      </div>
                      <div className="text-xs text-[#202027]/60 pt-1">{t.phoneKeyLabel}</div>
                      <div
                        className="font-mono text-xs bg-white px-2.5 py-1.5 rounded-lg border border-[#E7E4F0]"
                        dir="ltr"
                      >
                        Atlas2026!Marrakech
                      </div>
                    </div>
                  )}

                  {phoneTab === 'dining' && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4]">
                        <img
                          src="/src/assets/images/cuisine_tagine_gourmet_1797177953252.jpg"
                          alt="Saffron Lamb Tagine"
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold truncate">Saffron Lamb Tagine</div>
                          <div className="text-[11px] font-mono text-[#7138D8] tabular-nums">
                            260 MAD
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F7F6FA] border border-[#ECE9F4]">
                        <img
                          src="/src/assets/images/cuisine_mint_tea_pastry_1797177953267.jpg"
                          alt="Mint Tea Service"
                          referrerPolicy="no-referrer"
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold truncate">Mint Tea & Pastries</div>
                          <div className="text-[11px] font-mono text-[#7138D8] tabular-nums">
                            110 MAD
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenGuestDemo('royal-palace')}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#101014] text-white hover:bg-[#7138D8] transition-colors cursor-pointer"
                  >
                    {t.openLiveDemo}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Strip Below Hero */}
      <section className="border-b border-[#ECE9F4] bg-[#F7F6FA]">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-[#101014] tabular-nums">-62%</div>
            <div className="mt-1 text-sm text-[#202027]/70">{t.proof1}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-[#101014] tabular-nums">
              {t.proof2Val}
            </div>
            <div className="mt-1 text-sm text-[#202027]/70">{t.proof2}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-[#101014] tabular-nums" dir="ltr">
              &lt; 3 sec
            </div>
            <div className="mt-1 text-sm text-[#202027]/70">{t.proof3}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold text-[#101014] tabular-nums">+28%</div>
            <div className="mt-1 text-sm text-[#202027]/70">{t.proof4}</div>
          </div>
        </div>
      </section>

      {/* Live QR Code & Guest Guide Experience Showcase */}
      <section id="platform" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-[#7138D8]">{t.qrKicker}</p>
              <h2
                className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#101014] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.qrTitle}
              </h2>
              <p className="text-[#202027]/75 leading-relaxed">{t.qrDesc}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenGuestDemo('royal-palace')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#7138D8] text-white hover:bg-[#5E2BC0] transition-colors cursor-pointer"
                >
                  {t.launchRoyal}
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('hotel')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-[#E2DFEC] text-[#101014] hover:border-[#7138D8] hover:text-[#7138D8] transition-colors cursor-pointer"
                >
                  {t.openAdmin}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#F7F6FA] border border-[#E7E4F0] p-8 flex flex-col sm:flex-row items-center gap-8">
                <div className="bg-white p-4 rounded-2xl border border-[#E7E4F0] shrink-0">
                  {qrUrl ? (
                    <img
                      src={qrUrl}
                      alt="Scannable QR code for Royal Palace Hotel guest experience"
                      className="w-44 h-44 block"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-44 h-44 bg-[#F7F6FA] rounded-xl" />
                  )}
                </div>
                <div className="space-y-3 text-center sm:text-start">
                  <div className="text-xs font-medium text-[#7138D8]">{t.liveDemoLabel}</div>
                  <h3 className="text-xl font-semibold text-[#101014]">Royal Palace Hotel</h3>
                  <p className="text-sm text-[#202027]/70 leading-relaxed">{t.liveDemoDesc}</p>
                  <div className="font-mono text-xs text-[#202027]/60 break-all" dir="ltr">
                    /hotel/royal-palace
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            <p className="text-sm font-medium text-[#7138D8]">{t.archKicker}</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#101014] max-w-2xl">
              {t.archTitle}
            </h2>
          </div>

          <div className="grid md:grid-cols-6 gap-5">
            <div className="md:col-span-3 rounded-2xl border border-[#E7E4F0] bg-white p-7 space-y-3">
              <div className="flex items-center justify-between text-xs font-medium text-[#7138D8]">
                <span>{t.archCards[0].step}</span>
                <QrCode className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-semibold text-[#101014]">{t.archCards[0].title}</h3>
              <p className="text-sm text-[#202027]/75 leading-relaxed">{t.archCards[0].desc}</p>
            </div>

            <div className="md:col-span-3 rounded-2xl border border-[#E7E4F0] bg-[#101014] text-white p-7 space-y-3">
              <div className="flex items-center justify-between text-xs font-medium text-[#B99AFF]">
                <span>{t.archCards[1].step}</span>
                <Wifi className="w-4 h-4" />
              </div>
              <h3 className="text-xl font-semibold">{t.archCards[1].title}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{t.archCards[1].desc}</p>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-[#E7E4F0] bg-[#F7F6FA] p-6 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-[#7138D8]">
                <span>{t.archCards[2].step}</span>
                <Bell className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-[#101014]">{t.archCards[2].title}</h3>
              <p className="text-sm text-[#202027]/75 leading-relaxed">{t.archCards[2].desc}</p>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-[#E7E4F0] bg-[#F7F6FA] p-6 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-[#7138D8]">
                <span>{t.archCards[3].step}</span>
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-[#101014]">{t.archCards[3].title}</h3>
              <p className="text-sm text-[#202027]/75 leading-relaxed">{t.archCards[3].desc}</p>
            </div>

            <div className="md:col-span-2 rounded-2xl border border-[#E7E4F0] bg-[#F7F6FA] p-6 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-[#7138D8]">
                <span>{t.archCards[4].step}</span>
                <Smartphone className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-[#101014]">{t.archCards[4].title}</h3>
              <p className="text-sm text-[#202027]/75 leading-relaxed">{t.archCards[4].desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About KAVRA Section */}
      <section id="about" className="py-20 bg-[#F7F6FA] border-y border-[#ECE9F4]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#E7E4F0] bg-white">
              <img
                src="/src/assets/images/royal_palace_cover_1797177953405.jpg"
                alt="Luxury suite terrace overlooking palm gardens and mountains"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#7138D8]">{t.aboutKicker}</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#101014]">
              {t.aboutTitle}
            </h2>
            <p className="text-[#202027]/75 leading-relaxed">{t.aboutP1}</p>
            <p className="text-[#202027]/75 leading-relaxed">{t.aboutP2}</p>
            <div className="pt-2 grid grid-cols-2 gap-4 border-t border-[#E2DFEC]">
              <div className="pt-4">
                <div className="text-sm font-semibold text-[#101014]">{t.aboutFeat1}</div>
                <div className="text-xs text-[#202027]/65 mt-0.5">{t.aboutFeat1Sub}</div>
              </div>
              <div className="pt-4">
                <div className="text-sm font-semibold text-[#101014]">{t.aboutFeat2}</div>
                <div className="text-xs text-[#202027]/65 mt-0.5">{t.aboutFeat2Sub}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-[#7138D8]">{t.pricingKicker}</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#101014]">
              {t.pricingTitle}
            </h2>
            <p className="text-sm text-[#202027]/70">{t.pricingSub}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 flex flex-col justify-between border ${
                  plan.highlighted
                    ? 'bg-[#101014] text-white border-[#101014]'
                    : 'bg-white text-[#101014] border-[#E7E4F0]'
                }`}
              >
                <div>
                  <div className="text-xs font-medium text-[#B99AFF] mb-1">{plan.audience}</div>
                  <h3 className="text-2xl font-semibold">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-4xl font-semibold">${plan.monthlyPrice}</span>
                    <span
                      className={
                        plan.highlighted ? 'text-white/60 text-sm' : 'text-[#202027]/60 text-sm'
                      }
                    >
                      {t.perMonth}
                    </span>
                  </div>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      plan.highlighted ? 'text-white/75' : 'text-[#202027]/70'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div
                    className={`mt-6 pt-5 border-t space-y-2 text-xs ${
                      plan.highlighted
                        ? 'border-white/15 text-white/80'
                        : 'border-[#ECE9F4] text-[#202027]/80'
                    }`}
                  >
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">{t.capacityLabel}</span>
                      <span className="font-medium tabular-nums">{plan.limits.rooms}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">{t.qrLabel}</span>
                      <span className="font-medium">{plan.limits.qrCodes}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="opacity-70">{t.langLabel}</span>
                      <span className="font-medium">{plan.limits.languages}</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-[#7138D8] shrink-0 mt-0.5" />
                        <span className={plan.highlighted ? 'text-white/85' : 'text-[#202027]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`mt-8 w-full py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    plan.highlighted
                      ? 'bg-[#7138D8] text-white hover:bg-[#5E2BC0]'
                      : 'bg-[#F7F6FA] text-[#101014] hover:bg-[#101014] hover:text-white'
                  }`}
                >
                  {t.requestPlanPrefix} {plan.name} {t.requestPlanSuffix}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Hotel Onboarding Form */}
      <section id="contact" className="py-20 bg-[#F7F6FA] border-t border-[#ECE9F4]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#7138D8]">{t.contactKicker}</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#101014]">
              {t.contactTitle}
            </h2>
            <p className="text-sm text-[#202027]/75 leading-relaxed">{t.contactDesc}</p>
            <div className="pt-4 space-y-3 text-sm text-[#202027]/80">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#7138D8]" />
                <span>{t.contactTrust1}</span>
              </div>
              <div className="flex items-center gap-3">
                <QrCode className="w-4 h-4 text-[#7138D8]" />
                <span>{t.contactTrust2}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleInquirySubmit}
              className="rounded-2xl bg-white border border-[#E7E4F0] p-7 space-y-5"
            >
              {submittedOk && (
                <div className="p-4 rounded-xl bg-[#7138D8]/10 border border-[#7138D8]/30 text-sm text-[#101014]">
                  {t.inquiryOk}
                </div>
              )}
              {formError && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                  {formError}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                    {t.formHotelLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                    placeholder={t.formHotelPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                    {t.formNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={t.formNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                    {t.formEmailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="manager@hotel.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                    {t.formPhoneLabel}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 600 000 000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                    {t.formRoomsLabel}
                  </label>
                  <select
                    value={roomCount}
                    onChange={(e) => setRoomCount(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm bg-white focus:outline-none focus:border-[#7138D8]"
                  >
                    <option value="1–10 rooms">1–10</option>
                    <option value="10–30 rooms">10–30</option>
                    <option value="30–100 rooms">30–100</option>
                    <option value="100+ rooms">100+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                    {t.formPlanLabel}
                  </label>
                  <select
                    value={planInterest}
                    onChange={(e) => setPlanInterest(e.target.value as PlanName)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm bg-white focus:outline-none focus:border-[#7138D8]"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Professional">Professional</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#202027]/75 mb-1.5">
                  {t.formMessageLabel}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.formMessagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E2DFEC] text-sm focus:outline-none focus:border-[#7138D8]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#202027]/60">{t.formSelfServeNote}</span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-xl text-sm font-semibold bg-[#7138D8] text-white hover:bg-[#5E2BC0] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting ? '...' : t.submitInquiry}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#101014] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <KavraLogo inverted />
            <p className="text-xs text-white/60">{t.footerTagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-white/75">
            <button
              type="button"
              onClick={() => onOpenGuestDemo('royal-palace')}
              className="hover:text-[#B99AFF] transition-colors cursor-pointer"
            >
              {t.navDemo}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('hotel')}
              className="hover:text-[#B99AFF] transition-colors cursor-pointer"
            >
              {t.navCta}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('super_admin')}
              className="hover:text-[#B99AFF] transition-colors cursor-pointer"
            >
              {t.superAdminLink}
            </button>
            <div className="flex items-center gap-1.5 border-s border-white/15 ps-4">
              {(['en', 'fr', 'ar'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                    lang === code ? 'bg-[#7138D8] text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
