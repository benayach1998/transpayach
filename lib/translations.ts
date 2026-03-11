export type Locale = "ar" | "fr"

export const locales: Locale[] = ["ar", "fr"]

const translations = {
  ar: {
    dir: "rtl" as const,
    // Metadata
    meta: {
      title: "خدمات النقل في جهة الرباط سلا القنيطرة | شاحنة كيا K2500",
      description:
        "خدمات النقل والتوصيل في الرباط، سلا، القنيطرة والمناطق المجاورة. نقل السلع، الأثاث، والمنازل بشاحنة كيا K2500. اتصل الآن!",
      keywords:
        "النقل, الرباط, سلا, القنيطرة, نقل أثاث, نقل بضائع, شاحنة كيا K2500",
    },
    // Navbar
    navbar: {
      brand: "نقل K2500",
      links: [
        { label: "الرئيسية", href: "#hero" },
        { label: "من نحن", href: "#about" },
        { label: "خدماتنا", href: "#services" },
        { label: "لماذا نحن", href: "#why-us" },
        { label: "مناطق الخدمة", href: "#area" },
        { label: "اتصل بنا", href: "#contact" },
      ],
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    // Hero
    hero: {
      badge: "الرباط – سلا – القنيطرة",
      title: "خدمات النقل في جهة الرباط سلا القنيطرة",
      subtitle: "شاحنة كيا K2500 رهن الإشارة لجميع أنواع النقل",
      description: "متوفرون في الرباط، سلا، القنيطرة والمناطق المجاورة",
      cta: "اتصل الآن",
      orCall: "أو اتصل مباشرة على",
      imgAlt: "شاحنة كيا K2500 للنقل",
    },
    // About
    about: {
      label: "من نحن",
      title: "شريككم الموثوق في النقل",
      description:
        "نقدم خدمات نقل احترافية في جهة الرباط سلا القنيطرة بشاحنة كيا K2500. نتميز بالجدية والالتزام والأسعار المناسبة.",
      features: [
        {
          title: "خبرة واحترافية",
          desc: "سنوات من الخبرة في مجال النقل والتوصيل. نتعامل مع بضائعكم بكل عناية واحترافية.",
        },
        {
          title: "أمان وحماية",
          desc: "نضمن سلامة بضائعكم وأثاثكم طوال الرحلة مع توفير التغليف والحماية اللازمة.",
        },
        {
          title: "متوفرون 7/7",
          desc: "خدمتنا متاحة كل أيام الأسبوع. نلتزم بالمواعيد ونحترم وقتكم الثمين.",
        },
      ],
    },
    // Services
    services: {
      label: "خدماتنا",
      title: "حلول نقل شاملة لجميع احتياجاتكم",
      description: "نوفر مجموعة متنوعة من خدمات النقل لتلبية جميع احتياجاتكم",
      items: [
        {
          title: "نقل السلع والبضائع",
          desc: "نقل جميع أنواع السلع والبضائع بأمان تام مع ضمان الوصول في الوقت المحدد.",
        },
        {
          title: "نقل الأثاث والمنازل",
          desc: "خدمة نقل الأثاث المنزلي مع التغليف والحماية الكاملة لجميع القطع.",
        },
        {
          title: "نقل بين المدن",
          desc: "خدمة نقل بين الرباط، سلا، القنيطرة والمدن المجاورة بأسعار تنافسية.",
        },
        {
          title: "خدمات نقل خاصة حسب الطلب",
          desc: "خدمات مخصصة حسب احتياجاتكم. تواصلوا معنا لعرض خاص يناسب متطلباتكم.",
        },
      ],
    },
    // Why Us
    whyUs: {
      label: "لماذا تختارنا",
      title: "ما يميزنا عن الآخرين",
      reasons: [
        "أسعار مناسبة",
        "سرعة في الأداء",
        "الالتزام بالمواعيد",
        "خدمة احترافية",
        "متوفر 7/7",
      ],
    },
    // Service Area
    serviceArea: {
      label: "منطقة الخدمة",
      title: "نغطي جهة الرباط سلا القنيطرة بالكامل",
      description: "خدماتنا متوفرة في المدن الرئيسية والمناطق المجاورة",
      centerLabel: "جهة الرباط",
      citiesTitle: "المدن والمناطق المخدومة",
      note: "* نقدم أيضا خدمات النقل إلى المناطق المجاورة حسب الطلب",
      cities: [
        { name: "الرباط", main: true },
        { name: "سلا", main: true },
        { name: "القنيطرة", main: true },
        { name: "تمارة", main: false },
        { name: "الصخيرات", main: false },
        { name: "سيدي قاسم", main: false },
      ],
      mapCities: {
        rabat: "الرباط",
        sale: "سلا",
        kenitra: "القنيطرة",
        temara: "تمارة",
      },
    },
    // Contact
    contact: {
      label: "اتصل بنا",
      title: "تواصلوا معنا الآن",
      description: "لا تترددوا في التواصل معنا للحصول على عرض أسعار مجاني",
      callDirect: "اتصلوا بنا مباشرة",
      callNow: "اتصل الآن",
      whatsapp: "تواصل عبر واتساب",
      formTitle: "أرسل لنا رسالة",
      nameLabel: "الاسم",
      namePlaceholder: "أدخل اسمك الكامل",
      phoneLabel: "رقم الهاتف",
      messageLabel: "الرسالة",
      messagePlaceholder: "اكتب رسالتك هنا...",
      send: "إرسال عبر واتساب",
      msgName: "الاسم",
      msgPhone: "الهاتف",
      msgMessage: "الرسالة",
    },
    // Footer
    footer: {
      brand: "نقل K2500",
      brandDesc:
        "خدمات النقل في جهة الرباط سلا القنيطرة. شاحنة كيا K2500 رهن الإشارة لجميع أنواع النقل.",
      quickLinks: "روابط سريعة",
      links: [
        { label: "من نحن", href: "#about" },
        { label: "خدماتنا", href: "#services" },
        { label: "منطقة الخدمة", href: "#area" },
        { label: "اتصل بنا", href: "#contact" },
      ],
      contactInfo: "معلومات التواصل",
      location: "الرباط – سلا – القنيطرة",
      copyright: "جميع الحقوق محفوظة © 2026",
    },
    // WhatsApp Button
    whatsappButton: {
      ariaLabel: "تواصل عبر واتساب",
    },
  },
  fr: {
    dir: "ltr" as const,
    // Metadata
    meta: {
      title: "Services de transport à Rabat-Salé-Kénitra | Camion Kia K2500",
      description:
        "Services de transport et livraison à Rabat, Salé, Kénitra et régions voisines. Transport de marchandises, meubles et déménagement avec camion Kia K2500. Appelez maintenant !",
      keywords:
        "transport, Rabat, Salé, Kénitra, déménagement, transport marchandises, camion Kia K2500",
    },
    // Navbar
    navbar: {
      brand: "Transport K2500",
      links: [
        { label: "Accueil", href: "#hero" },
        { label: "À propos", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Pourquoi nous", href: "#why-us" },
        { label: "Zone de service", href: "#area" },
        { label: "Contact", href: "#contact" },
      ],
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
    },
    // Hero
    hero: {
      badge: "Rabat – Salé – Kénitra",
      title: "Services de transport dans la région Rabat-Salé-Kénitra",
      subtitle:
        "Camion Kia K2500 à votre disposition pour tous types de transport",
      description:
        "Disponibles à Rabat, Salé, Kénitra et les régions voisines",
      cta: "Appelez maintenant",
      orCall: "Ou appelez directement au",
      imgAlt: "Camion Kia K2500 pour le transport",
    },
    // About
    about: {
      label: "À propos",
      title: "Votre partenaire de confiance en transport",
      description:
        "Nous offrons des services de transport professionnels dans la région Rabat-Salé-Kénitra avec un camion Kia K2500. Nous nous distinguons par le sérieux, l'engagement et les prix compétitifs.",
      features: [
        {
          title: "Expérience et professionnalisme",
          desc: "Des années d'expérience dans le transport et la livraison. Nous traitons vos marchandises avec soin et professionnalisme.",
        },
        {
          title: "Sécurité et protection",
          desc: "Nous garantissons la sécurité de vos marchandises et meubles tout au long du trajet avec emballage et protection nécessaires.",
        },
        {
          title: "Disponibles 7j/7",
          desc: "Notre service est disponible tous les jours de la semaine. Nous respectons les délais et valorisons votre temps.",
        },
      ],
    },
    // Services
    services: {
      label: "Nos services",
      title: "Des solutions de transport complètes pour tous vos besoins",
      description:
        "Nous proposons une gamme variée de services de transport pour répondre à tous vos besoins",
      items: [
        {
          title: "Transport de marchandises",
          desc: "Transport de tous types de marchandises en toute sécurité avec livraison garantie dans les délais.",
        },
        {
          title: "Déménagement et meubles",
          desc: "Service de déménagement avec emballage et protection complète de tous les articles.",
        },
        {
          title: "Transport inter-villes",
          desc: "Service de transport entre Rabat, Salé, Kénitra et les villes voisines à des prix compétitifs.",
        },
        {
          title: "Services sur mesure",
          desc: "Des services personnalisés selon vos besoins. Contactez-nous pour une offre adaptée à vos exigences.",
        },
      ],
    },
    // Why Us
    whyUs: {
      label: "Pourquoi nous choisir",
      title: "Ce qui nous distingue",
      reasons: [
        "Prix compétitifs",
        "Rapidité d'exécution",
        "Respect des délais",
        "Service professionnel",
        "Disponible 7j/7",
      ],
    },
    // Service Area
    serviceArea: {
      label: "Zone de service",
      title: "Nous couvrons toute la région Rabat-Salé-Kénitra",
      description:
        "Nos services sont disponibles dans les principales villes et les régions voisines",
      centerLabel: "Région Rabat",
      citiesTitle: "Villes et zones desservies",
      note: "* Nous proposons également des services de transport vers les régions voisines sur demande",
      cities: [
        { name: "Rabat", main: true },
        { name: "Salé", main: true },
        { name: "Kénitra", main: true },
        { name: "Témara", main: false },
        { name: "Skhirat", main: false },
        { name: "Sidi Kacem", main: false },
      ],
      mapCities: {
        rabat: "Rabat",
        sale: "Salé",
        kenitra: "Kénitra",
        temara: "Témara",
      },
    },
    // Contact
    contact: {
      label: "Contact",
      title: "Contactez-nous maintenant",
      description:
        "N'hésitez pas à nous contacter pour obtenir un devis gratuit",
      callDirect: "Appelez-nous directement",
      callNow: "Appelez maintenant",
      whatsapp: "Contactez-nous via WhatsApp",
      formTitle: "Envoyez-nous un message",
      nameLabel: "Nom",
      namePlaceholder: "Entrez votre nom complet",
      phoneLabel: "Numéro de téléphone",
      messageLabel: "Message",
      messagePlaceholder: "Écrivez votre message ici...",
      send: "Envoyer via WhatsApp",
      msgName: "Nom",
      msgPhone: "Téléphone",
      msgMessage: "Message",
    },
    // Footer
    footer: {
      brand: "Transport K2500",
      brandDesc:
        "Services de transport dans la région Rabat-Salé-Kénitra. Camion Kia K2500 à votre disposition pour tous types de transport.",
      quickLinks: "Liens rapides",
      links: [
        { label: "À propos", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Zone de service", href: "#area" },
        { label: "Contact", href: "#contact" },
      ],
      contactInfo: "Informations de contact",
      location: "Rabat – Salé – Kénitra",
      copyright: "Tous droits réservés © 2026",
    },
    // WhatsApp Button
    whatsappButton: {
      ariaLabel: "Contactez-nous via WhatsApp",
    },
  },
} as const

export type Translations = (typeof translations)["ar"]

export function getTranslations(locale: Locale): Translations {
  return translations[locale] as Translations
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}
