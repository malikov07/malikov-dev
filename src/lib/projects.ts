import type { ProjectKind } from "./catalog";
import type { Locale } from "./i18n/config";

/**
 * The portfolio: projects that are built and in use, shown on /projects and
 * in the homepage gallery.
 *
 * Everything here is a claim about real work, so it stays factual — no client
 * names that weren't public, no invented numbers. Figures carry the date they
 * were read (`asOf`) when they can drift. Screenshots in /public/projects were
 * taken from the live sites, or rendered from the project's own files.
 *
 * Each text field holds all three languages side by side, so a project is
 * edited in one place rather than across three dictionaries.
 */

type L = Record<Locale, string>;
type LList = Record<Locale, string[]>;

export type Shot = {
  src: string;
  /** How it is framed: a browser window, a phone, or a vertical video still. */
  frame: "browser" | "phone" | "reel";
  /** Shown in the browser frame's address bar. */
  url?: string;
  alt: L;
};

export type Project = {
  slug: string;
  kind: ProjectKind;
  year: string;
  title: L;
  tagline: L;
  /** One or two sentences, for the cards. */
  summary: L;
  /** The longer story on the project's own page. */
  body: L;
  features: LList;
  facts: { value: string; label: L }[];
  /** When the facts were read, for figures that change. */
  asOf?: L;
  role: L;
  stack: string[];
  links: { href: string; label: L }[];
  shots: Shot[];
  /** The tile behind the cover. */
  tone: string;
  /** A drawn cover instead of screenshots, for work with no screen to show. */
  scene?: "dorm-bot";
  /** A short silent loop, for work that is itself video. */
  video?: string;
};

const same = (s: string): L => ({ en: s, ru: s, uz: s });

