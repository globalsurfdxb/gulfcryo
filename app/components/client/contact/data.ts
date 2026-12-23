import type { ContactData, LocationsData } from "./types";

export const contactData: ContactData = {
  titleOne: "Contact Us",
  description: "Today, Gulf Cryo operates in 10 countries in the region, with 30 sites acting as activity hubs for production and distribution.",
  intro: "For any queries or feedback please get in touch with us through our contact form or write to us at",
  email: "info@gulfcryo.com.",
  form: {
    enquiryTypes: ["Sales", "Media <br/>Marketing Collaboration", "Careers", "General Enquiries"],
    submitLabel: "Submit",
    successMessage: "Thank you for reaching out. Our team will get back to you shortly.",
  },
};

const img = (slug: string) => `/assets/images/contact/${slug}.jpg`;

export const locationsData: LocationsData = {
  ring: "/assets/images/contact/bg.svg",
  icons: {
    phone: "/assets/icons/contact/phone.svg",
    fax: "/assets/icons/contact/fax.svg",
    mail: "/assets/icons/contact/mail.svg",
    web: "/assets/icons/contact/web.svg",
  },
  mapLabel: "View on Google Map",
  defaultCountry: "UAE",
  countries: [
    {
      label: "Kuwait",
      title: "Kuwait",
      image: img("kuwait"),
      offices: [
        {
          name: "Kuwait Oxygen & Acetylene Company (KOAC) - Headquarters",
          address: "<p>Mina Abdullah, Street MA 7, Block 4,<br/>Plot 9, PO Box :1462 Safat 13015,<br/>Kuwait City, Kuwait</p>",
          phones: ["+965 2 326 2384", "+965 1 802028"],
          fax: "+965 2 326 1270",
          email: "infoKuwait@gulfcryo.com",
          map: "https://goo.gl/maps/1cbK5iiqwnq",
        },
        {
          name: "Commercial Warehousing Company (CWC)",
          address: "<p>Mina Abdullah, Street MA 7, Block 4,<br/>Plot 9, PO Box :1462 Safat 13015,<br/>Kuwait City, Kuwait</p>",
          phones: ["+965 1802 028", "23262384"],
          email: "trading@gulfcryo.com",
          website: "www.guardweld.com",
          map: "https://goo.gl/maps/1cbK5iiqwnq",
        },
        {
          name: "Kuwait Industrial Gases Company (KIGC)",
          address: "<p>Block 8 Plot 4, Shuaiba Industrial Area<br/>PO Box :23192 Safat 13092<br/>Kuwait City, Kuwait</p>",
          phones: ["+965 180 6555"],
          fax: "+965 2 326 085",
          email: "infoKuwait@gulfcryo.com",
          map: "https://goo.gl/maps/GYX6353td292",
        },
        {
          name: "Shuaiba Oxygen",
          address: "<p>West Industrial Shuaiba Block 4, Street MA 7,<br/>PO Box :1462, Safat 13015,<br/>Kuwait</p>",
          phones: ["+965 2 326 2384", "1 802028"],
          fax: "+965 2 326 1270",
          email: "infoKuwait@gulfcryo.com",
          map: "https://goo.gl/maps/M4o5E4GqVoM2",
        },
      ],
    },
    {
      label: "Iraq",
      title: "Iraq",
      image: img("iraq"),
      offices: [
        {
          name: "Gulf Cryo - Baghdad",
          address: "<p>Office 603, 6th Floor, Al-Riyada Building, Karrada–Al-Masbah Intersection,<br/>Building 2/48, Mahalla 929, Alley 7, Street 18,<br/>Baghdad, Iraq</p>",
          phones: ["+964 777 929 7005", "+964 774 091 3800"],
          email: "infoiraq@gulfcryo.com",
          map: "https://maps.app.goo.gl/cJT6ZTgr1tti7v3f7",
        },
        {
          name: "Gulf Cryo - Safwan",
          address: "<p>Industrial Area, Safwan, Basra Governorate,<br/>Iraq</p>",
          phones: ["+964 773 561 5456", "+964 774 091 3800"],
          email: "infoiraq@gulfcryo.com",
          map: "https://maps.google.com/?q=4MMX%2B2R%20Safwan%20Basra",
        },
        {
          name: "GulfCryo – Kurdistan Co",
          address: "<p>Behind Grain Silo,<br/>First Industrial Area,<br/>P.O. Box 42, Sulaymaniyah 46001,<br/>Iraq</p>",
          phones: ["+964 773 733 5050", "+964 774 091 3800"],
          email: "infoiraq@gulfcryo.com",
          map: "https://maps.app.goo.gl/JXmGxu4kQRx1Hhrr5",
        },
      ],
    },
    {
      label: "Turkey",
      title: "Turkey",
      image: img("turkey"),
      offices: [
        {
          name: "Gulf Cryo Gaz Sanayi ve Ticaret A.Ş (Gulf Cryo Head Office, Istanbul)",
          address: "<p>Kozyatağı Mah. Değirmen Sok. Nidakule Plaza No:18/12<br/>Kadıköy / İSTANBUL, Turkey</p>",
          phones: ["+90 216 445 50 05"],
          fax: "+90 216 445 50 08",
          email: "infotr@gulfcryo.com",
          map: "https://goo.gl/maps/fbxXJx7tZux",
        },
        {
          name: "Denizli Sanayi Gazları Ticaret A.Ş (Gulf Cryo Izmir Plant)",
          address: "<p><strong>Izmir Sales Support</strong></p><p>Gürpınar Mah. 7225<br/>Sk. No:5/A Pınarbaş -İZMİR<br/>Turkey</p>",
          phones: ["+90 232 436 32 04"],
          fax: "+90 232 436 32 03",
          email: "infotr@gulfcryo.com",
          map: "https://goo.gl/maps/Q2oUJfnB51A2",
        },
        {
          name: "Denizli Sanayi Gazları Ticaret A.Ş (Gulf Cryo Ankara Plant)",
          address: "<p><strong>Ankara Sales Support</strong></p><p>Bahçelievler Mah. Atatürk Cad. No:20 Hasanoğlan-Elmadağ,<br/>ANKARA, Turkey</p>",
          phones: ["+90 312 865 22 24"],
          fax: "+90 312 865 23 58",
          email: "infotr@gulfcryo.com",
          map: "https://maps.app.goo.gl/jfxh4FyNX6GKVcWz8",
        },
        {
          name: "Yalızlar Sınai ve Tıbbi Gazlar İstihsal Sanayi ve Ticaret A.Ş (Gulf Cryo Sakarya Plant)",
          address: "<p><strong>Sakarya Sales Support</strong></p><p>Pirahmetler Mah. D-100,<br/>Yanyol Caddesi TN:15 No:90 Bekirpaşa-Erenler,<br/>SAKARYA, Turkey</p>",
          phones: ["+90 264 353 41 90"],
          fax: "+90 264 353 44 78",
          email: "infotr@gulfcryo.com",
          map: "https://maps.app.goo.gl/q3CDsPAQ9PMUoD568",
        },
      ],
    },
    {
      label: "Egypt",
      title: "Egypt",
      image: img("egypt"),
      offices: [
        {
          name: "Gulf Cryo - Egypt Head Office",
          address: "<p>46 El-Thawra St,<br/>Almazah, Heliopolis,<br/>Cairo, Egypt</p>",
          phones: ["+202 2 690 9935"],
          fax: "+202 2 415 5891",
          email: "infoEgypt@gulfcryo.com",
        },
        {
          name: "Gulf Cryo - El-Hawamdya",
          address: "<p>El-Kemaweyat Str. MisrAssuit Road.<br/>Giza, Egypt</p>",
          phones: [],
          email: "infoEgypt@gulfcryo.com",
          map: "https://goo.gl/maps/xyoX4MfnCMw",
        },
        {
          name: "Gulf Cryo - Alexandria",
          address: "<p>387 Canal El Mahmoudia Str. – El Hadra,<br/>Alexandria .Egypt</p>",
          phones: [],
          email: "infoEgypt@gulfcryo.com",
          map: "https://goo.gl/maps/ZZKzswFen4o",
        },
        {
          name: "Gulf Cryo - Port Said",
          address: "<p>Elnasr Str. Cross of Elzaeem Moustafa Kamel Str.<br/>Eldawahy district –Port Said, Egypt</p>",
          phones: [],
          email: "infoEgypt@gulfcryo.com",
          map: "https://goo.gl/maps/TRSukF1HtJ72",
        },
        {
          name: "Gulf Cryo - Aswan",
          address: "<p>Elalaqy Road –New industrial Region<br/>Gate3 Aswan, Egypt</p>",
          phones: [],
          email: "infoEgypt@gulfcryo.com",
          map: "https://goo.gl/maps/o8UoZ283jrm",
        },
      ],
    },
    {
      label: "Jordan",
      title: "Jordan",
      image: img("jordan"),
      offices: [
        {
          name: "Gulf Cryo - Jordan",
          address: "<p>1st floor, 7th Building, Munther Al Dawoud Commercial Complex,<br/>Al-Abdali Area,Ekremah Al Qurashi Street, PO Box 6264<br/>Amman 11118 - Jordan</p>",
          phones: ["+962 6 5677904"],
          fax: "+962 6 5677879",
          email: "info-Jordangases@gulfcryo.com",
          map: "https://goo.gl/maps/aZVJsULUmr92",
        },
      ],
    },
    {
      label: "Saudi Arabia",
      title: "Saudi Arabia",
      image: img("saudi-arabia"),
      offices: [
        {
          name: "Gulf Cryo - Dammam",
          address: "<p>Dammam<br/>PO Box :30917 Al-Khobar 31952<br/>Dammam, Saudi Arabia</p>",
          phones: ["+966 13 812 6914/5"],
          fax: "+966 13 812 6920",
          email: "infoKSA@gulfcryo.com",
          map: "https://goo.gl/maps/aVMN97r4Rmw",
        },
        {
          name: "Gulf Cryo - Riyadh",
          address: "<p>New Industrial Area<br/>PO Box :104435 Riyadh 11626<br/>Riyadh, Saudi Arabia</p>",
          phones: ["+966 1 270 2987"],
          fax: "+966 1 270 2991",
          email: "infoKSA@gulfcryo.com",
          map: "https://goo.gl/maps/RMfJx4fyc7U2",
        },
      ],
    },
    {
      label: "UAE",
      title: "United Arab Emirates",
      image: img("uae"),
      offices: [
        {
          name: "Gulf Cryo Corporate Office, Dubai, UAE - Regional Office",
          address: "<p>First Floor, Arabian Industrial Gases Building,<br/>Dubai Investment Park 1,<br/>PO Box :473531<br/>Dubai, United Arab Emirates</p>",
          phones: ["+965 1802 028"],
          email: "infoUAE@gulfcryo.com",
          map: "https://goo.gl/maps/aDxriYWjWm42",
        },
        {
          name: "Gulf Cryo Emirates, Abu Dhabi, UAE",
          address: "<p>Musaffah, ICAD III<br/>PO Box :30242<br/>Abu Dhabi, United Arab Emirates</p>",
          phones: ["+971 2 5584838"],
          fax: "+971 2 5501285",
          email: "infoUAE@gulfcryo.com",
          map: "https://goo.gl/maps/HxRoXGosjmS2",
        },
        {
          name: "Arabian Industrial Gases Co.,Dubai, UAE",
          address: "<p>Dubai Investment Park, Industrial Area,<br/>PO Box :17229<br/>Dubai, United Arab Emirates</p>",
          phones: ["+965 1802 028"],
          fax: "+971 4 885 1346",
          email: "infoUAE@gulfcryo.com",
        },
        {
          name: "Technical Gas Services Co.,Dubai, UAE",
          address: "<p>Dubai Investments Park, Industrial Area,<br/>PO Box :17229<br/>Dubai, United Arab Emirates</p>",
          phones: ["+971 4 885 1245"],
          fax: "+971 4 885 1346",
          email: "infoUAE@gulfcryo.com",
        },
      ],
    },
    {
      label: "Oman",
      title: "Oman",
      image: img("oman"),
      offices: [
        {
          name: "Gulf Cryo - Oman",
          address: "<p>Al Wid Trading<br/>Post Box : 2011, P.C.111,<br/>Building No.657, Plot No . 1829<br/>Block No-283, Flat No.13,<br/>Misfa, Near Oman Cement Factory,<br/>Muscat, Sultanate Of Oman</p>",
          phones: ["+968 99479500", "+968 99472500"],
          email: "info-alwid@gulfcryo.com",
          map: "https://goo.gl/maps/UzUpmgfT4Wr",
        },
      ],
    },
    {
      label: "Qatar",
      title: "Qatar",
      image: img("qatar"),
      offices: [
        {
          name: "Gulf Cryo - Qatar",
          address: "<p>The Confidence Industrial Gases Plant,<br/>New Industrial Area, Street 1,<br/>Gate 184, PO Box :63537,<br/>Doha, Qatar</p>",
          phones: ["+974 4 411 4312"],
          fax: "+974 4 411 4315",
          email: "info-gulfcryoQatar@gulfcryo.com",
          map: "https://goo.gl/maps/7aBkjhmaTqr",
        },
      ],
    },
    {
      label: "Bahrain",
      title: "Bahrain",
      image: img("bahrain"),
      offices: [
        {
          name: "Gulf Cryo - Bahrain",
          address: "<p>HIDD – BLOCK 115 – ROAD 1527, BUILDING 2000<br/>PO Box :50109<br/>Hidd, Bahrain</p>",
          phones: ["+973 3 981 3266"],
          email: "infoKSA@gulfcryo.com",
        },
      ],
    },
  ],
};
