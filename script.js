// ======================================================
// MARRAKECH INSIDER 🇲🇦
// Language switch + Build My Marrakech Day
// ======================================================

const translations = {
    en: {
        nav: ["Home", "Discover", "Budget", "My Day"],

        heroSmall: "WELCOME TO MARRAKECH",
        heroTitle: "Marrakech",
        heroSpan: "Feel the Magic.",
        heroText:
            "Discover the Red City through its streets, gardens, palaces, shopping spots, food and unforgettable experiences.",
        heroButton: "EXPLORE THE RED CITY →",

        introLabel: "🌴 WELCOME TO MARRAKECH",
        introTitle: "A city that tells a story",
        introTexts: [
            "Here, every street has a story, every sunset has its own color, and every corner hides a new experience.",
            "From the streets of the Medina to peaceful gardens, from traditional palaces to modern shopping centers, discover Marrakech your way and according to your budget."
        ],

        categoriesLabel: "EXPLORE YOUR WAY",
        categoriesTitle: "What are you looking for?",
        categories: [
            ["Historic Places", "Palaces, monuments & Medina"],
            ["Nature & Parks", "Gardens, walks & outdoor spots"],
            ["Shopping", "Malls, souks & modern shopping"],
            ["Food & Cafés", "Moroccan food & places to eat"],
            ["Activities", "Things to do around Marrakech"],
            ["Free Places", "Enjoy Marrakech on a small budget"]
        ],

        placesLabel: "📍 PLACES TO KNOW",
        placesTitle: "Marrakech Must-Sees",
        placesDescription:
            "Real places, useful information and prices whenever they can be verified from an official source.",

        places: [
            {
                tag: "FREE AREA",
                title: "Jemaa el-Fna",
                text:
                    "The famous square at the heart of Marrakech, surrounded by the Medina and traditional souks.",
                details: "🆓 Square access"
            },
            {
                tag: "HISTORY",
                title: "Bahia Palace",
                text:
                    "Historic palace with courtyards, gardens, zellige, marble and traditional Moroccan decoration.",
                price1: "🇲🇦 Moroccan / Resident: 30 DH",
                price2: "🌍 Foreigner: 100 DH",
                detail: "⏰ Check current opening hours"
            },
            {
                tag: "HISTORY",
                title: "El Badi Palace",
                text:
                    "Discover the impressive ruins and architecture of one of Marrakech's historic palaces.",
                price1: "🇲🇦 Moroccan / Resident: 30 DH",
                price2: "🌍 Foreigner: 100 DH",
                detail: "⏰ Check current opening hours"
            },
            {
                tag: "NATURE",
                title: "Menara",
                text:
                    "A peaceful outdoor area known for its gardens, basin and the historic Menara Pavilion.",
                price1: "🇲🇦 Pavilion: 30 DH",
                price2: "🌍 Foreigner: 60 DH",
                detail: "🌿 Outdoor spot"
            },
            {
                tag: "ICONIC",
                title: "Koutoubia",
                text:
                    "One of Marrakech's most recognizable landmarks, close to Jemaa el-Fna.",
                detail: "👀 Exterior sightseeing"
            },
            {
                tag: "SHOPPING",
                title: "Ménara Mall",
                text:
                    "A modern shopping destination where visitors can shop, eat and spend time indoors.",
                detail: "🆓 Mall access"
            }
        ],

        discover: "Discover →",

        freeLabel: "🆓 LOW-BUDGET MARRAKECH",
        freeTitle: "I have little or no budget. What can I do?",
        freeCards: [
            [
                "Walk through the Medina",
                "Explore the old streets, architecture and traditional atmosphere on foot."
            ],
            [
                "Enjoy outdoor spaces",
                "Look for public outdoor spots where you can walk, relax and enjoy Marrakech."
            ],
            [
                "Watch the sunset",
                "Find a public viewpoint and enjoy the colors of Marrakech at sunset."
            ]
        ],

        plannerLabel: "✨ YOUR PERSONAL MARRAKECH",
        plannerTitle: "Build My Marrakech Day",
        plannerText:
            "Tell us what you like and we'll help you create a Marrakech day that fits you.",

        questions: [
            "⏰ How much time do you have?",
            "💰 What's your budget?",
            "❤️ What do you enjoy?",
            "👥 Who are you travelling with?",
            "🚶 How do you want to move around?",
            "📍 Where are you staying?"
        ],

        options: [
            ["3 hours", "Half day", "Full day", "Day + night"],
            ["🆓 0 DH", "💵 Under 100 DH", "💰 100–300 DH", "💎 300+ DH"],
            ["🕌 Culture", "🌿 Nature", "🛍️ Shopping", "🍽️ Food", "📸 Photos", "🎯 Activities"],
            ["👤 Solo", "👫 Friends", "👨‍👩‍👧 Family", "👩‍❤️‍👨 Couple"],
            ["🚶 Walking", "🚕 Taxi", "🚗 Car", "🚌 Public transport"],
            ["Medina", "Guéliz", "Hivernage", "Other"]
        ],

        createDay: "✨ CREATE MY MARRAKECH DAY",

        budgetLabel: "💰 PLAN SMART",
        budgetTitle: "Marrakech according to your budget",
        budget: [
            ["0 – 100 DH", "Walk, discover public areas, explore the Medina and choose affordable food and cafés."],
            ["100 – 300 DH", "Mix a cultural visit with food, cafés or another affordable experience."],
            ["300+ DH", "Discover more activities, restaurants and premium experiences."]
        ],

        tipsLabel: "💡 USEFUL TIPS",
        tipsTitle: "Before you visit",
        tips: [
            ["Check the price", "Ticket prices can change, so check the official source before visiting."],
            ["Check the location", "Plan nearby places together to save time during your day."],
            ["Enjoy the moment", "Marrakech is full of beautiful streets, architecture and views."]
        ],

        finalText: "YOUR MARRAKECH ADVENTURE STARTS HERE",
        finalTitle: "Marrakech is waiting for you. ❤️",
        finalButton: "BUILD MY DAY →",

        footer: "Discover • Taste • Relax • Shop • Experience",

        resultTitle: "✨ Your Marrakech Day",
        resultNote:
            "⚠️ Prices and opening hours can change. Check the official source before visiting."
    },

    fr: {
        nav: ["Accueil", "Découvrir", "Budget", "Ma journée"],

        heroSmall: "BIENVENUE À MARRAKECH",
        heroTitle: "Marrakech",
        heroSpan: "Vivez la magie.",
        heroText:
            "Découvrez la ville rouge à travers ses rues, ses jardins, ses palais, ses boutiques, sa gastronomie et ses expériences inoubliables.",
        heroButton: "EXPLORER LA VILLE ROUGE →",

        introLabel: "🌴 BIENVENUE À MARRAKECH",
        introTitle: "Une ville qui raconte une histoire",
        introTexts: [
            "Ici, chaque rue raconte une histoire, chaque coucher de soleil a sa propre couleur et chaque coin cache une nouvelle expérience.",
            "Des rues de la Médina aux jardins paisibles, des palais traditionnels aux centres commerciaux modernes, découvrez Marrakech à votre façon et selon votre budget."
        ],

        categoriesLabel: "EXPLOREZ À VOTRE FAÇON",
        categoriesTitle: "Que recherchez-vous ?",
        categories: [
            ["Lieux historiques", "Palais, monuments et Médina"],
            ["Nature et jardins", "Jardins, promenades et espaces extérieurs"],
            ["Shopping", "Centres commerciaux, souks et shopping moderne"],
            ["Restaurants et cafés", "Cuisine marocaine et bonnes adresses"],
            ["Activités", "Que faire à Marrakech"],
            ["Lieux gratuits", "Profitez de Marrakech avec un petit budget"]
        ],

        placesLabel: "📍 LES INCONTOURNABLES",
        placesTitle: "Les lieux à découvrir à Marrakech",
        placesDescription:
            "De vrais endroits, des informations utiles et des prix lorsqu'ils peuvent être vérifiés auprès d'une source officielle.",

        places: [
            {
                tag: "ZONE GRATUITE",
                title: "Jemaa el-Fna",
                text:
                    "La célèbre place au cœur de Marrakech, entourée par la Médina et les souks traditionnels.",
                details: "🆓 Accès à la place"
            },
            {
                tag: "HISTOIRE",
                title: "Palais Bahia",
                text:
                    "Palais historique avec cours, jardins, zellige, marbre et décoration marocaine traditionnelle.",
                price1: "🇲🇦 Marocain / Résident : 30 DH",
                price2: "🌍 Étranger : 100 DH",
                detail: "⏰ Vérifier les horaires actuels"
            },
            {
                tag: "HISTOIRE",
                title: "Palais El Badi",
                text:
                    "Découvrez les ruines impressionnantes et l'architecture d'un des palais historiques de Marrakech.",
                price1: "🇲🇦 Marocain / Résident : 30 DH",
                price2: "🌍 Étranger : 100 DH",
                detail: "⏰ Vérifier les horaires actuels"
            },
            {
                tag: "NATURE",
                title: "Ménara",
                text:
                    "Un espace extérieur paisible connu pour ses jardins, son bassin et le pavillon historique de la Ménara.",
                price1: "🇲🇦 Pavillon : 30 DH",
                price2: "🌍 Étranger : 60 DH",
                detail: "🌿 Espace extérieur"
            },
            {
                tag: "EMBLÉMATIQUE",
                title: "Koutoubia",
                text:
                    "L'un des monuments les plus reconnaissables de Marrakech, près de Jemaa el-Fna.",
                detail: "👀 Vue extérieure"
            },
            {
                tag: "SHOPPING",
                title: "Ménara Mall",
                text:
                    "Un centre commercial moderne où vous pouvez faire du shopping, manger et passer du temps à l'intérieur.",
                detail: "🆓 Accès au centre commercial"
            }
        ],

        discover: "Découvrir →",

        freeLabel: "🆓 MARRAKECH PETIT BUDGET",
        freeTitle: "J'ai peu ou pas de budget. Que puis-je faire ?",
        freeCards: [
            [
                "Se promener dans la Médina",
                "Découvrez les ruelles, l'architecture et l'ambiance traditionnelle à pied."
            ],
            [
                "Profiter des espaces extérieurs",
                "Découvrez des espaces publics où vous pouvez marcher, vous détendre et profiter de Marrakech."
            ],
            [
                "Regarder le coucher du soleil",
                "Trouvez un point de vue public et profitez des couleurs de Marrakech au coucher du soleil."
            ]
        ],

        plannerLabel: "✨ VOTRE MARRAKECH SUR MESURE",
        plannerTitle: "Créez ma journée à Marrakech",
        plannerText:
            "Dites-nous ce que vous aimez et nous vous aiderons à créer une journée à Marrakech adaptée à vos envies.",

        questions: [
            "⏰ Combien de temps avez-vous ?",
            "💰 Quel est votre budget ?",
            "❤️ Qu'aimez-vous ?",
            "👥 Avec qui voyagez-vous ?",
            "🚶 Comment souhaitez-vous vous déplacer ?",
            "📍 Où séjournez-vous ?"
        ],

        options: [
            ["3 heures", "Demi-journée", "Journée complète", "Journée + nuit"],
            ["🆓 0 DH", "💵 Moins de 100 DH", "💰 100–300 DH", "💎 300+ DH"],
            ["🕌 Culture", "🌿 Nature", "🛍️ Shopping", "🍽️ Gastronomie", "📸 Photos", "🎯 Activités"],
            ["👤 Seul(e)", "👫 Amis", "👨‍👩‍👧 Famille", "👩‍❤️‍👨 Couple"],
            ["🚶 À pied", "🚕 Taxi", "🚗 Voiture", "🚌 Transport public"],
            ["Médina", "Guéliz", "Hivernage", "Autre"]
        ],

        createDay: "✨ CRÉER MA JOURNÉE À MARRAKECH",

        budgetLabel: "💰 PLANIFIEZ INTELLIGEMMENT",
        budgetTitle: "Marrakech selon votre budget",
        budget: [
            ["0 – 100 DH", "Promenez-vous, découvrez les espaces publics, explorez la Médina et choisissez des cafés et repas abordables."],
            ["100 – 300 DH", "Combinez une visite culturelle avec un repas, un café ou une autre expérience abordable."],
            ["300+ DH", "Découvrez davantage d'activités, de restaurants et d'expériences premium."]
        ],

        tipsLabel: "💡 CONSEILS UTILES",
        tipsTitle: "Avant votre visite",
        tips: [
            ["Vérifiez les prix", "Les prix des billets peuvent changer. Consultez la source officielle avant votre visite."],
            ["Vérifiez l'emplacement", "Regroupez les lieux proches pour gagner du temps pendant votre journée."],
            ["Profitez du moment", "Marrakech regorge de belles rues, d'architecture et de points de vue."]
        ],

        finalText: "VOTRE AVENTURE À MARRAKECH COMMENCE ICI",
        finalTitle: "Marrakech vous attend. ❤️",
        finalButton: "CRÉER MA JOURNÉE →",

        footer: "Découvrez • Goûtez • Relaxez-vous • Faites du shopping • Vivez l'expérience",

        resultTitle: "✨ Votre journée à Marrakech",
        resultNote:
            "⚠️ Les prix et les horaires peuvent changer. Vérifiez la source officielle avant votre visite."
    },

    ar: {
        nav: ["الرئيسية", "اكتشف", "الميزانية", "يومي"],

        heroSmall: "مرحباً بكم في مراكش",
        heroTitle: "مراكش",
        heroSpan: "عِش السحر.",
        heroText:
            "اكتشف المدينة الحمراء من خلال أزقتها وحدائقها وقصورها ومراكز التسوق ومطاعمها وتجاربها المميزة.",
        heroButton: "اكتشف المدينة الحمراء ←",

        introLabel: "🌴 مرحباً بكم في مراكش",
        introTitle: "مدينة تحكي قصة",
        introTexts: [
            "هنا، كل شارع يحكي قصة، وكل غروب شمس له لونه الخاص، وكل زاوية تخبئ تجربة جديدة.",
            "من أزقة المدينة القديمة إلى الحدائق الهادئة، ومن القصور التقليدية إلى مراكز التسوق الحديثة، اكتشف مراكش بطريقتك الخاصة ووفق ميزانيتك."
        ],

        categoriesLabel: "اكتشف بطريقتك",
        categoriesTitle: "ماذا تبحث؟",
        categories: [
            ["أماكن تاريخية", "قصور ومعالم والمدينة القديمة"],
            ["الطبيعة والحدائق", "حدائق ونزهات وفضاءات خارجية"],
            ["التسوق", "مراكز تجارية وأسواق وتسوق عصري"],
            ["المطاعم والمقاهي", "المأكولات المغربية وأماكن الأكل"],
            ["الأنشطة", "أشياء يمكنك القيام بها في مراكش"],
            ["أماكن مجانية", "استمتع بمراكش بميزانية صغيرة"]
        ],

        placesLabel: "📍 أماكن تستحق الزيارة",
        placesTitle: "أجمل الأماكن في مراكش",
        placesDescription:
            "أماكن حقيقية ومعلومات مفيدة وأثمان يتم إدراجها عندما يمكن التحقق منها من مصدر رسمي.",

        places: [
            {
                tag: "منطقة مجانية",
                title: "ساحة جامع الفنا",
                text:
                    "الساحة الشهيرة في قلب مراكش، وتحيط بها المدينة القديمة والأسواق التقليدية.",
                details: "🆓 الدخول إلى الساحة"
            },
            {
                tag: "تاريخ",
                title: "قصر الباهية",
                text:
                    "قصر تاريخي يضم باحات وحدائق وزليجاً ورخاماً وزخارف مغربية تقليدية.",
                price1: "🇲🇦 مغربي / مقيم: 30 درهم",
                price2: "🌍 أجنبي: 100 درهم",
                detail: "⏰ تحقق من أوقات الزيارة الحالية"
            },
            {
                tag: "تاريخ",
                title: "قصر البديع",
                text:
                    "اكتشف آثاراً وهندسة معمارية مميزة لأحد القصور التاريخية في مراكش.",
                price1: "🇲🇦 مغربي / مقيم: 30 درهم",
                price2: "🌍 أجنبي: 100 درهم",
                detail: "⏰ تحقق من أوقات الزيارة الحالية"
            },
            {
                tag: "طبيعة",
                title: "المنارة",
                text:
                    "فضاء خارجي هادئ معروف بحدائقه وحوضه وجناح المنارة التاريخي.",
                price1: "🇲🇦 الجناح: 30 درهم",
                price2: "🌍 أجنبي: 60 درهم",
                detail: "🌿 فضاء خارجي"
            },
            {
                tag: "معلم مميز",
                title: "الكُتبية",
                text:
                    "واحد من أشهر معالم مراكش، ويوجد بالقرب من ساحة جامع الفنا.",
                detail: "👀 مشاهدة من الخارج"
            },
            {
                tag: "تسوق",
                title: "منارة مول",
                text:
                    "مركز تجاري عصري للتسوق والأكل وقضاء الوقت في أجواء مريحة.",
                detail: "🆓 الدخول إلى المركز التجاري"
            }
        ],

        discover: "اكتشف ←",

        freeLabel: "🆓 مراكش بميزانية صغيرة",
        freeTitle: "عندي ميزانية قليلة أو 0 درهم، ماذا يمكنني أن أفعل؟",
        freeCards: [
            [
                "التجول في المدينة القديمة",
                "اكتشف الأزقة القديمة والهندسة المعمارية والأجواء التقليدية سيراً على الأقدام."
            ],
            [
                "الاستمتاع بالفضاءات الخارجية",
                "اكتشف أماكن عمومية يمكنك فيها المشي والاسترخاء والاستمتاع بمراكش."
            ],
            [
                "مشاهدة غروب الشمس",
                "ابحث عن مكان عمومي مناسب واستمتع بألوان مراكش وقت الغروب."
            ]
        ],

        plannerLabel: "✨ مراكش بطريقتك",
        plannerTitle: "صمّم يومك في مراكش",
        plannerText:
            "اختر ما يناسبك وسنساعدك على إنشاء يوم في مراكش يناسب وقتك وميزانيتك واهتماماتك.",

        questions: [
            "⏰ كم من الوقت لديك؟",
            "💰 ما هي ميزانيتك؟",
            "❤️ ماذا تحب؟",
            "👥 مع من تسافر؟",
            "🚶 كيف تريد التنقل؟",
            "📍 أين تقيم؟"
        ],

        options: [
            ["3 ساعات", "نصف يوم", "يوم كامل", "يوم + ليلة"],
            ["🆓 0 درهم", "💵 أقل من 100 درهم", "💰 100–300 درهم", "💎 أكثر من 300 درهم"],
            ["🕌 الثقافة", "🌿 الطبيعة", "🛍️ التسوق", "🍽️ الأكل", "📸 التصوير", "🎯 الأنشطة"],
            ["👤 وحدي", "👫 الأصدقاء", "👨‍👩‍👧 العائلة", "👩‍❤️‍👨 الزوج/الشريك"],
            ["🚶 المشي", "🚕 الطاكسي", "🚗 السيارة", "🚌 النقل العمومي"],
            ["المدينة القديمة", "كليز", "هيفرناج", "مكان آخر"]
        ],

        createDay: "✨ أنشئ يومي في مراكش",

        budgetLabel: "💰 خطط بذكاء",
        budgetTitle: "مراكش حسب ميزانيتك",
        budget: [
            ["0 – 100 درهم", "تجول، اكتشف الأماكن العمومية، استكشف المدينة القديمة واختر أكلات ومقاهي بأسعار مناسبة."],
            ["100 – 300 درهم", "اجمع بين زيارة ثقافية ووجبة أو مقهى أو تجربة أخرى مناسبة للميزانية."],
            ["أكثر من 300 درهم", "اكتشف المزيد من الأنشطة والمطاعم والتجارب المميزة."]
        ],

        tipsLabel: "💡 نصائح مفيدة",
        tipsTitle: "قبل زيارتك",
        tips: [
            ["تحقق من الثمن", "أثمان التذاكر يمكن أن تتغير، لذلك تحقق من المصدر الرسمي قبل الزيارة."],
            ["تحقق من الموقع", "حاول جمع الأماكن القريبة من بعضها لتوفير الوقت خلال يومك."],
            ["استمتع باللحظة", "مراكش مليئة بالأزقة الجميلة والهندسة المعمارية والمناظر الرائعة."]
        ],

        finalText: "مغامرتك في مراكش تبدأ من هنا",
        finalTitle: "مراكش في انتظارك. ❤️",
        finalButton: "صمّم يومك ←",

        footer: "اكتشف • تذوق • استرخِ • تسوق • عِش التجربة",

        resultTitle: "✨ يومك في مراكش",
        resultNote:
            "⚠️ يمكن أن تتغير الأثمان وساعات العمل. تحقق من المصدر الرسمي قبل الزيارة."
    }
};


