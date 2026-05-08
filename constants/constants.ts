// ─────────────────────────────────────────────────────────────────────────────
// constants.js — register-components copy
// Only exports used by the Register screen components are included here.
// SECRET VALUES ARE MASKED — replace "***MASKED***" with real values from
// environment variables before running.
// ─────────────────────────────────────────────────────────────────────────────

// ⚠️  SENSITIVE — load from environment variable (e.g. process.env.API_URL)
export const API_CONNECTION = "https://api.icard.com.sa";

export const PR_COLOR = "#F39425";

export const SCREEN_TITLES = {
  login: { ar: "تسجيل الدخول", en: "Login" },
  register: { ar: "تسجيل جديد", en: "Register" },
};

export const ILLUSTRATIONS = {
  security: null, // require("../assets/illustrations/security.png")
  contact: null, // require("../assets/illustrations/contact.png")
  contactDark: null, // require("../assets/illustrations/contact-dark.png")
  cart: null, // require("../assets/illustrations/cart.png")
  cartDark: null, // require("../assets/illustrations/cartDark.png")
  search: null, // require("../assets/illustrations/search.png")
  gift: null, // require("../assets/illustrations/gift.png")
  logo: null, // require("../assets/illustrations/logo.png")
  terms: null, // require("../assets/illustrations/terms.png")
  aboutPoints: null, // require("../assets/illustrations/about-points.png")
  policy: null, // require("../assets/illustrations/policy.png")
  orders: null, // require("../assets/illustrations/orders.png")
  mobileVerification: null, // require("../assets/illustrations/mobile-verification.png")
  onboarding1: null, // require("../assets/illustrations/onboarding1.png")
  onboarding2: null, // require("../assets/illustrations/onboarding2.png")
  onboarding3: null, // require("../assets/illustrations/onboarding3.png")
};

export const COUNTRIES = [
  {
    id: "sa",
    currency: "SAR",
    image: null,
    ar: "المملكة العربية السعودية",
    en: "Saudi Arabia",
    code: "+966",
  },
  {
    id: "ae",
    currency: "AED",
    image: null,
    ar: "الإمارات العربية المتحدة",
    en: "United Arab Emirates",
    code: "+971",
  },
  {
    id: "bh",
    currency: "BHD",
    image: null,
    ar: "البحرين",
    en: "Bahrain",
    code: "+973",
  },
  {
    id: "kw",
    currency: "KWD",
    image: null,
    ar: "الكويت",
    en: "Kuwait",
    code: "+965",
  },
  {
    id: "qa",
    currency: "QAR",
    image: null,
    ar: "قطر",
    en: "Qatar",
    code: "+974",
  },
  {
    id: "om",
    currency: "OMR",
    image: null,
    ar: "عمان",
    en: "Oman",
    code: "+968",
  },
  {
    id: "iq",
    currency: "IQD",
    image: null,
    ar: "العراق",
    en: "Iraq",
    code: "+964",
  },
  {
    id: "tr",
    currency: "TRY",
    image: null,
    ar: "تركيا",
    en: "Turkey",
    code: "+90",
  },
  {
    id: "jo",
    currency: "JOD",
    image: null,
    ar: "الأردن",
    en: "Jordan",
    code: "+962",
  },
  {
    id: "eg",
    currency: "EGP",
    image: null,
    ar: "مصر",
    en: "Egypt",
    code: "+20",
  },
  {
    id: "ly",
    currency: "LYD",
    image: null,
    ar: "ليبيا",
    en: "Libya",
    code: "+218",
  },
  {
    id: "sd",
    currency: "SDG",
    image: null,
    ar: "السودان",
    en: "Sudan",
    code: "+249",
  },
  {
    id: "az",
    currency: "AZN",
    image: null,
    ar: "أذربيجان",
    en: "Azerbaijan",
    code: "+994",
  },
  {
    id: "de",
    currency: "EUR",
    image: null,
    ar: "ألمانيا",
    en: "Germany",
    code: "+49",
  },
  {
    id: "fr",
    currency: "EUR",
    image: null,
    ar: "فرنسا",
    en: "France",
    code: "+33",
  },
  {
    id: "es",
    currency: "EUR",
    image: null,
    ar: "إسبانيا",
    en: "Spain",
    code: "+34",
  },
  {
    id: "ba",
    currency: "BAM",
    image: null,
    ar: "البوسنة والهرسك",
    en: "Bosnia and Herzegovina",
    code: "+387",
  },
  {
    id: "ge",
    currency: "GEL",
    image: null,
    ar: "جورجيا",
    en: "Georgia",
    code: "+995",
  },
  {
    id: "me",
    currency: "EUR",
    image: null,
    ar: "الجبل الأسود",
    en: "Montenegro",
    code: "+382",
  },
  {
    id: "al",
    currency: "ALL",
    image: null,
    ar: "ألبانيا",
    en: "Albania",
    code: "+355",
  },
  {
    id: "am",
    currency: "AMD",
    image: null,
    ar: "أرمينيا",
    en: "Armenia",
    code: "+374",
  },
  {
    id: "by",
    currency: "BYN",
    image: null,
    ar: "بيلاروس",
    en: "Belarus",
    code: "+375",
  },
  {
    id: "kz",
    currency: "KZT",
    image: null,
    ar: "كازاخستان",
    en: "Kazakhstan",
    code: "+7",
  },
  {
    id: "xk",
    currency: "EUR",
    image: null,
    ar: "كوسوفو",
    en: "Kosovo",
    code: "+383",
  },
  {
    id: "rs",
    currency: "RSD",
    image: null,
    ar: "صربيا",
    en: "Serbia",
    code: "+381",
  },
  {
    id: "tj",
    currency: "TJS",
    image: null,
    ar: "طاجيكستان",
    en: "Tajikistan",
    code: "+992",
  },
  {
    id: "uz",
    currency: "UZS",
    image: null,
    ar: "أوزبكستان",
    en: "Uzbekistan",
    code: "+998",
  },
  {
    id: "mk",
    currency: "MKD",
    image: null,
    ar: "مقدونيا الشمالية",
    en: "North Macedonia",
    code: "+389",
  },
  {
    id: "tm",
    currency: "TMT",
    image: null,
    ar: "تركمانستان",
    en: "Turkmenistan",
    code: "+993",
  },
  {
    id: "ua",
    currency: "UAH",
    image: null,
    ar: "أوكرانيا",
    en: "Ukraine",
    code: "+380",
  },
];

