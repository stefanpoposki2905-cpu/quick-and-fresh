// All website text in one place.
// Each key holds the Macedonian (mk), English (en) and Albanian (sq) version side by side,
// so a missing translation is easy to spot. Elements use it with data-i18n="key".
const TRANSLATIONS = {
    // Page titles and general
    pageTitle: {
        mk: "Quick&Fresh | Хемиско чистење и перење во Скопје",
        en: "Quick&Fresh | Dry Cleaning and Laundry in Skopje",
        sq: "Quick&Fresh | Pastrim kimik dhe larje në Shkup"
    },
    legalPageTitle: {
        mk: "Правни информации | Quick&Fresh",
        en: "Legal information | Quick&Fresh",
        sq: "Informacione ligjore | Quick&Fresh"
    },
    skipLink: { mk: "Прескокни до содржината", en: "Skip to content", sq: "Kalo te përmbajtja" },
    newTab: { mk: "(се отвора во нов прозорец)", en: "(opens in a new tab)", sq: "(hapet në skedë të re)" },
    languageLabel: { mk: "Јазик", en: "Language", sq: "Gjuha" },
    mainNavLabel: { mk: "Главна навигација", en: "Main navigation", sq: "Navigimi kryesor" },
    homeLogoLabel: { mk: "Quick&Fresh – почетна", en: "Quick&Fresh – home", sq: "Quick&Fresh – ballina" },

    // Navigation
    navHome: { mk: "Почетна", en: "Home", sq: "Ballina" },
    navServices: { mk: "Услуги", en: "Services", sq: "Shërbimet" },
    navLocations: { mk: "Локации", en: "Locations", sq: "Lokacionet" },
    navContact: { mk: "Контакт", en: "Contact", sq: "Kontakti" },

    // Hero
    heroLabel: { mk: "Хемиско чистење и водено перење", en: "Dry cleaning and laundry", sq: "Pastrim kimik dhe larje me ujë" },
    heroTitle: { mk: "Свежина и грижа за вашата облека", en: "Freshness and care for your clothes", sq: "Freski dhe kujdes për rrobat tuaja" },
    heroDescription: {
        mk: "Quick&Fresh нуди професионално хемиско чистење, перење, пеглање и специјализирана нега за вашата облека и дом.",
        en: "Quick&Fresh offers professional dry cleaning, laundry, ironing and specialised care for your clothes and home.",
        sq: "Quick&Fresh ofron pastrim kimik profesional, larje, hekurosje dhe kujdes të specializuar për rrobat dhe shtëpinë tuaj."
    },
    servicesButton: { mk: "Нашите услуги", en: "Our services", sq: "Shërbimet tona" },
    contactButton: { mk: "Контакт", en: "Contact us", sq: "Na kontaktoni" },

    whyTitle: { mk: "Зошто Quick&Fresh?", en: "Why Quick&Fresh?", sq: "Pse Quick&Fresh?" },
    why1: { mk: "Професионална нега", en: "Professional care", sq: "Kujdes profesional" },
    why2: { mk: "Две локации во Скопје", en: "Two locations in Skopje", sq: "Dy lokacione në Shkup" },
    why3: { mk: "Брза и квалитетна услуга", en: "Fast, quality service", sq: "Shërbim i shpejtë dhe cilësor" },
    why4: { mk: "Чистење со грижа", en: "Cleaning with care", sq: "Pastrim me kujdes" },

    // Services
    servicesTitle: { mk: "Нашите услуги", en: "Our services", sq: "Shërbimet tona" },
    servicesDescription: {
        mk: "Нега за вашата облека со внимание, квалитет и професионален пристап.",
        en: "Caring for your clothes with attention, quality and a professional approach.",
        sq: "Kujdes për rrobat tuaja me vëmendje, cilësi dhe profesionalizëm."
    },
    service1Title: { mk: "Хемиско чистење", en: "Dry cleaning", sq: "Pastrim kimik" },
    service1Desc: {
        mk: "Професионално чистење за чувствителни и елегантни парчиња облека.",
        en: "Professional cleaning for delicate and elegant garments.",
        sq: "Pastrim profesional për veshje delikate dhe elegante."
    },
    service2Title: { mk: "Перење и сушење", en: "Laundry and drying", sq: "Larje dhe tharje" },
    service2Desc: {
        mk: "Темелно перење и освежување на секојдневна облека и текстил.",
        en: "Thorough washing and refreshing of everyday clothing and textiles.",
        sq: "Larje e plotë dhe freskim i rrobave të përditshme dhe tekstileve."
    },
    service3Title: { mk: "Пеглање", en: "Ironing", sq: "Hekurosje" },
    service3Desc: {
        mk: "Уредна и подготвена облека со професионално пеглање и пресување.",
        en: "Neatly prepared clothes with professional ironing and pressing.",
        sq: "Rroba të rregulluara me hekurosje dhe presim profesional."
    },
    service4Title: { mk: "Чистење обувки", en: "Shoe cleaning", sq: "Pastrim këpucësh" },
    service4Desc: {
        mk: "Освежување и чистење на обувки со внимание на материјалот.",
        en: "Refreshing and cleaning footwear with attention to the material.",
        sq: "Freskim dhe pastrim i këpucëve me kujdes ndaj materialit."
    },
    service5Title: { mk: "Чистење завеси", en: "Curtain cleaning", sq: "Pastrim perdesh" },
    service5Desc: {
        mk: "Квалитетно чистење на завеси за почист и посвеж дом.",
        en: "Quality curtain cleaning for a cleaner and fresher home.",
        sq: "Pastrim cilësor i perdeve për një shtëpi më të pastër dhe më të freskët."
    },

    // Locations
    locationsTitle: { mk: "Нашите локации", en: "Our locations", sq: "Lokacionet tona" },
    locationsDescription: {
        mk: "Quick&Fresh е достапен на две практични локации во Скопје.",
        en: "Quick&Fresh is available at two convenient locations in Skopje.",
        sq: "Quick&Fresh gjendet në dy lokacione të përshtatshme në Shkup."
    },
    location1Desc: {
        mk: "Quick&Fresh продавница во East Gate Mall, Автокоманда, Скопје.",
        en: "Quick&Fresh store at East Gate Mall, Avtokomanda, Skopje.",
        sq: "Dyqani Quick&Fresh në East Gate Mall, Autokomandë, Shkup."
    },
    location2Desc: {
        mk: "Quick&Fresh продавница во Garden Inn Mall, Влае, Скопје.",
        en: "Quick&Fresh store at Garden Inn Mall, Vlae, Skopje.",
        sq: "Dyqani Quick&Fresh në Garden Inn Mall, Vlae, Shkup."
    },
    location2Name: { mk: "Garden Inn Mall – Влае", en: "Garden Inn Mall – Vlae", sq: "Garden Inn Mall – Vlae" },
    directionsButton: { mk: "Насоки", en: "Get directions", sq: "Udhëzime" },

    // Contact
    contactTitle: { mk: "Контакт информации", en: "Contact information", sq: "Informacionet e kontaktit" },
    contactDescription: {
        mk: "Контактирајте нè за повеќе информации.",
        en: "Contact us for more information.",
        sq: "Na kontaktoni për më shumë informacion."
    },
    phoneLabel: { mk: "Телефон", en: "Phone", sq: "Telefoni" },
    emailLabel: { mk: "Е-пошта", en: "Email", sq: "Email" },
    instagramLabel: { mk: "Instagram", en: "Instagram", sq: "Instagram" },
    hoursLabel: { mk: "Работно време", en: "Opening hours", sq: "Orari i punës" },
    hoursWeekdays: { mk: "Пон–Саб: 09:00 – 21:00", en: "Mon–Sat: 09:00 – 21:00", sq: "Hën–Sht: 09:00 – 21:00" },
    hoursSunday: { mk: "Недела: Затворено", en: "Sunday: Closed", sq: "E diel: Mbyllur" },

    // Footer
    footerDescription: {
        mk: "Професионално хемиско чистење, перење и грижа за вашата облека. Квалитетна услуга на две локации во Скопје.",
        en: "Professional dry cleaning, laundry and garment care. Quality service at two locations in Skopje.",
        sq: "Pastrim kimik profesional, larje dhe kujdes për rrobat tuaja. Shërbim cilësor në dy lokacione në Shkup."
    },
    footerLinks: { mk: "Брзи линкови", en: "Quick links", sq: "Lidhje të shpejta" },
    footerLocations: { mk: "Нашите локации", en: "Our locations", sq: "Lokacionet tona" },
    footerConnect: { mk: "Поврзете се со нас", en: "Connect with us", sq: "Na ndiqni" },
    footerLegal: { mk: "Правни информации", en: "Legal", sq: "Informacione ligjore" },
    privacyLink: { mk: "Политика за приватност", en: "Privacy policy", sq: "Politika e privatësisë" },
    cookiesLink: { mk: "Колачиња", en: "Cookies", sq: "Cookies" },
    termsLink: { mk: "Услови за користење", en: "Terms of use", sq: "Kushtet e përdorimit" },
    companyLink: { mk: "Податоци за фирмата", en: "Company details", sq: "Të dhënat e kompanisë" },
    rightsReserved: { mk: "Сите права задржани.", en: "All rights reserved.", sq: "Të gjitha të drejtat e rezervuara." },
    footerCity: { mk: "Скопје, Северна Македонија", en: "Skopje, North Macedonia", sq: "Shkup, Maqedonia e Veriut" },
    callLabel: { mk: "Јавете се на Quick&Fresh", en: "Call Quick&Fresh", sq: "Telefononi Quick&Fresh" },
    emailUsLabel: { mk: "Пишете е-пошта до Quick&Fresh", en: "Email Quick&Fresh", sq: "Dërgoni email te Quick&Fresh" },
    instagramUsLabel: { mk: "Quick&Fresh на Instagram", en: "Quick&Fresh on Instagram", sq: "Quick&Fresh në Instagram" },
    backHome: { mk: "← Назад на почетна", en: "← Back to home", sq: "← Kthehu në ballinë" }
};
