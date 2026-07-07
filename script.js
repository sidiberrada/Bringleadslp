(function () {
  "use strict";

  var I18N = {
    fr: {
      "meta.title": "BringLeads — Le CRM immobilier pensé pour le Maroc",
      "meta.description": "BringLeads est le CRM Kanban pour agents immobiliers et promoteurs au Maroc. Centralisez vos leads, automatisez vos relances, vendez plus.",

      "banner.text": "🎉 BringLeads est 100% gratuit — téléchargez-le et commencez dès aujourd'hui.",

      "nav.features": "Fonctionnalités",
      "nav.how": "Comment ça marche",
      "nav.who": "Pour qui&nbsp;?",
      "nav.faq": "FAQ",
      "nav.cta": "Télécharger",

      "hero.badge": "🇲🇦 Conçu pour l'immobilier marocain",
      "hero.title": "Ne laissez plus <span class=\"hl\">filer un seul prospect</span> immobilier.",
      "hero.subtitle": "BringLeads est le CRM Kanban pensé pour les agences immobilières et les promoteurs au Maroc. Centralisez vos leads, automatisez vos relances et suivez votre chiffre d'affaires en dirhams — en toute simplicité.",
      "hero.cta.primary": "Télécharger gratuitement",
      "hero.cta.secondary": "Découvrir les fonctionnalités",
      "hero.trust1": "100% en français",
      "hero.trust2": "Données stockées localement",
      "hero.trust3": "Devise DH native",
      "hero.trust4": "Aucune carte bancaire requise",
      "hero.mockCaption": "Aperçu illustratif de l'application (interface en français)",

      "problem.title": "Le vrai coût d'un pipeline désorganisé",
      "problem.subtitle": "Excel, WhatsApp, post-it, mémoire... La plupart des professionnels de l'immobilier perdent des leads chaque semaine sans même s'en rendre compte.",
      "problem.card1.title": "Prospects oubliés",
      "problem.card1.text": "Un lead chaud contacté trop tard devient un lead perdu. Sans rappel automatique, vous laissez la porte ouverte à la concurrence.",
      "problem.card2.title": "Zéro visibilité",
      "problem.card2.text": "Combien de leads sont en cours&nbsp;? Quelle est la valeur réelle de votre pipeline&nbsp;? Sans tableau de bord, vous pilotez à l'aveugle.",
      "problem.card3.title": "Suivi éclaté",
      "problem.card3.text": "Numéros dans le téléphone, notes sur papier, messages WhatsApp... vos informations clients sont partout, sauf là où vous en avez besoin.",
      "problem.card4.title": "Décisions au feeling",
      "problem.card4.text": "Sans données sur vos taux de conversion et vos sources de leads, impossible de savoir où investir votre budget marketing.",

      "features.title": "Tout ce qu'il faut pour vendre plus, plus vite",
      "features.subtitle": "Un seul outil, pensé pour le quotidien des professionnels de l'immobilier au Maroc.",
      "feature1.title": "Pipeline visuel en 6 étapes",
      "feature1.text": "Glissez-déposez vos leads de « Nouveau lead » à « Achat effectué ». Visualisez en un coup d'œil où en est chaque prospect.",
      "feature2.title": "Fiche client complète",
      "feature2.text": "Coordonnées, budget, type de bien, historique des échanges et jusqu'à 25 commentaires par lead&nbsp;: tout au même endroit.",
      "feature3.title": "Relances et RDV automatiques",
      "feature3.text": "Programmez vos appels et rendez-vous. Une alerte rouge s'affiche dès qu'un suivi est en retard — impossible d'oublier un client chaud.",
      "feature4.title": "Analytics qui pilotent vos décisions",
      "feature4.text": "Taux de conversion, panier moyen, cycle de vente, meilleures sources&nbsp;: des chiffres clairs pour investir intelligemment.",
      "feature5.title": "Export CSV en un clic",
      "feature5.text": "Vos données vous appartiennent. Exportez votre liste de leads à tout moment pour vos rapports.",
      "feature6.title": "100% local et confidentiel",
      "feature6.text": "Aucune donnée envoyée dans le cloud. Toutes les informations restent stockées sur votre ordinateur, sous votre contrôle total.",

      "how.title": "Opérationnel en quelques minutes",
      "how.subtitle": "Pas de formation compliquée, pas de configuration technique.",
      "how1.title": "Ajoutez vos leads",
      "how1.text": "Nom, téléphone, budget, type de bien recherché, source du contact.",
      "how2.title": "Suivez le pipeline",
      "how2.text": "Glissez-déposez vos leads entre les 6 étapes du funnel de vente.",
      "how3.title": "Ne ratez plus un suivi",
      "how3.text": "Rappels et rendez-vous avec alertes automatiques en cas de retard.",
      "how4.title": "Analysez et closez",
      "how4.text": "Repérez vos meilleures sources de leads et optimisez vos ventes.",

      "who.title": "Conçu pour deux réalités du terrain",
      "who1.badge": "Agents indépendants",
      "who1.title": "Agents immobiliers",
      "who1.text": "Vous jonglez avec des dizaines de prospects, mandats et visites&nbsp;? BringLeads centralise tout pour que vous puissiez vous concentrer sur ce qui compte vraiment&nbsp;: closer des ventes.",
      "who2.badge": "Agences &amp; promoteurs",
      "who2.title": "Promoteurs immobiliers",
      "who2.text": "Suivez la performance commerciale de vos projets, identifiez vos canaux d'acquisition les plus rentables et donnez à votre équipe un outil simple qu'elle utilisera vraiment.",

      "comparison.title": "Excel et WhatsApp ont fait leur temps",
      "comparison.col1": "Excel / WhatsApp",
      "comparison.row1": "Vue d'ensemble du pipeline",
      "comparison.row1.a": "Manuelle et dispersée",
      "comparison.row2": "Rappels automatiques",
      "comparison.row2.a": "Aucun",
      "comparison.row3": "Historique complet par client",
      "comparison.row3.a": "Partiel, désorganisé",
      "comparison.row4": "Analytics de conversion",
      "comparison.row4.a": "Aucune",
      "comparison.row5": "Fonctionne hors-ligne",
      "comparison.row5.a": "Oui, mais dispersé",
      "comparison.row6": "Facile à adopter par l'équipe",
      "comparison.row6.a": "Variable",

      "faq.title": "Questions fréquentes",
      "faq1.q": "Mes données sont-elles en sécurité&nbsp;?",
      "faq1.a": "Oui. BringLeads fonctionne en local&nbsp;: aucune donnée client n'est envoyée sur un serveur externe. Vous gardez le contrôle total de votre base de prospects.",
      "faq2.q": "Ai-je besoin d'une connexion internet&nbsp;?",
      "faq2.a": "Non. Une fois installée, l'application fonctionne entièrement hors-ligne.",
      "faq3.q": "L'application est-elle adaptée au marché marocain&nbsp;?",
      "faq3.a": "Oui&nbsp;: interface en français, devise en dirham (DH) intégrée nativement, et un funnel de vente pensé pour le métier immobilier local.",
      "faq4.q": "Puis-je exporter mes données&nbsp;?",
      "faq4.a": "Oui, à tout moment, en un clic, au format CSV compatible Excel.",
      "faq5.q": "Combien de leads puis-je gérer&nbsp;?",
      "faq5.a": "Autant que vous le souhaitez, sans limite artificielle sur le nombre de leads ou de tâches.",
      "faq6.q": "Comment démarrer&nbsp;?",
      "faq6.a": "Téléchargez l'application et commencez à ajouter vos leads en quelques minutes, sans configuration technique.",

      "finalcta.title": "Prêt à arrêter de perdre des prospects&nbsp;?",
      "finalcta.subtitle": "Rejoignez les professionnels de l'immobilier qui pilotent enfin leur pipeline avec clarté.",
      "finalcta.button": "Télécharger BringLeads gratuitement",
      "finalcta.note": "Disponible pour Windows",

      "footer.tagline": "Le CRM Kanban pensé pour l'immobilier marocain.",
      "footer.product": "Produit",
      "footer.contact": "Contact",
      "footer.rights": "© 2026 BringLeads. Tous droits réservés."
    },

    ar: {
      "meta.title": "BringLeads — نظام إدارة العملاء العقاري المصمم للمغرب",
      "meta.description": "BringLeads هو نظام CRM بطريقة Kanban للوسطاء والمنعشين العقاريين بالمغرب. مركزوا عملاءكم، أتمتوا متابعاتكم، وبيعوا أكثر.",

      "banner.text": "🎉 تطبيق BringLeads مجاني 100% — حمّلوه وابدأوا اليوم.",

      "nav.features": "المميزات",
      "nav.how": "كيف يعمل",
      "nav.who": "لمن هذا التطبيق؟",
      "nav.faq": "الأسئلة الشائعة",
      "nav.cta": "تحميل",

      "hero.badge": "🇲🇦 صُمم خصيصًا لقطاع العقار المغربي",
      "hero.title": "لا تدعوا <span class=\"hl\">ولو فرصة واحدة</span> تفلت من بين أيديكم.",
      "hero.subtitle": "BringLeads هو نظام CRM بطريقة Kanban، مصمم خصيصًا للوكالات العقارية والمنعشين العقاريين بالمغرب. مركزوا عملاءكم المحتملين، أتمتوا متابعاتكم، وتتبعوا رقم معاملاتكم بالدرهم — بكل بساطة.",
      "hero.cta.primary": "حمّلوا التطبيق مجانًا",
      "hero.cta.secondary": "اكتشفوا المميزات",
      "hero.trust1": "واجهة بالفرنسية بالكامل",
      "hero.trust2": "بياناتكم محفوظة محليًا",
      "hero.trust3": "الدرهم كعملة مدمجة",
      "hero.trust4": "دون الحاجة لبطاقة بنكية",
      "hero.mockCaption": "لقطة توضيحية للتطبيق (الواجهة بالفرنسية)",

      "problem.title": "الثمن الحقيقي لتسيير عشوائي لعملائكم المحتملين",
      "problem.subtitle": "Excel، واتساب، أوراق صغيرة، أو مجرد الذاكرة... معظم المهنيين العقاريين يفقدون عملاء محتملين كل أسبوع دون أن ينتبهوا لذلك.",
      "problem.card1.title": "عملاء منسيون",
      "problem.card1.text": "العميل المهتم الذي تتأخرون في التواصل معه يتحول بسرعة إلى فرصة ضائعة. بدون تذكير تلقائي، تفتحون الباب أمام منافسيكم.",
      "problem.card2.title": "غياب الرؤية الواضحة",
      "problem.card2.text": "كم عدد العملاء الذين في طور المتابعة؟ ما القيمة الحقيقية لمشاريعكم الجارية؟ بدون لوحة تحكم، تسيّرون نشاطكم في العماء.",
      "problem.card3.title": "متابعة مبعثرة",
      "problem.card3.text": "أرقام في الهاتف، ملاحظات على الورق، رسائل واتساب... معلومات عملائكم موزعة في كل مكان إلا حيث تحتاجونها فعلاً.",
      "problem.card4.title": "قرارات بدون أرقام",
      "problem.card4.text": "بدون معطيات حول نسب التحويل ومصادر عملائكم، يصعب معرفة أين تستثمرون ميزانية التسويق بذكاء.",

      "features.title": "كل ما تحتاجونه لبيع أكثر وأسرع",
      "features.subtitle": "أداة واحدة، مصممة لليوميات المهنية للعقاريين بالمغرب.",
      "feature1.title": "مسار مبيعات مرئي في 6 مراحل",
      "feature1.text": "اسحبوا وأفلتوا عملاءكم من «عميل جديد» إلى «عملية بيع منجزة». اطّلعوا بنظرة واحدة على وضعية كل عميل.",
      "feature2.title": "بطاقة عميل شاملة",
      "feature2.text": "معلومات الاتصال، الميزانية، نوع العقار، سجل المراسلات وحتى 25 تعليقًا لكل عميل: كل شيء في مكان واحد.",
      "feature3.title": "متابعات ومواعيد تلقائية",
      "feature3.text": "برمجوا مكالماتكم ومواعيدكم. تنبيه أحمر يظهر فور تأخر أي متابعة — لن تنسوا عميلاً مهتمًا بعد الآن.",
      "feature4.title": "تحليلات توجّه قراراتكم",
      "feature4.text": "نسبة التحويل، متوسط قيمة الصفقة، مدة البيع، أفضل المصادر: أرقام واضحة لاستثمار ذكي.",
      "feature5.title": "تصدير البيانات بنقرة واحدة",
      "feature5.text": "بياناتكم ملك لكم. صدّروا لائحة عملائكم في أي وقت لتقاريركم أو محاسبتكم.",
      "feature6.title": "محلي وسري بنسبة 100%",
      "feature6.text": "لا يتم إرسال أي بيانات إلى الأنترنت. جميع المعلومات تبقى محفوظة على حاسوبكم، تحت سيطرتكم الكاملة.",

      "how.title": "جاهز للعمل خلال دقائق",
      "how.subtitle": "بدون تكوين معقد وبدون إعدادات تقنية.",
      "how1.title": "أضيفوا عملاءكم",
      "how1.text": "الاسم، الهاتف، الميزانية، نوع العقار المطلوب، ومصدر التواصل.",
      "how2.title": "تابعوا المسار",
      "how2.text": "اسحبوا عملاءكم بين المراحل الست لمسار المبيعات.",
      "how3.title": "لا تفوّتوا أي متابعة",
      "how3.text": "تذكيرات ومواعيد مع تنبيهات تلقائية عند التأخر.",
      "how4.title": "حلّلوا وأنهوا الصفقات",
      "how4.text": "حددوا أفضل مصادر عملائكم وطوّروا مبيعاتكم.",

      "who.title": "مصمم لواقعين ميدانيين",
      "who1.badge": "الوسطاء المستقلون",
      "who1.title": "الوسطاء العقاريون",
      "who1.text": "هل توازنون بين عشرات العملاء والمهام والزيارات؟ يجمع BringLeads كل شيء في مكان واحد لتركزوا على الأهم: إتمام صفقات البيع.",
      "who2.badge": "الوكالات والمنعشون العقاريون",
      "who2.title": "المنعشون العقاريون",
      "who2.text": "تتبّعوا الأداء التجاري لمشاريعكم، حددوا أكثر قنوات الاستقطاب ربحية، ووفروا لفريقكم أداة بسيطة سيستعملونها فعلاً.",

      "comparison.title": "زمن Excel وواتساب ولّى",
      "comparison.col1": "Excel / واتساب",
      "comparison.row1": "نظرة شاملة على المسار",
      "comparison.row1.a": "يدوية ومبعثرة",
      "comparison.row2": "تذكيرات تلقائية",
      "comparison.row2.a": "غير متوفرة",
      "comparison.row3": "سجل كامل لكل عميل",
      "comparison.row3.a": "جزئي وغير منظم",
      "comparison.row4": "تحليلات التحويل",
      "comparison.row4.a": "غير متوفرة",
      "comparison.row5": "يعمل بدون إنترنت",
      "comparison.row5.a": "نعم، لكن مبعثر",
      "comparison.row6": "سهل التبني من طرف الفريق",
      "comparison.row6.a": "متفاوت",

      "faq.title": "الأسئلة الشائعة",
      "faq1.q": "هل بياناتي آمنة؟",
      "faq1.a": "نعم. يعمل BringLeads محليًا: لا يتم إرسال أي بيانات عن عملائكم إلى أي خادم خارجي. تحتفظون بالتحكم الكامل في قاعدة بياناتكم.",
      "faq2.q": "هل أحتاج إلى اتصال بالإنترنت؟",
      "faq2.a": "لا. بمجرد تثبيت التطبيق، يعمل بشكل كامل دون اتصال بالإنترنت.",
      "faq3.q": "هل التطبيق ملائم للسوق المغربي؟",
      "faq3.a": "نعم: واجهة بالفرنسية، والدرهم المغربي كعملة مدمجة، ومسار بيع مصمم خصيصًا لمهنة العقار المحلية.",
      "faq4.q": "هل يمكنني تصدير بياناتي؟",
      "faq4.a": "نعم، في أي وقت وبنقرة واحدة، بصيغة CSV متوافقة مع Excel.",
      "faq5.q": "كم عدد العملاء الذي يمكنني تسييره؟",
      "faq5.a": "بقدر ما تريدون، بدون أي حد مصطنع لعدد العملاء أو المهام.",
      "faq6.q": "كيف أبدأ؟",
      "faq6.a": "حمّلوا التطبيق وابدأوا في إضافة عملائكم خلال دقائق، بدون أي إعداد تقني.",

      "finalcta.title": "مستعدون للتوقف عن خسارة عملائكم المحتملين؟",
      "finalcta.subtitle": "انضموا إلى المهنيين العقاريين الذين أصبحوا يسيّرون نشاطهم التجاري بكل وضوح.",
      "finalcta.button": "حمّلوا BringLeads مجانًا",
      "finalcta.note": "متوفر لنظام Windows",

      "footer.tagline": "نظام إدارة العملاء بطريقة Kanban، مصمم للعقار المغربي.",
      "footer.product": "المنتج",
      "footer.contact": "تواصل معنا",
      "footer.rights": "© 2026 BringLeads. جميع الحقوق محفوظة."
    }
  };

  var STORAGE_KEY = "bringleads_landing_lang";
  var TOGGLE_LABEL = { fr: "العربية", ar: "Français" };

  function applyLang(lang) {
    if (!I18N[lang]) lang = "fr";
    var dict = I18N[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("lang-ar", lang === "ar");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    if (dict["meta.title"]) document.title = dict["meta.title"];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict["meta.description"]) metaDesc.setAttribute("content", dict["meta.description"]);

    var label = document.getElementById("lang-toggle-label");
    if (label) label.textContent = TOGGLE_LABEL[lang];

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) toggleBtn.setAttribute("aria-label", lang === "ar" ? "Switch to French" : "التبديل إلى العربية");

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
  }

  function currentLang() {
    return document.documentElement.lang === "ar" ? "ar" : "fr";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initial = "fr";
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "fr") initial = saved;
    } catch (e) { /* storage unavailable */ }
    applyLang(initial);

    var toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        applyLang(currentLang() === "ar" ? "fr" : "ar");
      });
    }

    var burger = document.getElementById("burger");
    var mobileNav = document.getElementById("mobile-nav");
    if (burger && mobileNav) {
      burger.addEventListener("click", function () {
        var open = mobileNav.classList.toggle("open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
      });
      mobileNav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          mobileNav.classList.remove("open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }

    var header = document.getElementById("site-header");
    if (header) {
      var onScroll = function () {
        header.style.boxShadow = window.scrollY > 8 ? "0 4px 16px rgba(16,24,40,0.06)" : "none";
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in-view"); });
    }
  });
})();