export const INPUTS_TEXTS = {
  fullName: {
    label: { en: "Full Name", ar: "الإسم بالكامل" },
    placeHolder: { en: "Enter your full name", ar: "أدخل  إسمك" },
  },
  email: {
    label: { en: "E-mail", ar: "البريد الإكتروني" },
    placeHolder: {
      en: "Enter your email address",
      ar: "أدخل  بريدك الإكتروني",
    },
  },
  phone: {
    label: { en: "Phone Number", ar: "رقم الجوال" },
    placeHolder: { en: "Enter your phone number", ar: "أدخل رقم جوالك" },
  },
  topup: {
    label: { en: "User Id", ar: "معرف المستخم" },
    placeHolder: { en: "Enter your user id", ar: "أدخل معرف المستخدم" },
  },
  message: {
    label: { en: "Your Message", ar: "الرسالة" },
    placeHolder: { en: "Type your message here", ar: "نص الرسالة" },
  },
  firstName: {
    label: { en: "First Name", ar: "الإسم الأول" },
    placeHolder: { en: "Enter your first name", ar: "أدخل إسمك الأول" },
  },
  lastName: {
    label: { en: "Last Name", ar: "الإسم الأخير" },
    placeHolder: { en: "Enter your last name", ar: "أدخل إسمك الأخير" },
  },
  regPass: {
    label: { en: "Password", ar: "كلمة المرور" },
    placeHolder: "********",
  },
  logPass: {
    label: {
      en: "Current / Temporary password",
      ar: "كلمة المرور الحالية / المؤقتة",
    },
    placeHolder: { en: "Enter your Password", ar: "أدخل كلمة المرور" },
  },
  prevPass: {
    label: {
      en: "Previous / Temporary password",
      ar: "كلمة المرور السابقة / المؤقتة",
    },
    placeHolder: { en: "Enter Your password", ar: "أدخل كلمة المرور" },
  },
  newPass: {
    label: { en: "New Password", ar: "كلمة المرور الجديدة" },
    placeHolder: {
      en: "Enter the New password",
      ar: "أدخل كلمة المرور الجديدة",
    },
  },
  pin: {
    label: { en: "Enter The verification PIN", ar: "ادخل رمز التحقق" },
    placeHolder: "####",
  },
  otp: {
    label: { en: "OTP", ar: "رمز التحقق" },
    placeHolder: { en: "Enter OTP", ar: "ادخل رمز التحقق" },
  },
  cardNumber: {
    label: { en: "Card Number", ar: "رقم البطاقة" },
    placeHolder: "xxxx xxxx xxxx xxxx",
  },
  cardHolder: {
    label: { en: "Card Holder Name", ar: "اسم حامل البطاقة" },
    placeHolder: "CARD HOLDER",
  },
  cardExpire: {
    label: { en: "Expire Date", ar: "تاريخ الانتهاء" },
  },
  cvv: {
    label: "CVV",
    placeHolder: "123",
  },
};

export const ERRORS_TEXTS = {
  email: { en: "Invalid Email Address", ar: "صيغة الإيميل غير صحيحة" },
  usedEmail: {
    en: "Email Already Registered",
    ar: "البريد الإلكتروني مسجل بالفعل",
  },
  usedPhone: { en: "Phone Already Registered", ar: "الهاتف مسجل بالفعل" },
  phone: { en: "Invalid Phone Number", ar: "صيغة الهاتف غير صحيحة" },
  password: {
    en: "Password shorter than 8 characters",
    ar: "كلمة المرور أقصر من 8 خانات",
  },
  forgotPass: { en: "There is no account registered", ar: "لا يوجد حساب مسجل" },
  login: {
    en: "Invalid Username or password",
    ar: "اسم المستخدم او كلمة المرور غير صحيحة",
  },
  pin: { en: "Invalid PIN", ar: "الرمز المدخل غير صحيح" },
  otp: { en: "Invalid OTP", ar: "الرمز المدخل غير صحيح" },
  limit: {
    en: "Too Many Attempts, Please try again later",
    ar: "لقد قمت بالكثير من المحاولات، الرجاء المحاولة لاحقا",
  },
  required: {
    en: "Please enter all input fields",
    ar: "الرجاء ادخال جميع الخانات",
  },
  error: {
    en: "Error, please contact support",
    ar: "حدث خطأ، الرجاء التواصل مع الدعم الفني",
  },
  loginAgain: {
    en: "Please log in again",
    ar: "الرجاء معاودة تسجيل الدخول",
  },
};
