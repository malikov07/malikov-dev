import type { Dictionary } from "./en";

/**
 * Uzbek (Latin script), modern orthography: ‘ (U+2018) in o‘ and g‘, ’ (U+2019)
 * for the tutuq belgisi. Addresses the client as "siz".
 *
 * Written as Uzbek first, not translated from the English line by line: short
 * sentences, everyday words ("hamyonbop", "bemalol", "puxta"), and no calques
 * like "bir daraja" or "tirik odamdan tirik javob".
 */
export const uz: Dictionary = {
  meta: {
    title: "IT-Network — sayt va Telegram botlar, puxta va hamyonbop",
    description:
      "Buyurtma asosida saytlar, Telegram botlar va avtomatlashtirish. G‘oyangizni yordamchiga yozing, bir kun ichida aniq narxni biling va tayyor loyihani ko‘rgandan keyin to‘lang.",
    ogDescription:
      "G‘oyangizni yozing, bir kun ichida narxni biling, tayyor loyihani ko‘rib to‘lang.",
  },

  nav: {
    services: "Xizmatlar",
    projects: "Loyihalar",
    styles: "Uslublar",
    process: "Ish tartibi",
    faq: "Savollar",
    request: "Buyurtma berish",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    language: "Til",
    home: "IT-Network — bosh sahifa",
  },

  hero: {
    eyebrow: "Yangi buyurtmalar qabul qilinmoqda",
    titleLine1: "Sayt va Telegram botlar —",
    titleBuilt: "sifatli va",
    titleProperly: "hamyonbop.",
    lead: "G‘oyangizni oddiy so‘zlar bilan yozing — texnik bilim kerak emas. Bir kun ichida aniq reja va narxni bilasiz.",
    ctaPrimary: "Buyurtma berish",
    ctaSecondary: "Loyihalarni ko‘rish",
    promiseA: "To‘lov — ish tugagach",
    promiseB: "Bir kun ichida javob",
    promiseC: "Narx oldindan kelishiladi",
    scrollDown: "Pastga",
  },

  /** The pinned hero's three scenes, shown while the 3D UI comes apart and back together. */
  dive: {
    hint: "Qanday ishlashini ko‘rish uchun pastga aylantiring",
    scenes: [
      { label: "01 — G‘oya", text: "Siz aytasiz." },
      { label: "02 — Ish", text: "Men qilaman." },
      { label: "03 — Natija", text: "Ishlayotganini ko‘rasiz, keyin to‘laysiz." },
    ],
  },

  /** The statement that is read word by word as it scrolls into view. */
  manifesto: {
    eyebrow: "Nega oson",
    text: "Dasturchilar tilini bilishingiz shart emas. G‘oyangizni do‘stingizga gapirib bergandek tushuntiring — men uni aniq reja, kelishilgan narx va odamlar foydalanadigan tayyor mahsulotga aylantiraman.",
  },

  /** Words on the moving band under the hero. Short: each is set very large. */
  ticker: [
    "Saytlar",
    "Telegram botlar",
    "Internet do‘konlar",
    "Mini App",
    "Onlayn navbat",
    "Admin panellar",
    "Avtomatlashtirish",
    "Integratsiyalar",
  ],

  services: {
    eyebrow: "Xizmatlar",
    title: "Uch yo‘nalish —",
    accent: "bir xil sifat.",
    lead: "Qaysi biri kerak bo‘lsa ham, tartib bir xil: siz aytasiz, men reja tuzaman, siz tasdiqlaysiz va ish boshlanadi.",
    start: "Buyurtma berish",
    website: {
      title: "Saytlar",
      body: "Tez ochiladigan, telefonda qulay va mijoz olib keladigan saytlar.",
      points: [
        "Lending va portfolio saytlar",
        "Onlayn to‘lovli internet do‘konlar",
        "Navbatga yozilish va ariza shakllari",
        "O‘zingiz boshqaradigan admin panel",
      ],
    },
    bot: {
      title: "Telegram botlar",
      body: "Biznesingiz Telegram ichida: siz dam olayotganda ham buyurtma qabul qiladi va mijozlarga javob beradi.",
      points: [
        "Do‘kon va buyurtma botlari",
        "Navbatga yozish va eslatmalar",
        "Chatning o‘zida to‘lov",
        "To‘liq interfeysli Mini App",
      ],
    },
    other: {
      title: "Boshqa ishlar",
      body: "Takrorlanadigan ishlarni avtomatlashtirish, xizmatlarni bir-biriga ulash yoki chala qolgan loyihani oxiriga yetkazish.",
      points: [
        "Avtomatlashtirish skriptlari",
        "Xizmatlarni o‘zaro ulash (API)",
        "Ma’lumot yig‘ish va saralash",
        "Mavjud loyihani tuzatish yoki tugatish",
      ],
    },
  },

  work: {
    eyebrow: "Loyihalar",
    title: "Haqiqiy loyihalar —",
    accent: "hozir ishlab turibdi.",
    lead: "Bu chizilgan namunalar emas, balki haqiqiy mijozlar va foydalanuvchilar uchun qilingan sayt va botlar. Istalganini ochib, nima qilishini ko‘ring.",
    open: "Batafsil",
    allTitle: "Hammasini ko‘rish",
    allBody: "{count} ta loyiha — saytlar, Telegram botlar va boshqalar, skrinshot va tafsilotlari bilan.",
    all: "Barcha loyihalar",
  },

  projects: {
    metaTitle: "Loyihalar",
    metaDescription:
      "IT-Network qilgan saytlar, Telegram botlar va boshqa loyihalar — har birining skrinshotlari va nima qilishi haqida.",
    eyebrow: "Portfolio",
    title: "Qilingan",
    accent: "loyihalar.",
    lead: "Saytlar, Telegram botlar va boshqa ishlar — har biri haqiqiy foydalanuvchilar uchun qilingan. Loyihani ochib, nima qilishini va undagi mening ishimni ko‘ring.",
    filterAll: "Hammasi",
    filters: {
      website: "Saytlar",
      telegram_bot: "Telegram botlar",
      other: "Boshqa",
    },
    open: "Ko‘rish",
    about: "Loyiha haqida",
    features: "Nima qila oladi",
    role: "Mening ishim",
    stack: "Texnologiyalar",
    year: "Yil",
    type: "Turi",
    links: "Havolalar",
    screens: "Ekranlar",
    similar: "Shunga o‘xshashini buyurtma qilish",
    back: "Barcha loyihalar",
    next: "Keyingi loyiha",
    ctaTitle: "Sizga ham shunday loyiha kerakmi?",
    ctaBody: "G‘oyangizni yozing — bir kun ichida narx va muddat bilan javob beraman.",
    cta: "Buyurtma berish",
  },

  styles: {
    eyebrow: "10 ta uslub",
    title: "Ko‘rinishini tanlang.",
    accent: "Dizayn atamalari shart emas.",
    lead: "Suhbat davomida uslublarni jonli namunada ko‘rasiz va yoqqanini tanlaysiz. Ikkilansangiz, shuni ayting — biznesingizga mosini o‘zim tanlab beraman.",
    note: "Aylantirish uchun suring · Uslubni bosib, buyurtmani boshlang",
    noteTouch: "Ko‘rish uchun suring · Uslubni bosib, buyurtmani boshlang",
    requestAria: "«{label}» uslubida buyurtma berish",
  },

  process: {
    eyebrow: "Ish tartibi",
    title: "To‘rt qadam,",
    accent: "to‘lov — eng oxirida.",
    lead: "Avval tayyor loyihani ko‘rasiz, keyin to‘laysiz. Shuning uchun xavf sizda emas, menda.",
    steps: [
      {
        title: "G‘oyangizni ayting",
        body: "Chatni oching va nima kerakligini o‘zingizga qulay tarzda yozing. Yordamchi bir nechta oddiy savol beradi, dizayn variantlarini ko‘rsatadi va texnik topshiriqni o‘zi tuzadi.",
        meta: "Taxminan 2 daqiqa",
      },
      {
        title: "Narx va muddatni aytaman",
        body: "Topshiriqni diqqat bilan o‘qib, aniq narx va real muddat bilan qaytaman. Agar bu ishni yaxshi qila olmasam, buni ochiq aytaman.",
        meta: "Odatda bir kun ichida",
      },
      {
        title: "Ishni bajaraman",
        body: "Jarayon davomida natijani ko‘rib borasiz va o‘zgartirish so‘rashingiz mumkin — oxirigacha kutib o‘tirmasdan.",
        meta: "Muddat oldindan kelishiladi",
      },
      {
        title: "Ko‘rasiz, keyin to‘laysiz",
        body: "Tayyor loyihani bemalol sinab ko‘rasiz. Hammasi sizga ma’qul bo‘lgandagina to‘lov qilasiz.",
        meta: "Siz uchun xavfsiz",
      },
    ],
  },

  faq: {
    eyebrow: "Savollar",
    title: "Ko‘p beriladigan",
    accent: "savollar.",
    items: [
      {
        q: "Rostdan ham oxirida to‘laymanmi?",
        a: "Ha. Pul to‘lashdan oldin tayyor loyiha ishlayotganini o‘z ko‘zingiz bilan ko‘rasiz. Katta loyihalarni bosqichlarga bo‘lamiz — har bir bosqich ham shu tartibda.",
      },
      {
        q: "Natija yoqmasa-chi?",
        a: "Demak, ish hali tugamagan. Jarayondagi o‘zgartirishlar narxga kiradi. Agar natija kelishganimizdek bo‘lmasa va men uni tuzata olmasam, siz to‘lamaysiz.",
      },
      {
        q: "Loyiha qancha turadi?",
        a: "Nima qilishiga bog‘liq: oddiy lending bilan to‘liq internet do‘kon — butunlay boshqa ishlar. Buyurtma qoldiring — ish boshlanishidan oldin aniq narxni bilasiz va keyin u o‘zgarmaydi.",
      },
      {
        q: "Texnikani umuman tushunmayman. Bu muammo emasmi?",
        a: "Yo‘q. Yordamchi aynan shunday mijozlar uchun qilingan. Nima xohlayotganingizni oddiy so‘zlar bilan ayting — u texnik savol bermaydi, dizaynni esa rasmlar bilan ko‘rsatadi.",
      },
      {
        q: "Tayyor loyiha kimniki bo‘ladi?",
        a: "Sizniki. Kod, dizayn va barcha akkauntlar ish oxirida sizga topshiriladi. Loyiha ishlashi uchun menga bog‘lanib qolmaysiz.",
      },
      {
        q: "Mavjud loyihani tuzatib yoki tugatib berasizmi?",
        a: "Ko‘pincha ha. Buyurtmada «Boshqa ish»ni tanlang va nima borligini, nimasi ishlamayotganini yozing. Tuzatib bo‘lmaydigan bo‘lsa, ochiq aytaman.",
      },
      {
        q: "Nega mobil ilovalar hozircha yopiq?",
        a: "To‘rtta ishni o‘rtacha qilgandan ko‘ra, uchtasini yaxshi qilgan afzal. Mobil ilovalarni ham shu darajada qila oladigan bo‘lganimda ochaman.",
      },
    ],
  },

  cta: {
    eyebrow: "Boshlashga tayyormisiz?",
    titleA: "G‘oyangizni ayting.",
    titleB: "To‘lashdan oldin ko‘ring.",
    lead: "Ikki daqiqalik savol-javob, hech qanday majburiyat yo‘q. Bir kun ichida o‘zim javob beraman.",
    button: "Buyurtma berish",
  },

  footer: {
    blurb: "Saytlar, Telegram botlar va avtomatlashtirish — puxta qilingan, o‘z vaqtida topshirilgan.",
    explore: "Bo‘limlar",
    rights: "Barcha huquqlar himoyalangan.",
    admin: "Admin",
  },

  kinds: {
    heading: "Nima qilamiz?",
    lead: "Turini tanlang — keyin bir nechta oddiy savol beraman. Texnik bilim kerak emas, taxminan ikki daqiqa vaqt oladi.",
    footnote: "Buyurtma qoldirish bepul va sizni hech narsaga majburlamaydi.",
    soon: "Tez orada",
    website: {
      label: "Sayt",
      tagline: "Lending, do‘kon, kabinet",
      blurb:
        "Brauzerda ochiladigan sayt: bir sahifali lendingdan to to‘lov va admin paneli bor internet do‘kongacha.",
      examples: ["Lending", "Internet do‘kon", "Portfolio"],
      starters: [
        "Restoranim uchun menyu va stol band qilish sayti",
        "Do‘konim uchun mahsulotlar katalogi",
        "O‘zim haqimda portfolio sayt",
      ],
    },
    telegram_bot: {
      label: "Telegram bot",
      tagline: "Do‘kon, navbat, avtomatlashtirish",
      blurb:
        "Mijozlaringiz Telegramda yozishadigan bot: buyurtma oladi, savollarga javob beradi, to‘lov qabul qiladi va sizga xabar beradi.",
      examples: ["Do‘kon bot", "Navbat bot", "Yordam bot"],
      starters: [
        "Kiyim do‘konim uchun buyurtma boti",
        "Sartaroshxonaga navbatga yozish boti",
        "Kanalimga obunani tekshiradigan bot",
      ],
    },
    other: {
      label: "Boshqa ish",
      tagline: "Skript, integratsiya, tuzatish",
      blurb:
        "Avtomatlashtirish skriptlari, API integratsiyalar, ma’lumot yig‘ish, chala qolgan loyihani tugatish yoki tuzatish.",
      examples: ["Avtomatlashtirish", "Integratsiya", "Parser"],
      starters: [
        "Excel hisobotlarni avtomatik tayyorlash",
        "Saytimni Telegram bilan ulash",
        "Ishlamay qolgan loyihamni tuzatish",
      ],
    },
    mobile_app: {
      label: "Mobil ilova",
      tagline: "iOS va Android",
      blurb: "iOS va Android uchun ilovalar. Hozircha buyurtma qabul qilinmaydi — tez orada ochiladi.",
      examples: ["iOS", "Android", "Flutter"],
      starters: [],
    },
  },

  chat: {
    headerSuffix: "buyurtmasi",
    headerHint: "O‘z so‘zlaringiz bilan javob bering — qolganini o‘zim tartibga solaman.",
    back: "Turlarga qaytish",
    placeholder: "Javobingizni yozing…",
    send: "Yuborish",
    privacy: "Ma’lumotlaringiz faqat shu buyurtma bo‘yicha bog‘lanish uchun ishlatiladi.",
    greetingWebsite:
      "Assalomu alaykum! Keling, sizga qanday sayt kerakligini aniqlab olamiz.\n\nNimani o‘ylab yuribsiz? O‘zingizga qulay tarzda, bilganingizcha yozing.",
    greetingBot:
      "Assalomu alaykum! Keling, botingiz nima qilishi kerakligini aniqlab olamiz.\n\nBot siz yoki mijozlaringiz uchun nima qilsin? Oddiy so‘zlar bilan yozavering.",
    greetingOther:
      "Assalomu alaykum! Nima qilish kerakligini yozing.\n\nBu skript, integratsiya, ishlamay qolgan narsani tuzatish yoki boshqa birov boshlagan loyihani tugatish bo‘lishi mumkin.",
    greetingSimilar:
      "Assalomu alaykum! «{project}»ga o‘xshash loyiha kerak ekan — zo‘r.\n\nSizning loyihangiz nima qilishi kerak va kimlar uchun? O‘zingizga qulay tarzda yozing.",
    similarRef: "Portfoliodagi «{project}» loyihasiga o‘xshash",
    startersTitle: "Yoki misoldan boshlang:",
    stages: ["G‘oya", "Dizayn", "Tafsilotlar", "Aloqa", "Byudjet", "Tasdiq"],
    errorGeneric: "Nimadir xato ketdi. Qaytadan urinib ko‘ring.",
    errorSend: "Buyurtmani yuborib bo‘lmadi. Qaytadan urinib ko‘ring.",
  },

  design: {
    notSure: "Bilmadim — o‘zingiz tanlang",
    notSureEcho: "Aniq bilmayman — mosini o‘zingiz tanlang",
    pickEcho: "Menga «{label}» uslubi yoqdi.",
  },

  contact: {
    name: "Ismingiz",
    namePlaceholder: "Masalan, Bekzod",
    nameError: "Ismingizni yozing.",
    method: "Qanday bog‘lanay?",
    telegram: "Telegram",
    phone: "Telefon",
    email: "Email",
    valueError: "{method} ma’lumotini yozing.",
    when: "Qachon gaplashish qulay?",
    slots: ["Istalgan vaqt", "Ertalab", "Tushdan keyin", "Kechqurun", "Dam olish kunlari"],
    exactPlaceholder: "Aniqroq vaqt (ixtiyoriy): masalan, ish kunlari 18:00 dan keyin",
    continue: "Davom etish",
    echo: "Ismim {name}. Bog‘lanish uchun: {method} — {value}. Gaplashish uchun qulay vaqt: {availability}.",
    anytime: "istalgan vaqt",
  },

  budget: {
    currency: "Valyuta",
    customPlaceholder: "Yoki o‘z summangizni yozing…",
    send: "Yuborish",
    dontKnow: "Bilmayman — o‘zingiz ayting",
    dontKnowEcho: "Rostini aytsam, bu qancha turishini bilmayman.",
    dontKnowNote: "Mijoz hali bilmaydi",
    bandEcho: "Byudjetim taxminan {band}.",
  },

  summary: {
    heading: "Topshiriq",
    project: "Loyiha",
    about: "Tavsif",
    features: "Imkoniyatlar",
    scope: "Tarkibi",
    style: "Uslub",
    audience: "Kim uchun",
    languages: "Tillar",
    timing: "Muddat",
    likes: "Namuna",
    contact: "Aloqa",
    free: "Qulay vaqt",
    budget: "Byudjet",
    budgetUnknown: "Hali aniq emas — narxni siz aytasiz",
    budgetNone: "Ko‘rsatilmagan",
    edit: "O‘zgartirish kiritish",
    confirm: "Hammasi to‘g‘ri — yuborish",
    sending: "Yuborilmoqda…",
  },

  success: {
    title: "Rahmat! Buyurtmangiz qabul qilindi.",
    bodyA: "Ko‘rib chiqib, sizga shu orqali javob beraman:",
    bodyB: " — odatda bir kun ichida. Buyurtma raqamini saqlab qo‘ying.",
    copied: "nusxa olindi",
    nextTitle: "Endi nima bo‘ladi",
    next: [
      "Topshiriqni o‘qib chiqaman",
      "Narx va muddat bilan bog‘lanaman",
      "Kelishsak, ishni boshlayman",
    ],
    done: "Yopish",
  },
};
