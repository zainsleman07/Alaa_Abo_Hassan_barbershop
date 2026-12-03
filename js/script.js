// Sharp Edge Barbershop - script.js (with English / Arabic switch)
document.addEventListener("DOMContentLoaded", function () {

  // ====== Arabic translations (English text -> Arabic text) ======
  var dict = {
    // Navigation + brand + footer
    "Home":"الرئيسية","About":"من نحن","Services":"الخدمات","Contact":"اتصل بنا",
    "Sharp Edge":"شارب إيدج","Sharp Edge Barbershop":"صالون شارب إيدج للحلاقة",
    "Classic cuts and clean shaves since 2012.":"قصّات كلاسيكية وحلاقة نظيفة منذ 2012.",
    "Opening hours":"ساعات الدوام","Mon-Fri: 9:00 - 20:00":"الاثنين - الجمعة: 9:00 - 20:00",
    "Sat: 10:00 - 18:00":"السبت: 10:00 - 18:00","Sun: Closed":"الأحد: مغلق",
    "Find us":"موقعنا","25 Main Street, Your City":"25 الشارع الرئيسي، مدينتك",
    "Phone: +000 123 456 789":"الهاتف: +000 123 456 789",
    "© 2026 Sharp Edge Barbershop. CMP106 Final Project.":"© 2026 صالون شارب إيدج. مشروع CMP106 النهائي.",
    // Home
    "Look sharp. Leave sharper.":"تألّق بإطلالتك، واخرج أكثر أناقة.",
    "Fades, beard trims and hot towel shaves from barbers who take their time.":"قصّات فيد وتحديد لحية وحلاقة بالمنشفة الساخنة على يد حلاقين يأخذون وقتهم.",
    "Book a chair":"احجز كرسيك","See prices":"شاهد الأسعار","Our work":"أعمالنا",
    "Fade Cut":"قصّة فيد","Beard Trim":"تحديد اللحية","Hot Towel Shave":"حلاقة بالمنشفة الساخنة",
    "Why men choose us":"لماذا يختارنا الرجال","Experienced barbers":"حلاقون ذوو خبرة",
    "Every barber has 5+ years behind the chair.":"لدى كل حلاق خبرة تزيد على 5 سنوات.",
    "No rush":"بدون استعجال","Appointments are booked so nobody is hurried.":"المواعيد منظمة بحيث لا يتعجّل أحد.",
    "Clean tools":"أدوات نظيفة","All tools are sterilised between clients.":"تُعقَّم جميع الأدوات بين كل زبون وآخر.",
    "Try something different today":"جرّب شيئاً مختلفاً اليوم","Change page theme":"غيّر ثيم الصفحة",
    // About
    "About Sharp Edge":"عن شارب إيدج",
    "Sharp Edge opened in 2012 with two chairs and one rule: treat every haircut like it is the only one of the day. Today we have five barbers, but the rule has not changed.":"افتتح شارب إيدج عام 2012 بكرسيين وقاعدة واحدة: عامِل كل قصّة وكأنها الوحيدة في اليوم. اليوم لدينا خمسة حلاقين، لكن القاعدة لم تتغير.",
    "We mix traditional techniques, like straight razor shaves and hot towels, with modern styles that fit your face and your routine.":"نمزج بين الأساليب التقليدية، مثل الحلاقة بالموس والمناشف الساخنة، والستايلات الحديثة التي تناسب وجهك وروتينك.",
    "Meet the team":"تعرّف على الفريق","Omar":"عمر","Khaled":"خالد","Yousef":"يوسف",
    "- Owner and master barber. Specialty: classic cuts.":"- المالك وكبير الحلاقين. تخصصه: القصّات الكلاسيكية.",
    "- Fades and modern styles.":"- قصّات الفيد والستايلات الحديثة.",
    "- Beard design and straight razor shaves.":"- تصميم اللحية والحلاقة بالموس.",
    "Our values":"قيمنا","Listen before cutting.":"نستمع قبل أن نقص.",
    "Keep every tool clean.":"نحافظ على نظافة كل أداة.","Start on time, finish with care.":"نبدأ بالموعد وننهي بإتقان.",
    // Services
    "Services and prices":"الخدمات والأسعار","Price list":"قائمة الأسعار","Service":"الخدمة","Time":"المدة","Price":"السعر",
    "Classic haircut":"قصّة كلاسيكية","30 min":"30 دقيقة","Fade cut":"قصّة فيد","40 min":"40 دقيقة",
    "Beard trim":"تحديد اللحية","20 min":"20 دقيقة","Hot towel shave":"حلاقة بالمنشفة الساخنة",
    "Haircut + beard combo":"قصّة + لحية","60 min":"60 دقيقة","Kids haircut (under 12)":"قصّة أطفال (تحت 12 سنة)","25 min":"25 دقيقة",
    "What is included in every visit":"ما يشمله كل موعد","Consultation about your style":"استشارة حول ستايلك",
    "Hot towel finish":"لمسة نهائية بالمنشفة الساخنة","Styling product of your choice":"منتج تصفيف من اختيارك",
    "Neck and ear clean-up":"تنظيف الرقبة والأذنين","Quick questions":"أسئلة سريعة","Show / hide FAQ":"إظهار / إخفاء الأسئلة",
    "Do I need an appointment?":"هل أحتاج إلى موعد؟",
    "Walk-ins are welcome, but booking guarantees your time slot.":"نرحّب بالزبائن بدون موعد، لكن الحجز يضمن وقتك.",
    "How often should I get a haircut?":"كل كم يوم أحتاج قصّة؟",
    "Most fades look best every 2 to 3 weeks.":"أغلب قصّات الفيد تبدو أفضل كل أسبوعين إلى 3 أسابيع.",
    "Can I pay by card?":"هل أستطيع الدفع بالبطاقة؟","Yes, we accept cash and cards.":"نعم، نقبل الدفع نقداً وبالبطاقات.",
    // Contact
    "Book your appointment":"احجز موعدك","Full name":"الاسم الكامل","Email":"البريد الإلكتروني",
    "Choose a service":"اختر خدمة","Message":"الرسالة","Send request":"إرسال الطلب","Visit us":"زرنا",
    "Email: hello@sharpedge.example":"البريد: hello@sharpedge.example",
    // ---- Alaa Abo Hassan version ----
    "Alaa Abo Hassan Men's Barbershop":"صالون علاء أبو حسن للحلاقة الرجالية",
    "Barbershop":"صالون الحلاقة",
    "Classic cuts and clean shaves since 2005.":"قصّات كلاسيكية وحلاقة نظيفة منذ 2005.",
    "Tues-Sun: 9:00- 00:00":"الثلاثاء - الأحد: 9:00 - 00:00",
    "Tues-Sun: 9:00 - 00:00":"الثلاثاء - الأحد: 9:00 - 00:00",
    "Mon: Closed":"الاثنين: مغلق",
    "AL mashro3 6, Tartus":"المشروع 6، طرطوس",
    "Phone: +963 932 064 150":"الهاتف: +963 932 064 150",
    "About Our Shop":"عن صالوننا",
    "Alaa Abo Hassan's shop opened in 2005 with one chair and one rule: treat every haircut like it is the only one of the day. Today we have alot of barbers, but the rule has not changed.":"افتتح صالون علاء أبو حسن عام 2005 بكرسي واحد وقاعدة واحدة: عامِل كل قصّة وكأنها الوحيدة في اليوم. اليوم لدينا الكثير من الحلاقين، لكن القاعدة لم تتغير."
  };
  var placeholders = {
    "Your name":"اسمك","Preferred day and time":"اليوم والوقت المفضلان"
  };
  var messages = {
    name:   {en:"Please enter your full name (3+ letters).", ar:"الرجاء إدخال اسمك الكامل (3 أحرف على الأقل)."},
    email:  {en:"Please enter a valid email address.", ar:"الرجاء إدخال بريد إلكتروني صحيح."},
    service:{en:"Please choose a service.", ar:"الرجاء اختيار خدمة."},
    message:{en:"Please write a short message.", ar:"الرجاء كتابة رسالة قصيرة."}
  };

  // ====== Language switch ======
  var lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  var originalTitle = document.title;

  var navList = document.getElementById("navList");
  var langBtn = document.createElement("button");
  langBtn.className = "lang-btn";
  langBtn.type = "button";
  if (navList) {
    var li = document.createElement("li");
    li.appendChild(langBtn);
    navList.appendChild(li);
  }

  function norm(t) {
    return t.replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").trim();
  }

  function translateTexts(toArabic) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node, missing = [];
    while ((node = walker.nextNode())) {
      var tag = node.parentNode.nodeName;
      if (tag === "SCRIPT" || tag === "STYLE" || node.parentNode.className === "lang-btn") continue;
      if (node.__en === undefined) {
        var key = norm(node.nodeValue);
        if (!key) continue;
        if (!dict[key]) {
          if (toArabic && /[A-Za-z]{2,}/.test(key)) missing.push(key);
          continue;
        }
        node.__en = node.nodeValue;
      }
      var en = node.__en;
      if (toArabic) {
        var lead = en.match(/^\s*/)[0], trail = en.match(/\s*$/)[0];
        node.nodeValue = lead + dict[norm(en)] + trail;
      } else {
        node.nodeValue = en;
      }
    }
    if (missing.length) console.warn("Not translated yet (add these to dict in script.js):", missing);
  }

  function applyLang(l) {
    var ar = (l === "ar");
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = ar ? "rtl" : "ltr";
    document.body.classList.toggle("ar", ar);

    if (ar && !document.getElementById("arFont")) {
      var f = document.createElement("link");
      f.id = "arFont"; f.rel = "stylesheet";
      f.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap";
      document.head.appendChild(f);
    }

    translateTexts(ar);

    document.querySelectorAll("[placeholder]").forEach(function (el) {
      if (el.__ph === undefined) {
        if (!placeholders[el.placeholder]) return;
        el.__ph = el.placeholder;
      }
      el.placeholder = ar ? placeholders[el.__ph] : el.__ph;
    });

    document.title = ar
      ? originalTitle.split(" | ").map(function (p) { return dict[p] || p; }).join(" | ")
      : originalTitle;

    langBtn.textContent = ar ? "EN" : "عربي";
    langBtn.setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
    document.querySelectorAll(".error").forEach(function (e) { e.textContent = ""; });
    document.querySelectorAll(".invalid").forEach(function (e) { e.classList.remove("invalid"); });
    try { localStorage.setItem("lang", l); } catch (e) {}
  }

  langBtn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });
  applyLang(lang);

  // ====== 1) Hamburger menu toggle ======
  var menuBtn = document.getElementById("menuBtn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = navList.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
  }

  // ====== 2) Image carousel (home page) ======
  var slides = document.querySelectorAll(".slide");
  if (slides.length) {
    var current = 0;
    var show = function (n) {
      slides[current].classList.remove("active");
      current = (n + slides.length) % slides.length;
      slides[current].classList.add("active");
    };
    document.getElementById("nextBtn").addEventListener("click", function () { show(current + 1); });
    document.getElementById("prevBtn").addEventListener("click", function () { show(current - 1); });
    setInterval(function () { show(current + 1); }, 5000);
  }

  // ====== 3) Theme changer (only if the button exists) ======
  var colorBtn = document.getElementById("colorBtn");
  if (colorBtn) {
    colorBtn.addEventListener("click", function () { document.body.classList.toggle("dark"); });
  }

  // ====== 4) Show / hide FAQ (services page) ======
  var faqBtn = document.getElementById("faqBtn");
  if (faqBtn) {
    faqBtn.addEventListener("click", function () {
      document.getElementById("faq").classList.toggle("hidden");
    });
  }

  // ====== 5) Contact form validation + popup message ======
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var check = function (id, valid) {
        document.getElementById(id).classList.toggle("invalid", !valid);
        document.getElementById(id + "Err").textContent = valid ? "" : messages[id][lang];
        if (!valid) ok = false;
      };
      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      check("name", name.length >= 3);
      check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
      check("service", document.getElementById("service").value !== "");
      check("message", document.getElementById("message").value.trim() !== "");
      if (ok) {
        alert(lang === "ar"
          ? "شكراً " + name + "! استلمنا طلبك وسنتواصل معك قريباً."
          : "Thank you, " + name + "! We received your request and will contact you soon.");
        form.reset();
      }
    });
  }
});