// ======================================================
// CURRENT LANGUAGE
// ======================================================

let currentLanguage =
    localStorage.getItem("marrakechLanguage") || "en";


// ======================================================
// PLANNER STATE
// ======================================================

const plannerState = {
    time: "",
    budget: "",
    interests: [],
    company: "",
    transport: "",
    area: ""
};


// ======================================================
// APPLY TRANSLATION
// ======================================================

function applyLanguage(language) {

    const t = translations[language];

    if (!t) return;

    currentLanguage = language;

    localStorage.setItem("marrakechLanguage", language);

    document.documentElement.lang = language;

    if (language === "ar") {
        document.documentElement.dir = "rtl";
        document.body.classList.add("arabic-mode");
    } else {
        document.documentElement.dir = "ltr";
        document.body.classList.remove("arabic-mode");
    }


    // NAV
    document.querySelectorAll(".nav-links a").forEach((item, index) => {
        if (t.nav[index]) {
            item.textContent = t.nav[index];
        }
    });


    // HERO
    const heroSmall = document.querySelector(".hero-small");
    if (heroSmall) heroSmall.textContent = t.heroSmall;

    const heroTitle = document.querySelector(".hero-content h1");

    if (heroTitle) {
        heroTitle.innerHTML =
            `${t.heroTitle}<br><span>${t.heroSpan}</span>`;
    }

    const heroText = document.querySelector(".hero-description");
    if (heroText) heroText.textContent = t.heroText;

    const heroButton = document.querySelector(".hero-button");
    if (heroButton) heroButton.textContent = t.heroButton;


    // INTRO
    const introLabel =
        document.querySelector(".introduction .section-label");

    const introTitle =
        document.querySelector(".introduction h2");

    const introTexts =
        document.querySelectorAll(".introduction .intro-text");

    if (introLabel) introLabel.textContent = t.introLabel;
    if (introTitle) introTitle.textContent = t.introTitle;

    introTexts.forEach((element, index) => {
        if (t.introTexts[index]) {
            element.textContent = t.introTexts[index];
        }
    });


    // CATEGORIES
    const catLabel =
        document.querySelector(".categories-section .section-label");

    const catTitle =
        document.querySelector(".categories-section h2");

    if (catLabel) catLabel.textContent = t.categoriesLabel;
    if (catTitle) catTitle.textContent = t.categoriesTitle;

    document.querySelectorAll(".category-card").forEach((card, index) => {

        const strong = card.querySelector("strong");
        const small = card.querySelector("small");

        if (t.categories[index]) {

            if (strong) {
                strong.textContent = t.categories[index][0];
            }

            if (small) {
                small.textContent = t.categories[index][1];
            }
        }
    });


    // PLACES
    const placesLabel =
        document.querySelector(".places-section .section-label");

    const placesTitle =
        document.querySelector(".places-section h2");

    const placesDescription =
        document.querySelector(".places-section .section-description");

    if (placesLabel) placesLabel.textContent = t.placesLabel;
    if (placesTitle) placesTitle.textContent = t.placesTitle;
    if (placesDescription) {
        placesDescription.textContent = t.placesDescription;
    }


    const placeCards =
        document.querySelectorAll(".place-card");

    placeCards.forEach((card, index) => {

        const data = t.places[index];

        if (!data) return;

        const tag = card.querySelector(".place-tag");
        const title = card.querySelector("h3");
        const description = card.querySelector(".place-content > p");

        const priceBox = card.querySelector(".price-box");

        const bottom =
            card.querySelector(".place-bottom");

        if (tag) tag.textContent = data.tag;
        if (title) title.textContent = data.title;
        if (description) description.textContent = data.text;

        if (priceBox) {

            priceBox.innerHTML = "";

            if (data.price1) {
                const p1 = document.createElement("strong");
                p1.textContent = data.price1;
                priceBox.appendChild(p1);
            }

            if (data.price2) {
                const p2 = document.createElement("strong");
                p2.textContent = data.price2;
                priceBox.appendChild(p2);
            }
        }

        if (bottom) {

            const first = bottom.querySelector("span");

            const discover =
                bottom.querySelector(".details-button");

            if (first) {
                first.textContent =
                    data.details || data.detail || "";
            }

            if (discover) {
                discover.textContent = t.discover;
            }
        }
    });


    // FREE SECTION
    const freeLabel =
        document.querySelector(".free-section .section-label");

    const freeTitle =
        document.querySelector(".free-section h2");

    if (freeLabel) freeLabel.textContent = t.freeLabel;
    if (freeTitle) freeTitle.textContent = t.freeTitle;

    document.querySelectorAll(".free-card").forEach((card, index) => {

        if (!t.freeCards[index]) return;

        const title = card.querySelector("h3");
        const text = card.querySelector("p");

        if (title) title.textContent = t.freeCards[index][0];
        if (text) text.textContent = t.freeCards[index][1];

    });


    // PLANNER
    const plannerLabel =
        document.querySelector(".planner-header .section-label");

    const plannerTitle =
        document.querySelector(".planner-header h2");

    const plannerText =
        document.querySelector(".planner-header > p:last-child");

    if (plannerLabel) plannerLabel.textContent = t.plannerLabel;
    if (plannerTitle) plannerTitle.textContent = t.plannerTitle;
    if (plannerText) plannerText.textContent = t.plannerText;


    document.querySelectorAll(".planner-question").forEach((question, index) => {

        const title = question.querySelector("h3");

        if (title && t.questions[index]) {
            title.textContent = t.questions[index];
        }


        question.querySelectorAll(".options button").forEach((button, buttonIndex) => {

            if (
                t.options[index] &&
                t.options[index][buttonIndex]
            ) {
                button.textContent =
                    t.options[index][buttonIndex];
            }

        });

    });


    const createButton =
        document.querySelector(".create-day");

    if (createButton) {
        createButton.textContent = t.createDay;
    }


    // BUDGET
    const budgetLabel =
        document.querySelector(".budget-section .section-label");

    const budgetTitle =
        document.querySelector(".budget-section h2");

    if (budgetLabel) budgetLabel.textContent = t.budgetLabel;
    if (budgetTitle) budgetTitle.textContent = t.budgetTitle;


    document.querySelectorAll(".budget-card").forEach((card, index) => {

        if (!t.budget[index]) return;

        const title = card.querySelector("h3");
        const text = card.querySelector("p");

        if (title) title.textContent = t.budget[index][0];
        if (text) text.textContent = t.budget[index][1];

    });


    // TIPS
    const tipsLabel =
        document.querySelector(".tips-section .section-label");

    const tipsTitle =
        document.querySelector(".tips-section h2");

    if (tipsLabel) tipsLabel.textContent = t.tipsLabel;
    if (tipsTitle) tipsTitle.textContent = t.tipsTitle;


    document.querySelectorAll(".tips-grid > div").forEach((card, index) => {

        if (!t.tips[index]) return;

        const title = card.querySelector("h3");
        const text = card.querySelector("p");

        if (title) title.textContent = t.tips[index][0];
        if (text) text.textContent = t.tips[index][1];

    });


    // FINAL SECTION
    const finalText =
        document.querySelector(".final-section p");

    const finalTitle =
        document.querySelector(".final-section h2");

    const finalButton =
        document.querySelector(".final-section a");

    if (finalText) finalText.textContent = t.finalText;
    if (finalTitle) finalTitle.textContent = t.finalTitle;
    if (finalButton) finalButton.textContent = t.finalButton;


    // FOOTER
    const footerText =
        document.querySelector("footer > p");

    if (footerText) footerText.textContent = t.footer;
}


