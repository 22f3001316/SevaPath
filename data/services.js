// All 8 Aadhaar Services localized across EN, HI, TA, BN, MR
window.SEVAPATH_SERVICE_ORDER = [
  "address",
  "name",
  "dob",
  "mobile",
  "biometric",
  "gender",
  "child_biometric",
  "doc_update"
];

window.SEVAPATH_SERVICES = {
  address: {
    icon: "home",
    en: {
      title: "Address Update",
      overview: "Update your current residential address on Aadhaar when you move cities, rent a house, or correct spelling/PIN code errors.",
      fee: "₹50 (Indicative UIDAI Demographic Fee)",
      mode: "Online (myAadhaar) or In-Centre",
      caution: "Ensure your Proof of Address is in your own name (or use the official Head of Family HoF option) and matches your Aadhaar name spelling.",
      docRows: [
        ["Proof of Address (PoA)", "poa", ["Passport", "Bank / Post Office Passbook", "Electricity / Water / Gas Bill (<3 mos)", "Registered Rent Agreement", "Voter ID", "Property Tax Receipt"], "Original document required for scanning; utility bills must be under 3 months old with exact name match."],
        ["Head of Family (HoF) Option", "hof", ["Parent / Spouse Aadhaar", "Birth Certificate", "Marriage Certificate", "Ration Card", "Passport showing relation"], "Use if you do not have an address document in your own name; HoF approval is required."]
      ],
      steps: [
        ["Check Online Eligibility First", "Verify on myaadhaar.uidai.gov.in if your update can be submitted online using OTP.", true, "globe"],
        ["Pack Original PoA Document", "Carry a clean, valid original Proof of Address (not a photocopy or phone screenshot).", true, "doc"],
        ["Confirm Centre Hours & Token", "Check Bank/Post Office token timings or book an Aadhaar Seva Kendra slot.", false, "clock"],
        ["Match Name & PIN Code", "Verify your name spelling and 6-digit PIN code match your existing Aadhaar record.", true, "check"],
        ["Verify Operator Preview Screen", "Read every line of the English & regional-language address preview before final confirmation.", true, "eye"],
        ["Collect URN Acknowledgement Slip", "Keep the printed physical slip with your 14-digit URN to track status on myAadhaar or 1947.", false, "receipt"]
      ],
      questions: [
        "Is my Proof of Address accepted under the latest UIDAI document circular?",
        "Can I verify both English and regional-script address spelling on screen before submission?",
        "Are walk-in tokens available today, and is ₹50 the applicable official fee?"
      ],
      checklist: [
        ["Verified latest UIDAI Address Update rules on uidai.gov.in", true],
        ["Packed Original Proof of Address (Passport / Bank Passbook / Utility Bill <3 mos / Rent Agreement)", true],
        ["Confirmed exact name spelling & 6-digit PIN code match across documents", true],
        ["Confirmed centre address, working hours & token/appointment process", true],
        ["Prepared ₹50 indicative fee and counter questions", false],
        ["Ready to inspect operator preview screen & collect physical URN slip", false]
      ]
    },
    hi: {
      title: "पता अपडेट (Address Update)",
      overview: "शहर बदलने, किराए के घर में जाने या पते व पिनकोड की वर्तनी सुधारने के लिए अपना वर्तमान पता अपडेट करें।",
      fee: "₹50 (अनुमानित डेमोग्राफिक शुल्क)",
      mode: "ऑनलाइन (myAadhaar) या केंद्र पर",
      caution: "पते का प्रमाण आपके स्वयं के नाम पर होना चाहिए (अन्यथा परिवार के मुखिया HoF विकल्प का उपयोग करें) और नाम आधार से मेल खाना चाहिए।",
      docRows: [
        ["पते का प्रमाण (PoA)", "poa", ["पासपोर्ट", "बैंक / डाकघर पासबुक", "बिजली / पानी / गैस बिल (<3 माह)", "पंजीकृत रेंट एग्रीमेंट", "वोटर आईडी", "प्रॉपर्टी टैक्स रसीद"], "स्कैनिंग के लिए मूल प्रति अनिवार्य; बिल 3 महीने से कम पुराना हो और नाम आधार से मेल खाए।"],
        ["परिवार का मुखिया (HoF)", "hof", ["माता-पिता / जीवनसाथी का आधार", "जन्म प्रमाण पत्र", "विवाह प्रमाण पत्र", "राशन कार्ड", "संबंध दर्शाता पासपोर्ट"], "यदि आपके नाम पर पते का दस्तावेज़ नहीं है तो HoF की सहमति के साथ उपयोग करें।"]
      ],
      steps: [
        ["पहले ऑनलाइन विकल्प जांचें", "myaadhaar.uidai.gov.in पर देखें कि क्या OTP से ऑनलाइन अपडेट हो सकता है।", true, "globe"],
        ["मूल PoA दस्तावेज़ साथ रखें", "साफ और वैध मूल पते का प्रमाण रखें—फोटोकॉपी या मोबाइल फोटो नहीं।", true, "doc"],
        ["केंद्र का समय व टोकन जांचें", "बैंक/डाकघर के सुबह के टोकन नियम या आधार सेवा केंद्र का स्लॉट जांचें।", false, "clock"],
        ["नाम और पिनकोड मिलान करें", "दस्तावेज़ पर नाम की स्पेलिंग और 6-अंकों का पिनकोड ध्यान से मिलाएं।", true, "check"],
        ["ऑपरेटर स्क्रीन प्रीव्यू जांचें", "पुष्टि से पहले अंग्रेज़ी व हिंदी दोनों भाषाओं में पता ध्यान से पढ़ें।", true, "eye"],
        ["URN रसीद प्राप्त करें", "काउंटर से मिली 14-अंकों की URN स्लिप संभाल कर रखें।", false, "receipt"]
      ],
      questions: [
        "क्या मेरा पते का प्रमाण नवीनतम UIDAI परिपत्र के अनुसार मान्य है?",
        "क्या सबमिट करने से पहले मैं स्क्रीन पर हिंदी व अंग्रेज़ी दोनों में पता जांच सकता हूँ?",
        "क्या आज वॉक-इन टोकन मिल रहे हैं और आधिकारिक शुल्क ₹50 है?"
      ],
      checklist: [
        ["uidai.gov.in पर नवीनतम पता अपडेट नियम जांचे", true],
        ["मूल पते का प्रमाण (पासपोर्ट / पासबुक / 3 माह से कम पुराना बिल / रेंट एग्रीमेंट) पैक किया", true],
        ["दस्तावेज़ और आधार में नाम की स्पेलिंग व पिनकोड मिलाया", true],
        ["केंद्र का पता, समय और टोकन/अपॉइंटमेंट नियम सुनिश्चित किए", true],
        ["₹50 शुल्क और काउंटर पर पूछने वाले सवाल तैयार रखे", false],
        ["स्क्रीन प्रीव्यू जांचने और URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  name: {
    icon: "id",
    en: {
      title: "Name Update / Correction",
      overview: "Correct spelling errors, add/change surname after marriage, or align your Aadhaar name with official IDs.",
      fee: "₹50 (Indicative UIDAI Demographic Fee)",
      mode: "In-Centre Only (Supporting PoI Scan)",
      caution: "UIDAI enforces strict lifetime limits on Name updates. Major name changes beyond minor spelling fixes require a Gazette Notification.",
      docRows: [
        ["Proof of Identity (PoI)", "poi", ["Passport", "PAN Card", "Voter ID", "Driving Licence", "Govt Photo ID Card", "Recognised School/College Photo ID"], "Original photo ID showing your exact desired full name and clear photograph."],
        ["Marriage / Gazette Proof (Major Change)", "gazette", ["Official Gazette Notification", "Marriage Certificate", "Old Photo ID matching previous name"], "Mandatory if changing full name/surname beyond minor spelling corrections."]
      ],
      steps: [
        ["Confirm Update Limit & Rules", "Verify on uidai.gov.in whether your change counts as minor spelling or major name change.", true, "globe"],
        ["Pack Original Photo ID (PoI)", "Carry your original Passport, PAN, Voter ID, or Driving Licence (+ Gazette if major change).", true, "doc"],
        ["Write Exact Desired Spelling", "Write down the exact English and local-language spelling on paper to avoid operator typos.", true, "check"],
        ["Book Slot or Check Walk-In", "Confirm appointment availability at your chosen Aadhaar Seva Kendra or Bank/Post centre.", false, "clock"],
        ["Inspect Both Script Previews", "Verify English and Hindi/regional transliteration letter-by-letter on screen.", true, "eye"],
        ["Collect URN Acknowledgement Slip", "Retain the physical slip and track status on myaadhaar.uidai.gov.in or 1947.", false, "receipt"]
      ],
      questions: [
        "Does my correction require only a standard PoI or also a Gazette Notification?",
        "Can I check both English and regional-script spelling before biometric confirmation?",
        "Will this update count against UIDAI's lifetime name-update limit?"
      ],
      checklist: [
        ["Verified UIDAI Name Update limit & PoI rules on uidai.gov.in", true],
        ["Packed Original Proof of Identity (Passport / PAN / Voter ID / Driving Licence)", true],
        ["Packed Gazette Notification / Marriage Certificate (if major name change)", true],
        ["Confirmed centre timings and appointment/token availability", true],
        ["Prepared exact written English & regional spelling to avoid typos", false],
        ["Ready to verify operator preview screen & keep URN slip", false]
      ]
    },
    hi: {
      title: "नाम अपडेट / सुधार (Name Update)",
      overview: "नाम की स्पेलिंग सुधारने, विवाह के बाद उपनाम बदलने या अन्य पहचान पत्रों से नाम मिलाने के लिए उपयोग करें।",
      fee: "₹50 (अनुमानित डेमोग्राफिक शुल्क)",
      mode: "केवल केंद्र पर (मूल PoI स्कैन)",
      caution: "नाम बदलने पर UIDAI की आजीवन सीमा लागू होती है। बड़े नाम परिवर्तन के लिए गज़ट अधिसूचना (Gazette) अनिवार्य होती है।",
      docRows: [
        ["पहचान प्रमाण (PoI)", "poi", ["पासपोर्ट", "पैन कार्ड", "वोटर आईडी", "ड्राइविंग लाइसेंस", "सरकारी फोटो पहचान पत्र", "मान्य शैक्षणिक फोटो आईडी"], "सही नाम और साफ फोटो वाला मूल पहचान पत्र अनिवार्य है।"],
        ["विवाह / गज़ट प्रमाण (बड़े बदलाव हेतु)", "gazette", ["आधिकारिक गज़ट अधिसूचना", "विवाह प्रमाण पत्र", "पिछले नाम का पुराना फोटो आईडी"], "सामान्य स्पेलिंग सुधार से बड़े बदलाव के लिए आवश्यक।"]
      ],
      steps: [
        ["सीमा और नियम पहले जांचें", "uidai.gov.in पर जांचें कि बदलाव सामान्य सुधार है या बड़ा नाम परिवर्तन।", true, "globe"],
        ["मूल PoI दस्तावेज़ पैक करें", "मूल पासपोर्ट/पैन/वोटर आईडी (+ बड़े बदलाव हेतु गज़ट) साथ रखें।", true, "doc"],
        ["सटीक स्पेलिंग लिखकर रखें", "काउंटर पर टाइपिंग गलती रोकने के लिए अंग्रेज़ी व हिंदी नाम लिखकर ले जाएं।", true, "check"],
        ["केंद्र स्लॉट / टोकन जांचें", "आधार सेवा केंद्र या बैंक/डाकघर का समय पहले पुष्टि करें।", false, "clock"],
        ["दोनों भाषाओं में प्रीव्यू जांचें", "सबमिट करने से पहले अंग्रेज़ी और हिंदी वर्तनी अक्षर-दर-अक्षर जांचें।", true, "eye"],
        ["URN रसीद सुरक्षित रखें", "रसीद पर 14-अंकों का URN देखकर myAadhaar या 1947 पर ट्रैक करें।", false, "receipt"]
      ],
      questions: [
        "क्या इस सुधार के लिए सामान्य PoI पर्याप्त है या गज़ट अधिसूचना भी लगेगी?",
        "क्या मैं सबमिट करने से पहले अंग्रेज़ी और हिंदी दोनों स्पेलिंग जांच सकता हूँ?",
        "क्या यह अपडेट नाम बदलने की आजीवन सीमा में गिना जाएगा?"
      ],
      checklist: [
        ["uidai.gov.in पर नाम अपडेट सीमा और PoI नियम जांचे", true],
        ["मूल पहचान प्रमाण (पासपोर्ट / पैन / वोटर आईडी / ड्राइविंग लाइसेंस) पैक किया", true],
        ["यदि बड़ा नाम परिवर्तन है तो गज़ट अधिसूचना / विवाह प्रमाण पत्र रखा", true],
        ["केंद्र का समय व टोकन/अपॉइंटमेंट प्रक्रिया सुनिश्चित की", true],
        ["सही अंग्रेज़ी और हिंदी स्पेलिंग कागज पर लिखकर तैयार रखी", false],
        ["स्क्रीन प्रीव्यू जांचने और URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  dob: {
    icon: "calendar",
    en: {
      title: "Date of Birth (DOB) Update",
      overview: "Correct an inaccurate Date of Birth or convert a declared/approximate DOB into a verified DD/MM/YYYY record.",
      fee: "₹50 (Indicative UIDAI Demographic Fee)",
      mode: "In-Centre Only (Strict PoB Rules)",
      caution: "DOB updates are typically allowed ONCE in a lifetime. If your DOB is already marked 'Verified', an exception process at a UIDAI Regional Office is required.",
      docRows: [
        ["Proof of Date of Birth (PoB)", "pob", ["Municipal Birth Certificate", "Passport", "Recognised 10th / Secondary Board Marksheet", "PAN Card (where listed)", "Govt Pension / Service Photo Card", "Gazetted Officer DOB Certificate"], "Original PoB showing exact DD/MM/YYYY and matching your Aadhaar name."]
      ],
      steps: [
        ["Check Lifetime DOB Update Limit", "Confirm on myAadhaar if your DOB is unverified or if the one-time limit was already used.", true, "globe"],
        ["Pack Original Birth Certificate / PoB", "Carry an undamaged original Birth Certificate, Passport, or 10th Marksheet.", true, "doc"],
        ["Match Full Name on PoB", "Ensure your name on the Birth Certificate/Marksheet matches your Aadhaar record.", true, "check"],
        ["Ask About Self-Declaration Form", "Confirm whether an exception self-declaration or Regional Office visit applies.", false, "clock"],
        ["Verify Exact DD/MM/YYYY on Screen", "Carefully check Day, Month, and Year order before biometric approval.", true, "eye"],
        ["Retain URN Acknowledgement Slip", "Keep the printed URN slip to track verification status on myAadhaar or 1947.", false, "receipt"]
      ],
      questions: [
        "Is my Birth Certificate / Board Marksheet valid under the current UIDAI PoB list?",
        "Has my one-time DOB limit already been used, or do I need the exception process?",
        "Can I double-check the DD/MM/YYYY format on screen before final submission?"
      ],
      checklist: [
        ["Checked UIDAI DOB update policy & one-time limit on uidai.gov.in", true],
        ["Packed Original Proof of Date of Birth (Birth Certificate / Passport / 10th Marksheet)", true],
        ["Verified full name consistency between PoB and Aadhaar", true],
        ["Confirmed centre hours and whether exception self-declaration is required", true],
        ["Prepared ₹50 fee and counter questions", false],
        ["Ready to inspect exact DD/MM/YYYY on screen & collect URN slip", false]
      ]
    },
    hi: {
      title: "जन्म तिथि अपडेट (DOB Update)",
      overview: "गलत जन्म तिथि सुधारने या अनुमानित तिथि को सत्यापित DD/MM/YYYY रिकॉर्ड में बदलने के लिए।",
      fee: "₹50 (अनुमानित डेमोग्राफिक शुल्क)",
      mode: "केवल केंद्र पर (सख्त PoB नियम)",
      caution: "जन्म तिथि जीवन में सामान्यतः केवल एक बार बदली जा सकती है। यदि DOB पहले से 'Verified' है, तो UIDAI क्षेत्रीय कार्यालय की अपवाद प्रक्रिया लगेगी।",
      docRows: [
        ["जन्म तिथि प्रमाण (PoB)", "pob", ["नगर निगम जन्म प्रमाण पत्र", "पासपोर्ट", "मान्यता प्राप्त 10वीं बोर्ड मार्कशीट", "पैन कार्ड (नियमानुसार)", "सरकारी पेंशन / सेवा कार्ड", "राजपत्रित अधिकारी प्रमाण पत्र"], "सही DD/MM/YYYY और आधार से मेल खाते नाम वाला मूल प्रमाण पत्र।"]
      ],
      steps: [
        ["एक-बार की सीमा जांचें", "जांचें कि क्या पहले कभी DOB अपडेट हुई है या अपवाद नियम लागू होगा।", true, "globe"],
        ["मूल जन्म प्रमाण पत्र / PoB रखें", "साफ और मूल जन्म प्रमाण पत्र, पासपोर्ट या 10वीं की मार्कशीट साथ लें।", true, "doc"],
        ["PoB पर नाम मिलान करें", "सुनिश्चित करें कि जन्म प्रमाण पत्र पर नाम आपके आधार से मेल खाता हो।", true, "check"],
        ["स्व-घोषणा फॉर्म की पुष्टि करें", "पूछें कि क्या हस्ताक्षरित स्व-घोषणा या क्षेत्रीय कार्यालय अनुमति चाहिए।", false, "clock"],
        ["स्क्रीन पर DD/MM/YYYY जांचें", "बायोमेट्रिक पुष्टि से पहले दिन, माह और वर्ष का क्रम ध्यान से देखें।", true, "eye"],
        ["URN रसीद सुरक्षित रखें", "प्रिंटेड रसीद संभालें और myAadhaar या 1947 पर ट्रैक करें।", false, "receipt"]
      ],
      questions: [
        "क्या मेरा जन्म प्रमाण पत्र या 10वीं मार्कशीट वर्तमान UIDAI PoB सूची में मान्य है?",
        "क्या मुझे स्व-घोषणा पत्र या क्षेत्रीय कार्यालय की अपवाद प्रक्रिया की आवश्यकता है?",
        "क्या सबमिट करने से पहले मैं स्क्रीन पर DD/MM/YYYY जांच सकता हूँ?"
      ],
      checklist: [
        ["uidai.gov.in पर जन्म तिथि नियम और एक-बार अपडेट सीमा जांची", true],
        ["मूल जन्म तिथि प्रमाण (जन्म प्रमाण पत्र / पासपोर्ट / 10वीं मार्कशीट) पैक किया", true],
        ["दस्तावेज़ और आधार में पूरे नाम का मिलान सुनिश्चित किया", true],
        ["केंद्र का समय व स्व-घोषणा नियम की जानकारी ली", true],
        ["₹50 शुल्क और सवाल तैयार रखे", false],
        ["स्क्रीन पर DD/MM/YYYY जांचने व URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  mobile: {
    icon: "phone",
    en: {
      title: "Mobile Number Linking / Update",
      overview: "Link your active mobile number for the first time or replace a lost/old number to receive Aadhaar OTPs.",
      fee: "₹50 (Indicative UIDAI Demographic Fee)",
      mode: "In-Centre Only (Biometric Auth Required)",
      caution: "Mobile number linking or changing CANNOT be done online. You must visit an authorised Aadhaar centre in person with your active phone.",
      docRows: [
        ["In-Person Biometric & Basic ID", "mobile", ["Original Aadhaar Card / e-Aadhaar", "Active Mobile Phone (Charged & Receiving SMS)", "Basic Photo ID (Backup)", "Previous Number Note (if replacing)"], "No separate PoI/PoA document is typically required for mobile-only updates; biometric authentication is done on-site."]
      ],
      steps: [
        ["Confirm In-Person Requirement", "Understand that mobile linking cannot be completed online—in-person biometric scan is mandatory.", true, "globe"],
        ["Carry Active Mobile & Aadhaar", "Bring your charged phone with active SIM plus your Aadhaar number/card.", true, "doc"],
        ["Locate Authorised Centre", "Use appointments.uidai.gov.in or Bhuvan locator to find an active ASK/Bank/Post centre.", false, "clock"],
        ["Complete Biometric Verification", "Provide fingerprint/iris scan at the counter for security authentication.", true, "check"],
        ["Verify All 10 Digits on Screen", "Check every digit of your new mobile number on the operator preview screen.", true, "eye"],
        ["Collect URN Slip & Wait for Sync", "Keep the physical URN slip; SMS OTPs work once the update is approved.", false, "receipt"]
      ],
      questions: [
        "Are biometric devices active today for mobile number linking?",
        "Can I check all 10 digits of my mobile number on screen before submission?",
        "How long does mobile linking usually take to activate for mAadhaar/DigiLocker OTPs?"
      ],
      checklist: [
        ["Confirmed mobile number linking requires an in-person visit (cannot be done online)", true],
        ["Packed Original Aadhaar Card / e-Aadhaar & backup Photo ID", true],
        ["Verified active SIM & charged mobile phone to carry to the centre", true],
        ["Confirmed centre timings & biometric counter availability", true],
        ["Prepared ₹50 indicative fee", false],
        ["Ready to double-check all 10 digits on screen & keep URN slip", false]
      ]
    },
    hi: {
      title: "मोबाइल नंबर लिंक / अपडेट (Mobile Update)",
      overview: "पहली बार मोबाइल नंबर जोड़ने या पुराना/खोया नंबर बदलकर आधार OTP सेवा चालू करने के लिए।",
      fee: "₹50 (अनुमानित शुल्क)",
      mode: "केवल केंद्र पर (बायोमेट्रिक अनिवार्य)",
      caution: "मोबाइल नंबर ऑनलाइन नहीं जोड़ा या बदला जा सकता। इसके लिए आपका स्वयं केंद्र जाकर बायोमेट्रिक देना अनिवार्य है।",
      docRows: [
        ["व्यक्तिगत उपस्थिति व सामान्य पहचान", "mobile", ["मूल आधार कार्ड / ई-आधार", "चालू व चार्ज मोबाइल फोन (सक्रिय सिम)", "बैकअप फोटो पहचान पत्र", "लिंक करने वाला 10-अंकों का नंबर"], "केवल मोबाइल नंबर जोड़ने के लिए आमतौर पर अलग दस्तावेज़ नहीं लगता; केंद्र पर बायोमेट्रिक सत्यापन होता है।"]
      ],
      steps: [
        ["केंद्र विज़िट की अनिवार्यता समझें", "मोबाइल नंबर लिंक केवल केंद्र पर बायोमेट्रिक से होता है, ऑनलाइन नहीं।", true, "globe"],
        ["सक्रिय फोन और आधार कार्ड लें", "चार्ज किया हुआ फोन (सक्रिय सिम सहित) और आधार कार्ड साथ रखें।", true, "doc"],
        ["सक्रिय केंद्र खोजें", "appointments.uidai.gov.in या भुवन पोर्टल से नज़दीकी सक्रिय केंद्र खोजें।", false, "clock"],
        ["बायोमेट्रिक सत्यापन कराएं", "काउंटर पर फिंगरप्रिंट या आइरिस स्कैन पूरा करें।", true, "check"],
        ["स्क्रीन पर 10 अंक जांचें", "अंतिम सबमिशन से पहले अपने मोबाइल नंबर के सभी 10 अंक ध्यान से देखें।", true, "eye"],
        ["URN रसीद संभाल कर रखें", "अपडेट स्वीकृत होने के बाद OTP काम करना शुरू कर देंगे।", false, "receipt"]
      ],
      questions: [
        "क्या आज मोबाइल नंबर अपडेट के लिए बायोमेट्रिक मशीन काम कर रही है?",
        "क्या मैं सबमिट करने से पहले स्क्रीन पर 10 अंकों का मोबाइल नंबर जांच सकता हूँ?",
        "लिंक होने के बाद OTP सेवा शुरू होने में लगभग कितना समय लगता है?"
      ],
      checklist: [
        ["पुष्टि की कि मोबाइल नंबर अपडेट के लिए स्वयं केंद्र जाना अनिवार्य है", true],
        ["आधार कार्ड / ई-आधार व बैकअप फोटो आईडी पैक की", true],
        ["लिंक करने वाला सक्रिय व चार्ज मोबाइल फोन साथ रखा", true],
        ["केंद्र का समय और बायोमेट्रिक काउंटर उपलब्धता सुनिश्चित की", true],
        ["₹50 अनुमानित शुल्क साथ रखा", false],
        ["स्क्रीन पर 10 अंक जांचने व URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  biometric: {
    icon: "fingerprint",
    en: {
      title: "Biometric Update (Photo / Fingerprints / Iris)",
      overview: "Refresh your Aadhaar photograph, worn fingerprints, or iris scan when authentication fails at banks/ration shops.",
      fee: "₹100 (Indicative UIDAI Biometric Fee)",
      mode: "In-Centre Only (Special Biometric Hardware)",
      caution: "Ensure the centre has working biometric capture cameras and fingerprint/iris scanners. Wear neat attire with clear face visibility for the photo.",
      docRows: [
        ["Biometric Capture Readiness", "biometric", ["Original Aadhaar Card / e-Aadhaar", "Basic Photo ID (Passport / PAN / Voter ID)", "Clean & Dry Hands (for clear fingerprints)", "No Spectacles / Glare during Iris & Photo"], "No extra PoI/PoA needed unless updating demographic details simultaneously (₹100 covers both if done together)."]
      ],
      steps: [
        ["Check If Demographic Update Needed Too", "Doing biometric + demographic together costs ₹100 total—plan any address/name fix alongside.", true, "globe"],
        ["Carry Aadhaar & Clean Photo ID", "Bring your original Aadhaar card and a valid backup photo ID.", true, "doc"],
        ["Confirm Scanner Availability", "Verify beforehand that the centre's camera, fingerprint, and iris devices are operational.", true, "clock"],
        ["Ensure Clear Capture Conditions", "Keep fingertips clean/dry; remove glasses/cap when prompted for photo and iris.", false, "check"],
        ["Review Captured Photo & Preview", "Confirm your updated photo clarity and details on screen before final sign-off.", true, "eye"],
        ["Retain URN Acknowledgement Slip", "Keep the physical URN slip to track status on myaadhaar.uidai.gov.in or 1947.", false, "receipt"]
      ],
      questions: [
        "Are the photo camera, fingerprint scanner, and iris scanner all working today?",
        "Can I review my newly captured photograph on screen before submission?",
        "Is the official fee ₹100 for biometric refresh?"
      ],
      checklist: [
        ["Checked uidai.gov.in rules for adult biometric refresh", true],
        ["Packed Original Aadhaar Card / e-Aadhaar & backup Photo ID", true],
        ["Confirmed centre has operational photo, fingerprint & iris scanners", true],
        ["Planned any simultaneous demographic update (if needed) to save a trip", false],
        ["Prepared ₹100 indicative official fee", false],
        ["Ready to inspect captured photo on screen & keep URN slip", false]
      ]
    },
    hi: {
      title: "बायोमेट्रिक अपडेट (फोटो / फिंगरप्रिंट / आइरिस)",
      overview: "बैंक, राशन या सिम सत्यापन में फिंगरप्रिंट/फोटो मैच न होने पर अपना बायोमेट्रिक व फोटो ताज़ा करें।",
      fee: "₹100 (अनुमानित बायोमेट्रिक शुल्क)",
      mode: "केवल केंद्र पर (बायोमेट्रिक मशीन द्वारा)",
      caution: "जाने से पहले सुनिश्चित करें कि केंद्र की फोटो, फिंगरप्रिंट और आइरिस मशीनें चालू हैं। फोटो खिंचवाते समय चश्मा या टोपी हटाएं।",
      docRows: [
        ["बायोमेट्रिक कैप्चर तैयारी", "biometric", ["मूल आधार कार्ड / ई-आधार", "सामान्य फोटो आईडी (बैकअप हेतु)", "साफ व सूखे हाथ (फिंगरप्रिंट हेतु)", "फोटो/आइरिस के लिए बिना चश्मे स्पष्ट चेहरा"], "केवल बायोमेट्रिक अपडेट में अलग दस्तावेज़ नहीं लगता; साथ में पता/नाम अपडेट करने पर भी कुल शुल्क ₹100 रहता है।"]
      ],
      steps: [
        ["साथ में कोई अन्य बदलाव जांचें", "बायोमेट्रिक के साथ पता/नाम अपडेट भी ₹100 में एक साथ हो सकता है।", true, "globe"],
        ["आधार व बैकअप आईडी साथ रखें", "मूल आधार कार्ड और एक मान्य फोटो पहचान पत्र पैक करें।", true, "doc"],
        ["मशीनों के चालू होने की पुष्टि करें", "सुनिश्चित करें कि केंद्र पर कैमरा, फिंगरप्रिंट और आइरिस स्कैनर कार्यरत हैं।", true, "clock"],
        ["कैप्चर के लिए तैयार रहें", "अंगुलियाँ साफ/सूखी रखें तथा फोटो के समय चश्मा उतारें।", false, "check"],
        ["नई फोटो और प्रीव्यू जांचें", "सबमिट करने से पहले स्क्रीन पर अपनी नई फोटो की स्पष्टता देखें।", true, "eye"],
        ["URN रसीद सुरक्षित रखें", "प्रिंटेड URN स्लिप से myAadhaar या 1947 पर स्टेटस ट्रैक करें।", false, "receipt"]
      ],
      questions: [
        "क्या आज फोटो कैमरा, फिंगरप्रिंट और आइरिस स्कैनर तीनों चालू हैं?",
        "क्या सबमिट करने से पहले मैं स्क्रीन पर अपनी नई फोटो देख सकता हूँ?",
        "क्या बायोमेट्रिक अपडेट का आधिकारिक शुल्क ₹100 है?"
      ],
      checklist: [
        ["uidai.gov.in पर बायोमेट्रिक अपडेट नियम जांचे", true],
        ["मूल आधार कार्ड / ई-आधार व बैकअप फोटो आईडी पैक की", true],
        ["केंद्र पर बायोमेट्रिक व कैमरा मशीनें चालू होने की पुष्टि की", true],
        ["यदि नाम/पता भी सुधारना हो तो एक साथ करने की योजना बनाई", false],
        ["₹100 अनुमानित शुल्क साथ रखा", false],
        ["स्क्रीन पर फोटो जांचने और URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  gender: {
    icon: "user",
    en: {
      title: "Gender / Demographic Correction",
      overview: "Correct an erroneously recorded Gender entry or minor demographic detail on your Aadhaar record.",
      fee: "₹50 (Indicative UIDAI Demographic Fee)",
      mode: "In-Centre Only (Supporting PoI / Exception Check)",
      caution: "UIDAI allows Gender update typically ONCE in a lifetime. Carry a valid government Photo ID (or Gazette/Medical certificate for legal gender transition).",
      docRows: [
        ["Proof of Identity / Transition Proof", "poi", ["Passport", "Voter ID", "PAN Card (with Photo ID)", "Govt Photo ID showing correct Gender", "Medical / District Magistrate Certificate (if transition)"], "Original document required; repeat gender corrections fall under UIDAI exception review."]
      ],
      steps: [
        ["Check Lifetime Gender Update Rule", "Confirm on uidai.gov.in if your one-time gender update limit is available.", true, "globe"],
        ["Pack Original Supporting Proof", "Carry a valid original Photo ID showing correct gender (or legal transition certificate).", true, "doc"],
        ["Confirm Centre Hours & Exception Desk", "Verify whether a standard centre handles your case or Regional Office guidance applies.", false, "clock"],
        ["Verify Exact Record Consistency", "Ensure your name and DOB align with the supporting ID.", true, "check"],
        ["Check Preview Screen Carefully", "Confirm the updated Gender field on the operator screen before final confirmation.", true, "eye"],
        ["Retain URN Acknowledgement Slip", "Save the physical URN receipt and track on myaadhaar.uidai.gov.in or 1947.", false, "receipt"]
      ],
      questions: [
        "Is my Photo ID / certificate valid for a Gender correction under current UIDAI rules?",
        "Does this require standard centre processing or an exception form?",
        "Can I confirm the updated Gender field on screen before final approval?"
      ],
      checklist: [
        ["Verified UIDAI Gender correction rules & lifetime limit on uidai.gov.in", true],
        ["Packed Original Photo ID / legal certificate showing correct Gender", true],
        ["Confirmed name & DOB consistency across documents", true],
        ["Confirmed centre working hours & appointment/token process", true],
        ["Prepared ₹50 indicative fee", false],
        ["Ready to inspect preview screen & collect physical URN slip", false]
      ]
    },
    hi: {
      title: "लिंग / जनसांख्यिकीय सुधार (Gender Correction)",
      overview: "आधार रिकॉर्ड में गलत दर्ज लिंग (Gender) या सामान्य जनसांख्यिकीय विवरण को सही करने के लिए।",
      fee: "₹50 (अनुमानित डेमोग्राफिक शुल्क)",
      mode: "केवल केंद्र पर (मूल PoI / अपवाद जांच)",
      caution: "लिंग सुधार सामान्यतः जीवन में केवल एक बार मान्य होता है। सही विवरण वाला सरकारी फोटो पहचान पत्र (या कानूनी प्रमाण पत्र) मूल रूप में साथ रखें।",
      docRows: [
        ["पहचान / लिंग सुधार प्रमाण", "poi", ["पासपोर्ट", "वोटर आईडी", "सरकारी फोटो पहचान पत्र", "जिला मजिस्ट्रेट / मेडिकल प्रमाण पत्र (परिवर्तन हेतु)"], "मूल दस्तावेज़ अनिवार्य है; एक से अधिक बार बदलाव के लिए अपवाद प्रक्रिया लागू होती है।"]
      ],
      steps: [
        ["आजीवन अपडेट सीमा जांचें", "uidai.gov.in पर पुष्टि करें कि एक-बार लिंग अपडेट विकल्प उपलब्ध है।", true, "globe"],
        ["मूल प्रमाण पत्र पैक करें", "सही लिंग दर्शाने वाला मूल सरकारी फोटो पहचान पत्र या प्रमाण पत्र रखें।", true, "doc"],
        ["केंद्र व अपवाद नियम पुष्टि करें", "जांचें कि सामान्य केंद्र या क्षेत्रीय कार्यालय की प्रक्रिया लागू होती है।", false, "clock"],
        ["अन्य विवरणों का मिलान करें", "सुनिश्चित करें कि नाम व जन्म तिथि दस्तावेज़ से मेल खाती हो।", true, "check"],
        ["स्क्रीन पर प्रीव्यू जांचें", "सबमिट करने से पहले ऑपरेटर स्क्रीन पर सही लिंग विकल्प सत्यापित करें।", true, "eye"],
        ["URN रसीद सुरक्षित रखें", "रसीद से myAadhaar या 1947 पर स्टेटस ट्रैक करें।", false, "receipt"]
      ],
      questions: [
        "क्या मेरा प्रमाण पत्र वर्तमान UIDAI नियमों के तहत लिंग सुधार के लिए मान्य है?",
        "क्या इसके लिए किसी विशेष अपवाद फॉर्म की आवश्यकता है?",
        "क्या मैं सबमिट करने से पहले स्क्रीन पर सुधार की जांच कर सकता हूँ?"
      ],
      checklist: [
        ["uidai.gov.in पर लिंग सुधार नियम और आजीवन सीमा जांची", true],
        ["मूल सरकारी फोटो पहचान पत्र / कानूनी प्रमाण पत्र पैक किया", true],
        ["नाम और जन्म तिथि का मिलान सुनिश्चित किया", true],
        ["केंद्र का समय और टोकन/अपॉइंटमेंट नियम जांचे", true],
        ["₹50 अनुमानित शुल्क तैयार रखा", false],
        ["स्क्रीन प्रीव्यू जांचने और URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  child_biometric: {
    icon: "child",
    en: {
      title: "Child Mandatory Biometric Update (Age 5 & 15)",
      overview: "Mandatory biometric update (photo, fingerprints, iris) for children turning 5 or 15 years old to keep their Aadhaar active.",
      fee: "FREE (₹0 — Official UIDAI Free Service at Age 5 & 15)",
      mode: "In-Centre Only (Child Must Accompany Parent/Guardian)",
      caution: "Mandatory Biometric Updates at ages 5 and 15 are 100% FREE. The child must visit the centre in person with a parent/guardian.",
      docRows: [
        ["Child & Parent Verification", "child", ["Child's Original Aadhaar Card / e-Aadhaar", "Parent/Guardian Aadhaar (for HoF/accompanying)", "Birth Certificate / School ID (helpful backup)", "No extra PoA/PoI needed if only biometrics updated"], "Free of cost at ages 5–7 and 15–17 under UIDAI Mandatory Biometric Update (MBU) guidelines."]
      ],
      steps: [
        ["Check Child's Age Window", "Verify if the child is in the free Mandatory Biometric Update bracket (5–7 yrs or 15–17 yrs).", true, "globe"],
        ["Carry Child's Aadhaar & Parent ID", "Pack the child's original Aadhaar card and parent/guardian Aadhaar.", true, "doc"],
        ["Book Slot & Plan Child-Friendly Time", "Pick a morning slot at an Aadhaar Seva Kendra to avoid long waits with children.", false, "clock"],
        ["Verify No Extra Fee for MBU Only", "Confirm no fee is charged if only biometrics are being updated (demographic edits add ₹50).", true, "check"],
        ["Check Child's Photo & Name Preview", "Ensure the child's newly captured photo is clear and details match.", true, "eye"],
        ["Collect URN Acknowledgement Slip", "Keep the physical URN slip and track update on myaadhaar.uidai.gov.in or 1947.", false, "receipt"]
      ],
      questions: [
        "Is this Mandatory Biometric Update free (₹0) since the child is turning 5 / 15?",
        "Are fingerprint and iris scanners calibrated and working for children today?",
        "Can I review the child's new photograph on screen before final confirmation?"
      ],
      checklist: [
        ["Verified child's Mandatory Biometric Update eligibility on uidai.gov.in", true],
        ["Packed child's Original Aadhaar Card & parent/guardian ID", true],
        ["Confirmed child will accompany in person for biometric capture", true],
        ["Checked morning slot / Aadhaar Seva Kendra appointment availability", true],
        ["Noted that MBU-only update is ₹0 (free)", false],
        ["Ready to review child's new photo on screen & collect URN slip", false]
      ]
    },
    hi: {
      title: "बच्चों का अनिवार्य बायोमेट्रिक अपडेट (आयु 5 व 15 वर्ष)",
      overview: "5 वर्ष और 15 वर्ष की आयु पूरी करने वाले बच्चों का आधार सक्रिय रखने हेतु अनिवार्य फोटो, फिंगरप्रिंट व आइरिस अपडेट।",
      fee: "निःशुल्क (₹0 — 5 व 15 वर्ष पर UIDAI द्वारा मुफ्त)",
      mode: "केवल केंद्र पर (बच्चे का साथ आना अनिवार्य)",
      caution: "5 और 15 वर्ष की आयु पर अनिवार्य बायोमेट्रिक अपडेट 100% निःशुल्क है। माता-पिता/अभिभावक के साथ बच्चे का केंद्र जाना ज़रूरी है।",
      docRows: [
        ["बच्चे व अभिभावक का विवरण", "child", ["बच्चे का मूल आधार कार्ड / ई-आधार", "माता-पिता / अभिभावक का आधार कार्ड", "जन्म प्रमाण पत्र / स्कूल आईडी (बैकअप)", "केवल बायोमेट्रिक हेतु अन्य दस्तावेज़ नहीं लगता"], "5–7 वर्ष व 15–17 वर्ष की आयु सीमा में UIDAI नियमों के तहत यह सेवा पूर्णतः निःशुल्क है।"]
      ],
      steps: [
        ["आयु सीमा की पुष्टि करें", "जांचें कि बच्चा 5–7 वर्ष या 15–17 वर्ष के निःशुल्क MBU दायरे में आता है।", true, "globe"],
        ["बच्चे का आधार व अभिभावक आईडी लें", "बच्चे का मूल आधार कार्ड और माता-पिता का आधार साथ रखें।", true, "doc"],
        ["सुबह का स्लॉट चुनें", "बच्चों के साथ लंबी कतार से बचने के लिए सुबह का अपॉइंटमेंट लें।", false, "clock"],
        ["निःशुल्क सेवा की पुष्टि करें", "केवल बायोमेट्रिक अपडेट पर कोई शुल्क नहीं लगता (पता/नाम जोड़ने पर ₹50)।", true, "check"],
        ["स्क्रीन पर बच्चे की फोटो जांचें", "नई फोटो की स्पष्टता और विवरण ध्यान से देखें।", true, "eye"],
        ["URN रसीद संभाल कर रखें", "काउंटर से मिली URN स्लिप से myAadhaar या 1947 पर ट्रैक करें।", false, "receipt"]
      ],
      questions: [
        "क्या 5 / 15 वर्ष के बच्चे का यह अनिवार्य बायोमेट्रिक अपडेट पूर्णतः निःशुल्क (₹0) है?",
        "क्या आज बच्चों के फिंगरप्रिंट व आइरिस स्कैनर सही काम कर रहे हैं?",
        "क्या मैं सबमिट करने से पहले स्क्रीन पर बच्चे की नई फोटो देख सकता हूँ?"
      ],
      checklist: [
        ["uidai.gov.in पर बच्चे के अनिवार्य बायोमेट्रिक अपडेट नियम जांचे", true],
        ["बच्चे का मूल आधार कार्ड और अभिभावक का आधार पैक किया", true],
        ["माता-पिता के साथ बच्चे की व्यक्तिगत उपस्थिति सुनिश्चित की", true],
        ["केंद्र का सुबह का स्लॉट या अपॉइंटमेंट समय तय किया", true],
        ["जानकारी रखी कि केवल MBU सेवा ₹0 (निःशुल्क) है", false],
        ["बच्चे की नई फोटो जांचने व URN रसीद लेने के लिए तैयार", false]
      ]
    }
  },

  doc_update: {
    icon: "refresh",
    en: {
      title: "Document Update (10-Year PoI / PoA Refresh)",
      overview: "Re-upload valid Proof of Identity (PoI) and Proof of Address (PoA) if your Aadhaar is over 10 years old without recent document updates.",
      fee: "₹50 at Centre (Check myAadhaar for Free Online Promo)",
      mode: "Online (myAadhaar) or In-Centre",
      caution: "Your PoI and PoA documents MUST match the exact Name and Address already printed on your Aadhaar—this service validates records without changing details.",
      docRows: [
        ["Matching Proof of Identity (PoI)", "poi", ["Passport", "PAN Card", "Voter ID", "Driving Licence", "Ration / Govt Photo ID"], "Name on PoI must exactly match the name on your existing Aadhaar."],
        ["Matching Proof of Address (PoA)", "poa", ["Passport", "Voter ID", "Bank / Post Passbook", "Electricity / Water / Gas Bill (<3 mos)", "Property Tax / Rent Agreement"], "Address on PoA must match your existing Aadhaar address (otherwise choose Address Update instead)."]
      ],
      steps: [
        ["Try Free/Low-Cost myAadhaar First", "Check myaadhaar.uidai.gov.in—Document Update can often be completed online in 5 minutes.", true, "globe"],
        ["Pack Both Matching PoI & PoA", "Carry original Proof of Identity AND Proof of Address matching your current Aadhaar.", true, "doc"],
        ["Check Exact Spelling Match", "If your name or address changed, choose Name/Address Update instead of Document Update.", true, "check"],
        ["Confirm Centre Hours & Token", "If visiting a centre (no mobile OTP), confirm timings and token rules.", false, "clock"],
        ["Verify Uploaded Scan Quality", "Ask the operator to ensure scanned PoI/PoA images are clear and uncropped.", true, "eye"],
        ["Collect URN Acknowledgement Slip", "Save the physical URN slip and track status on myaadhaar.uidai.gov.in or 1947.", false, "receipt"]
      ],
      questions: [
        "Do both my PoI and PoA documents match my existing Aadhaar name and address?",
        "Are the scanned PDFs/images clear and complete before final upload?",
        "What is the applicable fee at the centre vs. online myAadhaar?"
      ],
      checklist: [
        ["Checked myaadhaar.uidai.gov.in to see if Document Update can be done online", true],
        ["Packed Original PoI (Passport / PAN / Voter ID / Driving Licence) matching Aadhaar name", true],
        ["Packed Original PoA (Passbook / Utility Bill <3 mos / Voter ID) matching Aadhaar address", true],
        ["Confirmed centre timings if visiting in person", true],
        ["Confirmed ₹50 indicative centre fee (if not done online)", false],
        ["Ready to check scan clarity & keep URN Acknowledgement Slip", false]
      ]
    },
    hi: {
      title: "दस्तावेज़ अपडेट (10-वर्षीय PoI / PoA नवीनीकरण)",
      overview: "यदि आपका आधार 10 वर्ष से अधिक पुराना है और हाल ही में कोई दस्तावेज़ अपडेट नहीं हुआ है, तो अपने PoI व PoA पुनः सत्यापित करें।",
      fee: "केंद्र पर ₹50 (myAadhaar पर ऑनलाइन छूट जांचें)",
      mode: "ऑनलाइन (myAadhaar) या केंद्र पर",
      caution: "आपके PoI और PoA दोनों दस्तावेज़ों में नाम व पता आपके मौजूदा आधार से 100% मेल खाना चाहिए।",
      docRows: [
        ["मेल खाता पहचान प्रमाण (PoI)", "poi", ["पासपोर्ट", "पैन कार्ड", "वोटर आईडी", "ड्राइविंग लाइसेंस", "राशन / सरकारी फोटो आईडी"], "PoI पर नाम आपके मौजूदा आधार के नाम से ठीक-ठीक मेल खाना चाहिए।"],
        ["मेल खाता पते का प्रमाण (PoA)", "poa", ["पासपोर्ट", "वोटर आईडी", "बैंक / डाक पासबुक", "बिजली / पानी / गैस बिल (<3 माह)", "रेंट एग्रीमेंट"], "PoA पर पता मौजूदा आधार पते से मेल खाना चाहिए (अन्यथा पहले 'पता अपडेट' चुनें)।"]
      ],
      steps: [
        ["पहले myAadhaar ऑनलाइन पोर्टल देखें", "myaadhaar.uidai.gov.in पर जांचें कि यह दस्तावेज़ अपलोड ऑनलाइन हो सकता है या नहीं।", true, "globe"],
        ["मेल खाते मूल PoI और PoA लें", "मौजूदा आधार से मेल खाने वाले मूल पहचान व पते के प्रमाण साथ रखें।", true, "doc"],
        ["नाम और पता मिलान जांचें", "यदि नाम या पता बदला है तो 'दस्तावेज़ अपडेट' के बजाय 'पता/नाम अपडेट' चुनें।", true, "check"],
        ["केंद्र समय व टोकन जांचें", "यदि मोबाइल OTP न हो तो केंद्र पर जाने का समय पहले पुष्टि करें।", false, "clock"],
        ["स्कैन की स्पष्टता जांचें", "ऑपरेटर से सुनिश्चित करें कि अपलोड किए गए दस्तावेज़ साफ और पूरे हैं।", true, "eye"],
        ["URN रसीद संभाल कर रखें", "रसीद पर छपे URN नंबर से myAadhaar या 1947 पर स्थिति देखें।", false, "receipt"]
      ],
      questions: [
        "क्या मेरे PoI और PoA दोनों मौजूदा आधार नाम व पते से पूरी तरह मेल खाते हैं?",
        "क्या अपलोड करने से पहले दस्तावेज़ का स्कैन साफ और पूरा दिख रहा है?",
        "केंद्र पर शुल्क क्या है और रसीद से स्टेटस कैसे चेक होगा?"
      ],
      checklist: [
        ["myaadhaar.uidai.gov.in पर ऑनलाइन दस्तावेज़ अपडेट विकल्प जांचा", true],
        ["आधार नाम से मेल खाता मूल PoI (पासपोर्ट / पैन / वोटर आईडी) पैक किया", true],
        ["आधार पते से मेल खाता मूल PoA (पासबुक / <3 माह बिल / वोटर आईडी) पैक किया", true],
        ["केंद्र जाने पर समय व टोकन नियम की पुष्टि की", true],
        ["केंद्र शुल्क (₹50 अनुमानित) की जानकारी रखी", false],
        ["स्कैन की स्पष्टता जांचने और URN रसीद लेने के लिए तैयार", false]
      ]
    }
  }
};