export const PROJECTS: Project[] = [
  {
    slug: "imkon-trip",
    kind: "website",
    year: "2026",
    title: same("Imkon Trip"),
    tagline: {
      en: "A tour operator's website, booking platform and wallet bot",
      ru: "Сайт туроператора, платформа бронирования и бот-кошелёк",
      uz: "Turoperator uchun sayt, bron platformasi va hamyon-bot",
    },
    summary: {
      en: "The whole online side of a tour operator: the public website, a booking platform for travel agencies, and a Telegram wallet bot topped up through Click.",
      ru: "Вся онлайн-часть туроператора: сайт для клиентов, платформа бронирования для турагентств и Telegram-бот-кошелёк с пополнением через Click.",
      uz: "Turoperatorning butun onlayn qismi: mijozlar uchun sayt, turagentliklar uchun bron platformasi va Click orqali to‘ldiriladigan Telegram hamyon-bot.",
    },
    body: {
      en: "Travel agencies find and book the operator's tours themselves. The platform prices every combination of dates, room, meals and travellers on the fly, pulls live hotel prices from Ratehawk, and follows each order from booking to payment: unpaid orders are cancelled automatically after their deadline, and every order has its own chat with the operator. The public website shows the destinations and sends its requests straight into the admin panel.",
      ru: "Турагентства сами находят и бронируют туры оператора. Платформа считает цену для любого сочетания дат, номера, питания и состава туристов, подтягивает живые цены отелей из Ratehawk и ведёт заказ от брони до оплаты: неоплаченные заказы отменяются автоматически после дедлайна, а у каждого заказа есть свой чат с оператором. Сайт для клиентов показывает направления и отправляет заявки прямо в админ-панель.",
      uz: "Turagentliklar operatorning turlarini o‘zlari topib, bron qilishadi. Platforma sana, xona, ovqatlanish va sayohatchilar soni bo‘yicha har qanday variant narxini o‘zi hisoblaydi, mehmonxonalarning jonli narxlarini Ratehawk’dan oladi va buyurtmani brondan to‘lovgacha kuzatib boradi: muddatida to‘lanmagan buyurtma avtomatik bekor bo‘ladi, har bir buyurtmaning operator bilan alohida chati bor. Mijozlar uchun sayt yo‘nalishlarni ko‘rsatadi va arizalarni to‘g‘ridan-to‘g‘ri admin panelga yuboradi.",
    },
    features: {
      en: [
        "Tour search priced for the exact dates and group",
        "Live hotel prices from the Ratehawk API",
        "Payment deadlines, automatic cancellation, a chat per order",
        "Public website in Uzbek, Russian and English",
        "Telegram wallet bot with Click top-ups",
        "Daily encrypted backups sent to Telegram",
      ],
      ru: [
        "Поиск туров с ценой под точные даты и состав",
        "Живые цены отелей через API Ratehawk",
        "Сроки оплаты, автоотмена и чат по каждому заказу",
        "Сайт на узбекском, русском и английском",
        "Telegram-бот-кошелёк с пополнением через Click",
        "Ежедневные зашифрованные бэкапы в Telegram",
      ],
      uz: [
        "Aniq sana va guruh uchun narx bilan tur qidirish",
        "Ratehawk API orqali mehmonxonalarning jonli narxlari",
        "To‘lov muddati, avtomatik bekor qilish, har buyurtmaga chat",
        "O‘zbek, rus va ingliz tilidagi sayt",
        "Click orqali to‘ldiriladigan Telegram hamyon-bot",
        "Har kuni Telegramga shifrlangan zaxira nusxa",
      ],
    },
    facts: [
      { value: "4", label: { en: "services online", ru: "сервиса в работе", uz: "ta servis ishlamoqda" } },
      { value: "3", label: { en: "languages", ru: "языка", uz: "ta til" } },
      { value: "3", label: { en: "pricing modes", ru: "режима цен", uz: "xil narx rejimi" } },
    ],
    role: {
      en: "Backend, booking platform, website, wallet bot and the server setup.",
      ru: "Бэкенд, платформа бронирования, сайт, бот-кошелёк и настройка сервера.",
      uz: "Backend, bron platformasi, sayt, hamyon-bot va serverni sozlash.",
    },
    stack: ["Django", "React", "PostgreSQL", "Docker", "Telegram Bot API", "Click", "Ratehawk API"],
    links: [
      { href: "https://imkontrip.uz", label: same("imkontrip.uz") },
      { href: "https://booking.imkontrip.uz", label: same("booking.imkontrip.uz") },
    ],
    shots: [
      {
        src: "/projects/imkontrip-landing.webp",
        frame: "browser",
        url: "imkontrip.uz",
        alt: {
          en: "Imkon Trip website: hero with a photo of Gur-e-Amir in Samarkand",
          ru: "Сайт Imkon Trip: первый экран с фото Гур-Эмира в Самарканде",
          uz: "Imkon Trip sayti: Samarqanddagi Go‘ri Amir surati tushirilgan birinchi ekran",
        },
      },
      {
        src: "/projects/imkontrip-landing-m.webp",
        frame: "phone",
        alt: {
          en: "Imkon Trip website on a phone",
          ru: "Сайт Imkon Trip на телефоне",
          uz: "Imkon Trip sayti telefonda",
        },
      },
      {
        src: "/projects/imkontrip-booking.webp",
        frame: "browser",
        url: "booking.imkontrip.uz",
        alt: {
          en: "Imkon Trip booking platform: tour search with filters",
          ru: "Платформа бронирования Imkon Trip: поиск туров с фильтрами",
          uz: "Imkon Trip bron platformasi: filtrlar bilan tur qidirish",
        },
      },
    ],
    tone: "linear-gradient(140deg, #0b3bd6 0%, #2a8cff 55%, #6cd3ff 100%)",
  },

  {
    slug: "smartdrive",
    kind: "website",
    year: "2026",
    title: same("SmartDrive"),
    tagline: {
      en: "A platform for drivers and car-service workshops",
      ru: "Платформа для водителей и автосервисов",
      uz: "Haydovchilar va avtoservislar uchun platforma",
    },
    summary: {
      en: "Drivers see their car's real mileage and get reminded before an oil change; workshops keep clients, services, debts and stock in one place.",
      ru: "Водители видят реальный пробег машины и получают напоминание перед заменой масла; автосервисы ведут клиентов, услуги, долги и склад в одном месте.",
      uz: "Haydovchi mashinasining haqiqiy probegini ko‘radi va moy almashtirishdan oldin eslatma oladi; avtoservis esa mijozlar, xizmatlar, qarzlar va omborni bir joyda yuritadi.",
    },
    body: {
      en: "The app counts a car's mileage from GPS and sends a push notification before the next oil change is due. Workshops log every service, keep their clients and debts, and run a full warehouse — purchases, sales and stock-takes — with separate permissions for each member of staff. People sign in with a phone number and an SMS code, and the admin panel can notify every user at once or a single person.",
      ru: "Приложение считает пробег по GPS и присылает push-уведомление перед очередной заменой масла. Автосервисы записывают каждую услугу, ведут клиентов и долги и полноценный склад — закупки, продажи и инвентаризацию — с отдельными правами для каждого сотрудника. Вход — по номеру телефона и SMS-коду, а админ-панель может отправить уведомление всем пользователям сразу или одному человеку.",
      uz: "Ilova mashina probegini GPS orqali hisoblaydi va navbatdagi moy almashtirishdan oldin push-xabar yuboradi. Avtoservislar har bir xizmatni yozib boradi, mijozlar va qarzlarni yuritadi, to‘liq ombor bilan ishlaydi — xarid, sotuv va inventarizatsiya — har bir xodimga alohida huquqlar bilan. Tizimga telefon raqami va SMS-kod orqali kiriladi, admin panel esa barcha foydalanuvchilarga yoki bitta odamga xabar yubora oladi.",
    },
    features: {
      en: [
        "Mileage counted from GPS",
        "Oil-change reminders by push notification",
        "Sign-in by phone number and SMS code",
        "Workshop panel: clients, services, debts",
        "Warehouse: purchases, sales, stock-takes",
        "Admin panel with notifications to users",
      ],
      ru: [
        "Пробег считается по GPS",
        "Напоминания о замене масла через push",
        "Вход по номеру телефона и SMS-коду",
        "Панель сервиса: клиенты, услуги, долги",
        "Склад: закупки, продажи, инвентаризация",
        "Админ-панель с рассылкой уведомлений",
      ],
      uz: [
        "Probeg GPS orqali hisoblanadi",
        "Moy almashtirish haqida push-eslatmalar",
        "Telefon raqami va SMS-kod orqali kirish",
        "Servis paneli: mijozlar, xizmatlar, qarzlar",
        "Ombor: xarid, sotuv, inventarizatsiya",
        "Foydalanuvchilarga xabar yuboradigan admin panel",
      ],
    },
    facts: [
      { value: "GPS", label: { en: "mileage, automatically", ru: "пробег автоматически", uz: "probeg avtomatik" } },
      { value: "2", label: { en: "apps: drivers & workshops", ru: "приложения: водители и сервисы", uz: "ilova: haydovchi va servis" } },
      { value: "3", label: { en: "languages", ru: "языка", uz: "ta til" } },
    ],
    role: {
      en: "Server and API, the web panels, the admin and the website. The mobile apps run on this API.",
      ru: "Сервер и API, веб-панели, админка и сайт. Мобильные приложения работают на этом API.",
      uz: "Server va API, veb-panellar, admin va sayt. Mobil ilovalar shu API ustida ishlaydi.",
    },
    stack: ["Django REST Framework", "PostgreSQL", "React", "Tailwind CSS", "Firebase Cloud Messaging", "SMS gateway"],
    links: [{ href: "https://smart-drive.uz", label: same("smart-drive.uz") }],
    shots: [
      {
        src: "/projects/smartdrive.webp",
        frame: "browser",
        url: "smart-drive.uz",
        alt: {
          en: "SmartDrive website with the driver and workshop app screens",
          ru: "Сайт SmartDrive с экранами приложений для водителя и сервиса",
          uz: "SmartDrive sayti: haydovchi va servis ilovalari ekranlari",
        },
      },
      {
        src: "/projects/smartdrive-m.webp",
        frame: "phone",
        alt: {
          en: "SmartDrive website on a phone",
          ru: "Сайт SmartDrive на телефоне",
          uz: "SmartDrive sayti telefonda",
        },
      },
    ],
    tone: "linear-gradient(140deg, #3730a3 0%, #6d5dfc 55%, #b78bff 100%)",
  },

  {
    slug: "topilmalar",
    kind: "website",
    year: "2026",
    title: same("Topilmalar"),
    tagline: {
      en: "Lost & found for Turin Polytechnic University",
      ru: "Бюро находок Туринского политехнического университета",
      uz: "Turin politexnika universiteti uchun topilmalar platformasi",
    },
    summary: {
      en: "Students post what they lost or found — with photos and a spot on the map — and search everyone else's posts.",
      ru: "Студенты публикуют, что потеряли или нашли, — с фото и местом на карте — и ищут среди чужих объявлений.",
      uz: "Talabalar yo‘qotgan yoki topgan narsasini surat va xaritadagi joyi bilan e’lon qiladi hamda boshqalarning e’lonlari orasidan qidiradi.",
    },
    body: {
      en: "Instead of a message that sinks in a group chat within minutes, every lost or found item gets its own page: photos, where it was, and how to reach the person who posted it. Posts can be searched and filtered, the place is marked on a map, and people sign in with their Google account.",
      ru: "Вместо сообщения, которое через пару минут тонет в общем чате, у каждой потерянной или найденной вещи своя страница: фото, где это было и как связаться с автором. Объявления можно искать и фильтровать, место отмечается на карте, а вход — через Google-аккаунт.",
      uz: "Guruh chatida bir necha daqiqada yo‘qolib ketadigan xabar o‘rniga, har bir yo‘qolgan yoki topilgan narsaning o‘z sahifasi bor: suratlar, qayerda bo‘lgani va e’lon egasi bilan qanday bog‘lanish. E’lonlarni qidirish va saralash mumkin, joyi xaritada belgilanadi, tizimga Google akkaunt orqali kiriladi.",
    },
    features: {
      en: [
        "Post a lost or found item with photos",
        "Mark the place on a map",
        "Search and filters",
        "Sign in with Google",
        "Several interface languages",
        "Comfortable on a phone",
      ],
      ru: [
        "Объявление о потере или находке с фото",
        "Место отмечается на карте",
        "Поиск и фильтры",
        "Вход через Google",
        "Несколько языков интерфейса",
        "Удобно с телефона",
      ],
      uz: [
        "Yo‘qotilgan yoki topilgan narsa haqida suratli e’lon",
        "Joyni xaritada belgilash",
        "Qidiruv va filtrlar",
        "Google orqali kirish",
        "Bir nechta interfeys tili",
        "Telefonda qulay",
      ],
    },
    facts: [
      { value: "115", label: { en: "listings posted", ru: "объявлений", uz: "ta e’lon" } },
      { value: "78", label: { en: "users", ru: "пользователей", uz: "ta foydalanuvchi" } },
      { value: "6", label: { en: "items back with owners", ru: "вещей вернулись к владельцам", uz: "ta buyum egasiga qaytdi" } },
    ],
    asOf: { en: "Figures from the live site, November 2026.", ru: "Данные с сайта, ноябрь 2026.", uz: "Raqamlar saytdan olingan, 2026-yil noyabr." },
    role: {
      en: "Full build: interface, server, map and Google sign-in.",
      ru: "Полностью: интерфейс, сервер, карта и вход через Google.",
      uz: "To‘liq: interfeys, server, xarita va Google orqali kirish.",
    },
    stack: ["React", "Vite", "Tailwind CSS", "Django REST Framework", "PostgreSQL", "Celery", "Leaflet"],
    links: [{ href: "https://topilmalar.polito.uz", label: same("topilmalar.polito.uz") }],
    shots: [
      {
        src: "/projects/topilmalar.webp",
        frame: "browser",
        url: "topilmalar.polito.uz",
        alt: {
          en: "Topilmalar home page with photos of found items",
          ru: "Главная Topilmalar с фотографиями найденных вещей",
          uz: "Topilmalar bosh sahifasi: topilgan buyumlar suratlari",
        },
      },
      {
        src: "/projects/topilmalar-m.webp",
        frame: "phone",
        alt: {
          en: "Topilmalar on a phone",
          ru: "Topilmalar на телефоне",
          uz: "Topilmalar telefonda",
        },
      },
    ],
    tone: "linear-gradient(140deg, #0f766e 0%, #14b8a6 55%, #6cf2c8 100%)",
  },

  {
    slug: "ttpu-timetable-bot",
    kind: "telegram_bot",
    year: "2026",
    title: { en: "TTPU Timetable Bot", ru: "Бот расписания ТТПУ", uz: "TTPU dars jadvali boti" },
    tagline: {
      en: "A Telegram bot that reports timetable changes",
      ru: "Telegram-бот, который сообщает об изменениях в расписании",
      uz: "Dars jadvalidagi o‘zgarishlarni xabar qiladigan Telegram bot",
    },
    summary: {
      en: "Follow your group or your own name, and the bot messages you the moment a lesson moves, changes room or is cancelled.",
      ru: "Подпишитесь на свою группу или на своё имя — и бот напишет, как только пара перенесётся, сменит аудиторию или отменится.",
      uz: "Guruhingiz yoki ismingizni kuzating — dars ko‘chsa, xonasi o‘zgarsa yoki bekor bo‘lsa, bot darhol xabar beradi.",
    },
    body: {
      en: "The university publishes its timetable on EduPage, which never tells anyone what changed. The bot checks the whole timetable every 10 minutes and sends each student and teacher a short message about their own lessons only — the old time or room crossed out, the new one in bold. It also shows today's, tomorrow's and the week's lessons, and can be added to a group chat so the whole class hears at once.",
      ru: "Университет публикует расписание в EduPage, который никому не сообщает об изменениях. Бот проверяет всё расписание каждые 10 минут и отправляет каждому студенту и преподавателю короткое сообщение только об их парах — старое время или аудитория зачёркнуты, новые выделены. Ещё он показывает пары на сегодня, завтра и неделю и работает в групповых чатах, чтобы узнавал сразу весь класс.",
      uz: "Universitet dars jadvalini EduPage’da e’lon qiladi, u esa nima o‘zgarganini hech kimga aytmaydi. Bot butun jadvalni har 10 daqiqada tekshiradi va har bir talaba va o‘qituvchiga faqat o‘z darslari haqida qisqa xabar yuboradi — eski vaqt yoki xona chizib qo‘yilgan, yangisi qalin harfda. Bugungi, ertangi va haftalik darslarni ham ko‘rsatadi, guruh chatiga qo‘shilsa, butun guruh birdaniga xabar topadi.",
    },
    features: {
      en: [
        "Follow a group or a teacher in two taps",
        "Messages about moved, cancelled and new lessons",
        "Today, tomorrow and the week on request",
        "Works in group chats",
        "Separate messages for students and teachers",
      ],
      ru: [
        "Подписка на группу или преподавателя в два нажатия",
        "Сообщения о перенесённых, отменённых и новых парах",
        "Пары на сегодня, завтра и неделю",
        "Работает в групповых чатах",
        "Отдельные сообщения для студентов и преподавателей",
      ],
      uz: [
        "Guruh yoki o‘qituvchini ikki bosishda kuzatish",
        "Ko‘chgan, bekor qilingan va yangi darslar haqida xabar",
        "Bugungi, ertangi va haftalik jadval",
        "Guruh chatlarida ishlaydi",
        "Talaba va o‘qituvchiga alohida xabarlar",
      ],
    },
    facts: [
      { value: "10", label: { en: "minutes between checks", ru: "минут между проверками", uz: "daqiqada bir tekshiradi" } },
      { value: "24/7", label: { en: "running since September 2026", ru: "работает с сентября 2026", uz: "2026-yil sentyabrdan beri" } },
      { value: "2", label: { en: "audiences: students & teachers", ru: "аудитории: студенты и преподаватели", uz: "auditoriya: talaba va o‘qituvchi" } },
    ],
    role: {
      en: "Backend and bot logic. The interface was designed by Asilbek Ahmadaliyev.",
      ru: "Бэкенд и логика бота. Интерфейс — Асилбек Ахмадалиев.",
      uz: "Backend va bot mantiqi. Interfeys — Asilbek Ahmadaliyev.",
    },
    stack: ["Python", "Telegram Bot API", "EduPage", "Linux · systemd"],
    links: [{ href: "https://t.me/ttpu_timetable_uzbot", label: same("@ttpu_timetable_uzbot") }],
    shots: [
      {
        src: "/projects/ttpu-timetable-04-today.webp",
        frame: "phone",
        alt: { en: "Today's lessons for group IT1-26", ru: "Пары группы IT1-26 на сегодня", uz: "IT1-26 guruhining bugungi darslari" },
      },
      {
        src: "/projects/ttpu-timetable-01-start.webp",
        frame: "phone",
        alt: { en: "The bot's start screen", ru: "Стартовый экран бота", uz: "Botning boshlang‘ich ekrani" },
      },
      {
        src: "/projects/ttpu-timetable-05-following.webp",
        frame: "phone",
        alt: { en: "Timetables the user follows", ru: "Расписания, на которые подписан пользователь", uz: "Foydalanuvchi kuzatayotgan jadvallar" },
      },
    ],
    tone: "linear-gradient(140deg, #1d4ed8 0%, #3f8cff 50%, #6cf2c8 100%)",
  },

  {
    slug: "ttpu-dormitory-bot",
    kind: "telegram_bot",
    year: "2026",
    title: { en: "TTPU Dormitory Bot", ru: "Бот общежития ТТПУ", uz: "TTPU yotoqxona boti" },
    tagline: {
      en: "The university's dormitory admission, run through Telegram",
      ru: "Заселение в общежитие университета — через Telegram",
      uz: "Universitet yotoqxonasiga qabul — Telegram orqali",
    },
    summary: {
      en: "Students applied from their phones, tutors decided in a spreadsheet, and the bot told every applicant their result in their own language.",
      ru: "Студенты подавали заявки с телефона, тьюторы решали в таблице, а бот сообщал каждому результат на его языке.",
      uz: "Talabalar arizani telefondan topshirdi, tyutorlar jadvalda qaror qildi, bot esa har bir arizachiga natijani o‘z tilida yetkazdi.",
    },
    body: {
      en: "Each application went straight into a shared Google Sheet and, with its documents, into a private channel for the tutors. The bot watched the sheet: as soon as the tutors finished a row, it sent the student an interview invitation, an acceptance, or a refusal with the reason — translated into the student's language. No paper forms, no messaging students one by one, and every application recorded in one place.",
      ru: "Каждая заявка сразу попадала в общую Google-таблицу, а вместе с документами — в закрытый канал для тьюторов. Бот следил за таблицей: как только тьюторы заполняли строку, студент получал приглашение на собеседование, решение о заселении или отказ с причиной — на своём языке. Никаких бумажных анкет и рассылки вручную, все заявки в одном месте.",
      uz: "Har bir ariza darhol umumiy Google jadvalga, hujjatlari bilan birga esa tyutorlar uchun yopiq kanalga tushdi. Bot jadvalni kuzatib turdi: tyutorlar qatorni to‘ldirishi bilan talabaga suhbatga taklif, qabul haqida xabar yoki sababi ko‘rsatilgan rad javobi uning o‘z tilida yuborildi. Qog‘oz anketa ham, har kimga alohida yozish ham kerak bo‘lmadi — barcha arizalar bir joyda.",
    },
    features: {
      en: [
        "A guided form that checks every field",
        "Uzbek, Russian and English",
        "Documents stored in Google Drive",
        "Every application in Google Sheets",
        "Results sent automatically",
        "Interview lists and daily reports for tutors",
      ],
      ru: [
        "Пошаговая анкета с проверкой каждого поля",
        "Узбекский, русский и английский",
        "Документы сохраняются в Google Drive",
        "Все заявки в Google-таблице",
        "Результаты отправляются автоматически",
        "Списки на собеседование и отчёты для тьюторов",
      ],
      uz: [
        "Har bir maydonni tekshiradigan bosqichma-bosqich anketa",
        "O‘zbek, rus va ingliz tillari",
        "Hujjatlar Google Drive’da saqlanadi",
        "Barcha arizalar Google jadvalda",
        "Natijalar avtomatik yuboriladi",
        "Tyutorlar uchun suhbat ro‘yxatlari va hisobotlar",
      ],
    },
    facts: [
      { value: "409", label: { en: "applications", ru: "заявок", uz: "ta ariza" } },
      { value: "175", label: { en: "students admitted", ru: "студентов заселено", uz: "talaba qabul qilindi" } },
      { value: "366", label: { en: "results sent automatically", ru: "результатов отправлено автоматически", uz: "ta natija avtomatik yuborildi" } },
    ],
    asOf: { en: "2026 admission, as of 3 October 2026.", ru: "Приём 2026 года, на 3 октября 2026.", uz: "2026-yilgi qabul, 3-oktabr holatiga." },
    role: {
      en: "Backend and bot logic, Google Sheets integration, reports and deployment. The interface was designed by Asilbek Ahmadaliyev.",
      ru: "Бэкенд и логика бота, интеграция с Google-таблицами, отчёты и развёртывание. Интерфейс — Асилбек Ахмадалиев.",
      uz: "Backend va bot mantiqi, Google jadval bilan integratsiya, hisobotlar va serverga joylash. Interfeys — Asilbek Ahmadaliyev.",
    },
    stack: ["Python", "aiogram 3", "Google Sheets API", "Google Drive", "Gemini"],
    links: [{ href: "https://t.me/ttpu_dormitory_bot", label: same("@ttpu_dormitory_bot") }],
    shots: [],
    scene: "dorm-bot",
    tone: "linear-gradient(140deg, #172554 0%, #1e40af 50%, #3b82f6 100%)",
  },

  {
    slug: "rector-cup",
    kind: "website",
    year: "2026",
    title: same("Rector Cup 2026"),
    tagline: {
      en: "The website of a university football tournament",
      ru: "Сайт университетского футбольного турнира",
      uz: "Universitet futbol turnirining sayti",
    },
    summary: {
      en: "Fixtures, live scores, group tables, the play-off bracket and top scorers for 32 teams — kept up to date by the organisers from their phones.",
      ru: "Расписание, счёт, таблицы групп, сетка плей-офф и бомбардиры для 32 команд — организаторы обновляли всё с телефона.",
      uz: "32 jamoa uchun o‘yinlar jadvali, hisob, guruh jadvallari, pley-off to‘ri va to‘purarlar — tashkilotchilar hammasini telefondan yangilab turdi.",
    },
    body: {
      en: "The organisers enter a score once and everything else follows: group tables, the bracket and the scorers list update themselves. If a team leaves mid-tournament, its opponents' technical wins are credited automatically at each scheduled kick-off. The site also prepared matchday poster prompts and placed the real university logos on the finished posters.",
      ru: "Организаторы вводят счёт один раз — остальное считается само: таблицы групп, сетка и список бомбардиров. Если команда выбывает посреди турнира, технические победы её соперников начисляются автоматически в момент каждого запланированного матча. Ещё сайт готовил промпты для афиш игрового дня и ставил на готовые афиши настоящие логотипы университета.",
      uz: "Tashkilotchilar hisobni bir marta kiritadi — qolgani o‘zi hisoblanadi: guruh jadvallari, pley-off to‘ri va to‘purarlar ro‘yxati. Jamoa turnirdan chiqsa, raqiblarining texnik g‘alabalari har bir rejalashtirilgan o‘yin vaqtida avtomatik yoziladi. Sayt o‘yin kuni afishalari uchun prompt ham tayyorladi va tayyor afishalarga universitetning haqiqiy logotiplarini joylashtirdi.",
    },
    features: {
      en: [
        "Fixtures and live scores",
        "Group tables and the bracket, calculated automatically",
        "Top scorers list",
        "An admin area for the organisers",
        "Matchday poster tools",
        "Made for phones first",
      ],
      ru: [
        "Расписание и счёт матчей",
        "Таблицы групп и сетка считаются сами",
        "Список бомбардиров",
        "Админка для организаторов",
        "Инструменты для афиш игрового дня",
        "Сделан в первую очередь для телефона",
      ],
      uz: [
        "O‘yinlar jadvali va hisoblar",
        "Guruh jadvallari va pley-off avtomatik hisoblanadi",
        "To‘purarlar ro‘yxati",
        "Tashkilotchilar uchun admin bo‘lim",
        "O‘yin kuni afishalari uchun vositalar",
        "Avvalo telefon uchun qilingan",
      ],
    },
    facts: [
      { value: "32", label: { en: "teams", ru: "команды", uz: "ta jamoa" } },
      { value: "57", label: { en: "matches", ru: "матчей", uz: "ta o‘yin" } },
      { value: "8", label: { en: "groups", ru: "групп", uz: "ta guruh" } },
    ],
    role: {
      en: "Design and development; the site ran for the whole tournament, 5–29 October 2026.",
      ru: "Дизайн и разработка; сайт работал весь турнир, 5–29 октября 2026.",
      uz: "Dizayn va dasturlash; sayt butun turnir davomida ishladi — 2026-yil 5–29-oktabr.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    links: [],
    shots: [
      {
        src: "/projects/rector-cup.webp",
        frame: "browser",
        url: "rector-cup",
        alt: {
          en: "Rector Cup 2026 home page: last results and top scorers",
          ru: "Главная Rector Cup 2026: последние результаты и бомбардиры",
          uz: "Rector Cup 2026 bosh sahifasi: so‘nggi natijalar va to‘purarlar",
        },
      },
      {
        src: "/projects/rector-cup-m.webp",
        frame: "phone",
        alt: {
          en: "Rector Cup 2026 on a phone",
          ru: "Rector Cup 2026 на телефоне",
          uz: "Rector Cup 2026 telefonda",
        },
      },
    ],
    tone: "linear-gradient(140deg, #052e1c 0%, #15803d 55%, #a3e635 100%)",
  },

  {
    slug: "exam-trainers",
    kind: "website",
    year: "2026",
    title: { en: "Exam trainers", ru: "Тренажёры к экзаменам", uz: "Imtihon trenajyorlari" },
    tagline: {
      en: "Interactive courses built from lecture files",
      ru: "Интерактивные курсы из файлов лекций",
      uz: "Ma’ruza fayllaridan qilingan interaktiv kurslar",
    },
    summary: {
      en: "Chemistry and Mathematical Analysis courses in the browser: each topic explained simply, with worked examples, a quiz and a timed mock exam.",
      ru: "Курсы по химии и математическому анализу в браузере: каждая тема простыми словами, с разобранными примерами, тестом и пробным экзаменом.",
      uz: "Brauzerdagi kimyo va matematik analiz kurslari: har bir mavzu oddiy tilda, yechilgan misollar, test va vaqtli sinov imtihoni bilan.",
    },
    body: {
      en: "Lecture slides and past papers were turned into small courses. Each topic has a one-minute summary, step-by-step examples and a short quiz; progress is saved on the device, and the mock exam points out the topics that need more work. One lesson lets you drag sliders and watch whether an integral converges.",
      ru: "Слайды лекций и прошлые экзамены превратились в небольшие курсы. В каждой теме — краткое объяснение на минуту, пошаговые примеры и тест; прогресс сохраняется на устройстве, а пробный экзамен показывает, какие темы стоит подтянуть. В одном уроке можно двигать ползунки и смотреть, сходится ли интеграл.",
      uz: "Ma’ruza slaydlari va o‘tgan imtihonlar kichik kurslarga aylantirildi. Har bir mavzuda bir daqiqalik qisqa tushuntirish, bosqichma-bosqich misollar va test bor; natija qurilmada saqlanadi, sinov imtihoni esa qaysi mavzularni takrorlash kerakligini ko‘rsatadi. Bir darsda slayderlarni surib, integral yaqinlashadimi yoki yo‘qmi — ko‘rish mumkin.",
    },
    features: {
      en: [
        "Topics in order, with progress",
        "Step-by-step worked examples",
        "Quizzes and a timed mock exam",
        "A formula sheet",
        "Interactive graphs",
        "English and Uzbek",
      ],
      ru: [
        "Темы по порядку, с прогрессом",
        "Пошаговые разборы примеров",
        "Тесты и пробный экзамен на время",
        "Шпаргалка с формулами",
        "Интерактивные графики",
        "Английский и узбекский",
      ],
      uz: [
        "Mavzular ketma-ket, natija bilan",
        "Bosqichma-bosqich yechilgan misollar",
        "Testlar va vaqtli sinov imtihoni",
        "Formulalar varag‘i",
        "Interaktiv grafiklar",
        "Ingliz va o‘zbek tillari",
      ],
    },
    facts: [
      { value: "23", label: { en: "chemistry topics", ru: "темы по химии", uz: "ta kimyo mavzusi" } },
      { value: "14", label: { en: "analysis chapters", ru: "глав по анализу", uz: "ta analiz bobi" } },
      { value: "2", label: { en: "languages", ru: "языка", uz: "ta til" } },
    ],
    role: {
      en: "Course structure, explanations and the interactive pages.",
      ru: "Структура курсов, объяснения и интерактивные страницы.",
      uz: "Kurs tuzilishi, tushuntirishlar va interaktiv sahifalar.",
    },
    stack: ["HTML", "CSS", "JavaScript", "SVG"],
    links: [],
    shots: [
      {
        src: "/projects/exam-chem.webp",
        frame: "browser",
        url: "chemistry-exam-trainer",
        alt: {
          en: "Chemistry Exam Trainer: topics laid out like the periodic table",
          ru: "Тренажёр по химии: темы в виде таблицы Менделеева",
          uz: "Kimyo trenajyori: mavzular davriy jadval ko‘rinishida",
        },
      },
      {
        src: "/projects/exam-ma1.webp",
        frame: "browser",
        url: "ma1-exam-coach",
        alt: {
          en: "MA1 Exam Coach: chapters and what the exam asks",
          ru: "MA1 Exam Coach: главы и что спрашивают на экзамене",
          uz: "MA1 Exam Coach: boblar va imtihonda nima so‘ralishi",
        },
      },
    ],
    tone: "linear-gradient(140deg, #c2410c 0%, #ff8f7a 55%, #ffd27a 100%)",
  },

  {
    slug: "bilarvoy",
    kind: "other",
    year: "2026",
    title: same("Bilarvoy"),
    tagline: {
      en: "3D animated reels in Uzbek",
      ru: "3D-анимационные рилсы на узбекском",
      uz: "O‘zbek tilidagi 3D animatsion reelslar",
    },
    summary: {
      en: "Short animated stories for Instagram, made entirely in code — the characters, the city, the camera, the captions.",
      ru: "Короткие анимационные истории для Instagram, полностью сделанные кодом — персонажи, город, камера и субтитры.",
      uz: "Instagram uchun qisqa animatsion hikoyalar — qahramonlar, shahar, kamera va subtitrlar to‘liq kod bilan yasalgan.",
    },
    body: {
      en: "Every reel is a three.js scene rendered through Remotion: painted 3D worlds, flat bean-headed characters with ink outlines, and captions timed to the voice-over. Because a reel is code, a new story reuses the same characters and world, and a finished episode takes a day.",
      ru: "Каждый рилс — сцена на three.js, отрендеренная через Remotion: нарисованные 3D-миры, плоские персонажи с контуром тушью и субтитры точно под озвучку. Раз рилс — это код, новая история использует тех же персонажей и мир, и готовый эпизод занимает один день.",
      uz: "Har bir reels — Remotion orqali render qilingan three.js sahnasi: chizilgandek 3D dunyolar, siyoh konturli yassi qahramonlar va ovozga aniq mos subtitrlar. Reels kod bo‘lgani uchun yangi hikoya o‘sha qahramon va dunyodan foydalanadi, tayyor epizod bir kunda chiqadi.",
    },
    features: {
      en: [
        "Characters and scenes built in 3D",
        "Captions synced to the voice-over",
        "Music and sound effects",
        "Vertical 9:16 for Reels",
      ],
      ru: [
        "Персонажи и сцены в 3D",
        "Субтитры точно под озвучку",
        "Музыка и звуковые эффекты",
        "Вертикальный формат 9:16 для Reels",
      ],
      uz: [
        "Qahramonlar va sahnalar 3D’da",
        "Ovozga mos subtitrlar",
        "Musiqa va ovoz effektlari",
        "Reels uchun vertikal 9:16 format",
      ],
    },
    facts: [
      { value: "20+", label: { en: "reels released", ru: "рилсов", uz: "ta reels" } },
      { value: "~60", label: { en: "seconds each", ru: "секунд каждый", uz: "soniyadan" } },
      { value: "9:16", label: { en: "vertical format", ru: "вертикальный формат", uz: "vertikal format" } },
    ],
    role: {
      en: "Scripts, 3D scenes, animation and rendering.",
      ru: "Сценарии, 3D-сцены, анимация и рендер.",
      uz: "Ssenariy, 3D sahnalar, animatsiya va render.",
    },
    stack: ["three.js", "Remotion", "TypeScript"],
    links: [],
    shots: [
      {
        src: "/projects/bilarvoy-2.webp",
        frame: "reel",
        alt: { en: "A frame from the Klasiko reel", ru: "Кадр из рилса «Klasiko»", uz: "«Klasiko» reelsidan kadr" },
      },
      {
        src: "/projects/bilarvoy-1.webp",
        frame: "reel",
        alt: { en: "A frame from the GTA 6 reel", ru: "Кадр из рилса про GTA 6", uz: "GTA 6 haqidagi reelsdan kadr" },
      },
      {
        src: "/projects/bilarvoy-3.webp",
        frame: "reel",
        alt: { en: "A frame from the Klasiko reel: Madrid", ru: "Кадр из рилса «Klasiko»: Мадрид", uz: "«Klasiko» reelsidan kadr: Madrid" },
      },
    ],
    video: "/projects/bilarvoy-loop.mp4",
    tone: "linear-gradient(140deg, #9a3412 0%, #f97316 50%, #f472b6 100%)",
  },
];

export const PROJECT_BY_SLUG = Object.fromEntries(PROJECTS.map((p) => [p.slug, p])) as Record<
  string,
  Project
>;

/** The projects shown in the homepage gallery, in order. */
export const FEATURED = ["imkon-trip", "smartdrive", "topilmalar", "ttpu-timetable-bot", "ttpu-dormitory-bot", "rector-cup"];