// ======================================================
// LANGUAGE BUTTONS
// ======================================================

document.querySelectorAll(".languages button").forEach(button => {

    button.addEventListener("click", () => {

        const lang =
            button.textContent.trim().toLowerCase();

        if (lang === "fr") {
            applyLanguage("fr");
        }

        if (lang === "ar") {
            applyLanguage("ar");
        }

        if (lang === "en") {
            applyLanguage("en");
        }
    });
});


// ======================================================
// PLANNER OPTIONS
// ======================================================

document.querySelectorAll(".planner-question").forEach((question, questionIndex) => {

    question.querySelectorAll(".options button").forEach((button, buttonIndex) => {

        button.addEventListener("click", () => {

            // Interests can have several choices
            if (questionIndex === 2) {

                const value = buttonIndex;

                if (plannerState.interests.includes(value)) {

                    plannerState.interests =
                        plannerState.interests.filter(item => item !== value);

                    button.classList.remove("selected");

                } else {

                    plannerState.interests.push(value);

                    button.classList.add("selected");
                }

                return;
            }


            // Other questions = one choice
            question.querySelectorAll(".options button").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");


            if (questionIndex === 0) {
                plannerState.time = buttonIndex;
            }

            if (questionIndex === 1) {
                plannerState.budget = buttonIndex;
            }

            if (questionIndex === 3) {
                plannerState.company = buttonIndex;
            }

            if (questionIndex === 4) {
                plannerState.transport = buttonIndex;
            }

            if (questionIndex === 5) {
                plannerState.area = buttonIndex;
            }

        });

    });

});


// ======================================================
// BUILD MY MARRAKECH DAY
// ======================================================

const createDay =
    document.querySelector(".create-day");


if (createDay) {

    createDay.addEventListener("click", () => {

        const t = translations[currentLanguage];

        let morning = "";
        let afternoon = "";
        let evening = "";

        // Budget
        const budget = plannerState.budget;


        if (budget === 0) {

            morning =
                currentLanguage === "ar"
                    ? "☀️ الصباح: ابدأ بجولة في المدينة القديمة وساحة جامع الفنا."
                    : currentLanguage === "fr"
                        ? "☀️ Matin : commencez par la Médina et la place Jemaa el-Fna."
                        : "☀️ Morning: Start with the Medina and Jemaa el-Fna.";

            afternoon =
                currentLanguage === "ar"
                    ? "🌿 بعد الظهر: استمتع بالفضاءات الخارجية والأماكن العمومية."
                    : currentLanguage === "fr"
                        ? "🌿 Après-midi : profitez des espaces extérieurs et des lieux publics."
                        : "🌿 Afternoon: Enjoy outdoor spaces and public places.";

            evening =
                currentLanguage === "ar"
                    ? "🌇 المساء: استمتع بالغروب وأجواء مراكش."
                    : currentLanguage === "fr"
                        ? "🌇 Soir : profitez du coucher du soleil et de l'ambiance de Marrakech."
                        : "🌇 Evening: Enjoy sunset and Marrakech's atmosphere.";

        } else if (budget === 1) {

            morning =
                currentLanguage === "ar"
                    ? "☀️ الصباح: اكتشف المدينة القديمة وساحة جامع الفنا."
                    : currentLanguage === "fr"
                        ? "☀️ Matin : découvrez la Médina et Jemaa el-Fna."
                        : "☀️ Morning: Explore the Medina and Jemaa el-Fna.";

            afternoon =
                currentLanguage === "ar"
                    ? "🌿 بعد الظهر: اختر مقهى مناسباً للميزانية أو فضاءً خارجياً."
                    : currentLanguage === "fr"
                        ? "🌿 Après-midi : choisissez un café abordable ou un espace extérieur."
                        : "🌿 Afternoon: Choose an affordable café or outdoor spot.";

            evening =
                currentLanguage === "ar"
                    ? "🌇 المساء: استمتع بالمدينة مع ميزانية صغيرة."
                    : currentLanguage === "fr"
                        ? "🌇 Soir : profitez de la ville avec un petit budget."
                        : "🌇 Evening: Enjoy the city with a small budget.";

        } else if (budget === 2) {

            morning =
                currentLanguage === "ar"
                    ? "☀️ الصباح: قم بزيارة مكان تاريخي في المدينة القديمة."
                    : currentLanguage === "fr"
                        ? "☀️ Matin : visitez un lieu historique dans la Médina."
                        : "☀️ Morning: Visit a historic place in the Medina.";

            afternoon =
                currentLanguage === "ar"
                    ? "🍽️ بعد الظهر: تناول الغداء وقم بزيارة مكان آخر."
                    : currentLanguage === "fr"
                        ? "🍽️ Après-midi : déjeunez puis visitez une autre attraction."
                        : "🍽️ Afternoon: Have lunch and visit another attraction.";

            evening =
                currentLanguage === "ar"
                    ? "🌇 المساء: استمتع بمقهى أو rooftop أو جولة هادئة."
                    : currentLanguage === "fr"
                        ? "🌇 Soir : profitez d'un café, d'un rooftop ou d'une promenade."
                        : "🌇 Evening: Enjoy a café, rooftop or relaxing walk.";

        } else {

            morning =
                currentLanguage === "ar"
                    ? "☀️ الصباح: ابدأ بتجربة مميزة في مراكش."
                    : currentLanguage === "fr"
                        ? "☀️ Matin : commencez par une expérience premium à Marrakech."
                        : "☀️ Morning: Start with a premium Marrakech experience.";

            afternoon =
                currentLanguage === "ar"
                    ? "🍽️ بعد الظهر: استمتع بغداء مميز ونشاط آخر."
                    : currentLanguage === "fr"
                        ? "🍽️ Après-midi : profitez d'un déjeuner de qualité et d'une autre activité."
                        : "🍽️ Afternoon: Enjoy a quality lunch and another activity.";

            evening =
                currentLanguage === "ar"
                    ? "✨ المساء: اختم اليوم بمطعم أو تجربة مميزة."
                    : currentLanguage === "fr"
                        ? "✨ Soir : terminez par un restaurant ou une expérience premium."
                        : "✨ Evening: Finish with a premium restaurant or experience.";
        }


        // Interests
        if (plannerState.interests.includes(0)) {
            morning +=
                currentLanguage === "ar"
                    ? " 🕌 ركز على الثقافة والقصور والمعالم."
                    : currentLanguage === "fr"
                        ? " 🕌 Ajoutez de la culture, des palais et des monuments."
                        : " 🕌 Add culture, palaces and historic places.";
        }

        if (plannerState.interests.includes(1)) {
            afternoon +=
                currentLanguage === "ar"
                    ? " 🌿 أضف حديقة أو فضاءً خارجياً."
                    : currentLanguage === "fr"
                        ? " 🌿 Ajoutez un jardin ou un espace extérieur."
                        : " 🌿 Add a garden or outdoor spot.";
        }

        if (plannerState.interests.includes(2)) {
            afternoon +=
                currentLanguage === "ar"
                    ? " 🛍️ يمكنك المرور عبر منارة مول."
                    : currentLanguage === "fr"
                        ? " 🛍️ Vous pouvez faire un passage par Ménara Mall."
                        : " 🛍️ You can stop at Ménara Mall.";
        }

        if (plannerState.interests.includes(3)) {
            evening +=
                currentLanguage === "ar"
                    ? " 🍽️ جرب الأكل المغربي أو مقهى محلياً."
                    : currentLanguage === "fr"
                        ? " 🍽️ Essayez la cuisine marocaine ou un café local."
                        : " 🍽️ Try Moroccan food or a local café.";
        }

        if (plannerState.interests.includes(4)) {
            morning +=
                currentLanguage === "ar"
                    ? " 📸 جهز الكاميرا للتصوير."
                    : currentLanguage === "fr"
                        ? " 📸 Gardez votre appareil photo prêt."
                        : " 📸 Keep your camera ready for photos.";
        }

        if (plannerState.interests.includes(5)) {
            evening +=
                currentLanguage === "ar"
                    ? " 🎯 أضف نشاطاً مناسباً لميزانيتك."
                    : currentLanguage === "fr"
                        ? " 🎯 Ajoutez une activité adaptée à votre budget."
                        : " 🎯 Add an activity that fits your budget.";
        }


        // Result
        let result =
            document.querySelector(".day-result");

        if (result) {
            result.remove();
        }

        result = document.createElement("div");
        result.className = "day-result";


        const timeText =
            plannerState.time !== ""
                ? t.options[0][plannerState.time]
                : currentLanguage === "ar"
                    ? "يوم كامل"
                    : currentLanguage === "fr"
                        ? "Journée complète"
                        : "Full day";


        const budgetText =
            plannerState.budget !== ""
                ? t.options[1][plannerState.budget]
                : currentLanguage === "ar"
                    ? "ميزانية مرنة"
                    : currentLanguage === "fr"
                        ? "Budget flexible"
                        : "Flexible budget";


        const companyText =
            plannerState.company !== ""
                ? t.options[3][plannerState.company]
                : "—";


        const transportText =
            plannerState.transport !== ""
                ? t.options[4][plannerState.transport]
                : "—";


        const areaText =
            plannerState.area !== ""
                ? t.options[5][plannerState.area]
                : "Marrakech";


        const interestsText =
            plannerState.interests.length > 0
                ? plannerState.interests
                    .map(index => t.options[2][index])
                    .join(", ")
                : currentLanguage === "ar"
                    ? "الثقافة والاكتشاف"
                    : currentLanguage === "fr"
                        ? "Culture et découverte"
                        : "Culture & discovery";


        result.innerHTML = `
            <h2>${t.resultTitle}</h2>

            <p>⏰ <strong>${timeText}</strong></p>

            <p>💰 <strong>${budgetText}</strong></p>

            <p>❤️ <strong>${interestsText}</strong></p>

            <p>👥 <strong>${companyText}</strong></p>

            <p>🚶 <strong>${transportText}</strong></p>

            <p>📍 <strong>${areaText}</strong></p>

            <div class="day-plan">

                <div>${morning}</div>

                <div>${afternoon}</div>

                <div>${evening}</div>

            </div>

            <p class="important-note">
                ${t.resultNote}
            </p>
        `;


        const plannerBox =
            document.querySelector(".planner-box");

        if (plannerBox) {

            plannerBox.appendChild(result);

            result.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });
}


// ======================================================
// LANGUAGE ON LOAD
// ======================================================

applyLanguage(currentLanguage);
