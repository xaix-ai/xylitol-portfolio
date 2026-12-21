(function () {
    "use strict";

    const beach = document.querySelector(".hero");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


    /* 1. GREETING INTERACTION  */

    const greetings = [
        "Hello, I'm Xynex Kim.",
        "Kamusta, ako si Xynex Kim.",
        "Hola, soy Xynex Kim.",
        "Bonjour, je m'appelle Xynex Kim.",
        "Ciao, sono Xynex Kim.",
        "Olá, eu sou Xynex Kim.",
        "Hallo, ich bin Xynex Kim.",
        "こんにちは、Xynex Kimです。",
        "안녕하세요, 저는 Xynex Kim입니다.",
        "你好，我是 Xynex Kim。",
        "สวัสดี ฉันชื่อ Xynex Kim",
        "Привет, меня зовут Xynex Kim.",
        "مرحبا، أنا Xynex Kim.",
        "Namaste, main Xynex Kim hoon.",
        "Hej, jag heter Xynex Kim.",
        "Xin chào, tôi là Xynex Kim.",
        "Halo, saya Xynex Kim.",
        "Merhaba, ben Xynex Kim.",
        "Hallo, ik ben Xynex Kim.",
        "Cześć, jestem Xynex Kim.",
        "Γεια σας, είμαι ο Xynex Kim.",
        "Hei, jeg heter Xynex Kim.",
        "Hei, olen Xynex Kim.",
        "Sawubona, ngingu-Xynex Kim.",
        "Jambo, mimi ni Xynex Kim.",
        "שלום, אני Xynex Kim.",
        "سلام، من Xynex Kim هستم.",
        "Bună, eu sunt Xynex Kim.",
        "Ahoj, já jsem Xynex Kim.",
        "Salut, je suis Xynex Kim.",             
    "Moikka, olen Xynex Kim.",               
    "God dag, jeg er Xynex Kim.",            
    "Terve, olen Xynex Kim.",               
    "Shalom, ani Xynex Kim.",                
    "Kia ora, ko Xynex Kim ahau.",          
    "Bula, o au o Xynex Kim.",               
    "Talofa, o aʻu o Xynex Kim.",            
    "Mālō e lelei, ko Xynex Kim au.",       
    "Ia ora na, ʻo Xynex Kim vau.",         
    "नमस्ते, मैं Xynex Kim हूँ।",             
    "নমস্কার, আমি Xynex Kim।",              
    "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ Xynex Kim ਹਾਂ।",       
    "வணக்கம், நான் Xynex Kim.",              
    "నమస్కారం, నేను Xynex Kim.",             
    "ನಮಸ್ಕಾರ, ನಾನು Xynex Kim.",              
    "നമസ്കാരം, ഞാൻ Xynex Kim.",             
    "สวัสดีครับ/ค่ะ ฉันชื่อ Xynex Kim",       
    "សួស្តី ខ្ញុំឈ្មោះ Xynex Kim។",         
    "ສະບາຍດີ, ຂ້ອຍຊື່ Xynex Kim.",       
    "မင်္ဂလာပါ၊ ကျွန်တော်/ကျွန်မ Xynex Kim ပါ။", 
    "Assalamu alaikum, saya Xynex Kim.",    
    "Selamat sejahtera, saya Xynex Kim.",    
    "გამარჯობა, მე Xynex Kim ვარ.",          
    "გამარჯობა, Xynex Kim ვარ.",             
    "Здравейте, аз съм Xynex Kim.",          
    "Zdravo, ja sam Xynex Kim.",            
    "Здраво, јас сум Xynex Kim.",            
    "გამარჯობა, მე მქვია Xynex Kim.",        
    "Բարև, ես Xynex Kim եմ։",                
    "გამარჯობა!",                            
    "Dzień dobry, jestem Xynex Kim.",        
    "Dobro jutro, ja sam Xynex Kim.",        
    "Dobré ráno, jsem Xynex Kim.",           
    "Guten Tag, ich bin Xynex Kim.",        
    "God morgen, jeg heter Xynex Kim.",      
    "Hyvää päivää, olen Xynex Kim.",         
    "Bună ziua, sunt Xynex Kim.",           
    "Konnichiwa, watashi wa Xynex Kim desu.", 
    "Annyeonghaseyo, jeoneun Xynex Kim imnida.", 
    "Ni hao, wo shi Xynex Kim.",             
    "Sawasdee, chan chue Xynex Kim.",        
    "Ahlan, ana Xynex Kim.",                 
    "Habari, mimi ni Xynex Kim.",           
    "Molo, ndingu-Xynex Kim.",               
    "Dumela, ke Xynex Kim.",                 
    "Kumusta, ako si Xynex Kim.",            
    "Maayong adlaw, ako si Xynex Kim.",      
    "Madayaw, ako si Xynex Kim.",           
    "Yá'át'ééh, Xynex Kim yinishyé.",       
    "Hola, em dic Xynex Kim.",               
    "Kaixo, Xynex Kim naiz.",                
    "Cześć, mam na imię Xynex Kim.",         
    "Ahoj, volám sa Xynex Kim.",             
    "Sveiki, es esmu Xynex Kim.",            
    "Tere, mina olen Xynex Kim.",            
    "Labas, aš esu Xynex Kim.",              
    "Привіт, мене звати Xynex Kim.",         
    "Сәлем, мен Xynex Kim.",                 
    "Сайн байна уу, намайг Xynex Kim гэдэг.", 
    "Xin chào! Mình là Xynex Kim.",         
    "Yassas, eimai o Xynex Kim.",           
    "Olá! Meu nome é Xynex Kim.",            
    "E aí, eu sou Xynex Kim.",               
    "Qué tal, soy Xynex Kim.",               
    "Ciao! Mi chiamo Xynex Kim.",            
    "Hey, ik ben Xynex Kim.",                
    "Hej! Jag är Xynex Kim.",                
    "Hei! Jeg er Xynex Kim.",                
    "Moi, olen Xynex Kim.",                 
    "Halló, ég heiti Xynex Kim.",            
    "Dia dhuit, is mise Xynex Kim.",        
    "Bore da, Xynex Kim ydw i.",             
    "Bonjou, mwen se Xynex Kim.",            
    "Hola, yo soy Xynex Kim.",              
    "Salve, ego Xynex Kim sum.",             
    "Привет! Я Xynex Kim.",                
    "Merhaba! Benim adım Xynex Kim.",        
    "नमस्कार, मेरा नाम Xynex Kim है।",        
    "வணக்கம்! என் பெயர் Xynex Kim.",         
    "你好！我叫 Xynex Kim。",                  
    "안녕! 나는 Xynex Kim이야.",              
    "こんにちは！Xynex Kimと申します。",          
    "مرحبا! اسمي Xynex Kim.",               
    "שלום! קוראים לי Xynex Kim.",             
    "Բարև, իմ անունը Xynex Kim է։",         
    "გამარჯობა, ჩემი სახელია Xynex Kim.",    
    "Zdravo! Moje ime je Xynex Kim.",        
    "Здравей! Казвам се Xynex Kim.",         
    "Ahoj! Jmenuji se Xynex Kim.",           
    "Sveiki! Mani sauc Xynex Kim.",          
    "Tere! Minu nimi on Xynex Kim.",         
    "Labas! Mano vardas Xynex Kim.",         
    "Сәлеметсіз бе, менің атым Xynex Kim.", 
    "Сайн уу, би Xynex Kim.",              
    "Kia ora! Ko Xynex Kim tōku ingoa.",    
    "Talofa! O loʻu igoa o Xynex Kim.",     
    "Bula! Na yacaqu o Xynex Kim.",         
    "Habari za asubuhi, mimi ni Xynex Kim.", 
    "Sawubona! Igama lami ngu-Xynex Kim.",   
    "Molo! Igama lam ngu-Xynex Kim.",        
    "Dumela! Leina la me ke Xynex Kim.",     
    "Bonjou! Non mwen se Xynex Kim.",        
    "Maayong buntag! Ako si Xynex Kim.",     
    "Magandang araw! Ako si Xynex Kim.",     
    "नमस्कार! मैं Xynex Kim हूँ।",             
    "வணக்கம்! நான் Xynex Kim.",              
    "ನಮಸ್ಕಾರ! ನಾನು Xynex Kim.",             
    "నమస్కారం! నేను Xynex Kim.",             
    "നമസ്കാരം! ഞാൻ Xynex Kim.",              
    "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ Xynex Kim ਹਾਂ।",       
    "নমস্কার! আমি Xynex Kim।",              
    "សួស្តី! ខ្ញុំគឺ Xynex Kim។",             
    "ສະບາຍດີ! ຂ້ອຍແມ່ນ Xynex Kim.",    
    "မင်္ဂလာပါ! ကျွန်ုပ် Xynex Kim ဖြစ်ပါတယ်။"
    ];

    const greetingElement = document.getElementById("greeting");

    function changeGreeting() {
        const currentGreeting = greetingElement.textContent.trim();

        let newGreeting;

        do {
            newGreeting = greetings[Math.floor(Math.random() * greetings.length)];
        } while (newGreeting === currentGreeting);

        greetingElement.classList.add("fade-out");

        setTimeout(() => {
            greetingElement.textContent = newGreeting;
            greetingElement.classList.remove("fade-out");
        }, 300);
    }

    if (greetingElement) {
        greetingElement.addEventListener("click", changeGreeting);

        // keyboard users can change it too (Enter / Space)
        greetingElement.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                changeGreeting();
            }
        });
    }


    /* 2. BEACH TIME THEMES  */
    // Dawn 5–7 AM · Day 8 AM–3 PM · Sunset 4–6 PM · Night 7 PM–4 AM

    function updateBeachTheme() {
        if (!beach) return;

        const hour = new Date().getHours();

        let theme;

        if (document.documentElement.dataset.mode === "dark") {
            theme = "night"; // dark mode keeps the beach at night (§12)
        } else if (hour >= 5 && hour < 8) {
            theme = "dawn";
        } else if (hour >= 8 && hour < 16) {
            theme = "day";
        } else if (hour >= 16 && hour < 19) {
            theme = "sunset";
        } else {
            theme = "night";
        }

        if (beach.dataset.theme !== theme) {
            beach.dataset.theme = theme;
        }
    }

    updateBeachTheme();

    // Check again every minute
    setInterval(updateBeachTheme, 60000);


    /* 3. PHILIPPINE CLOCK  */

    const clockTime = document.getElementById("ph-clock-time");

    const clockFormat = new Intl.DateTimeFormat("en-PH", {
        timeZone: "Asia/Manila",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    const isoFormat = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    function tickClock() {
        if (!clockTime) return;

        const now = new Date();

        clockTime.textContent = clockFormat.format(now).replace(/\s?([ap])\.?m\.?/i, (m, p) => " " + p.toUpperCase() + "M");
        clockTime.setAttribute("datetime", isoFormat.format(now).replace(" ", "T") + "+08:00");

        // line the next tick up with the start of the next second
        setTimeout(tickClock, 1000 - (now.getTime() % 1000) + 10);
    }

    tickClock();


    /* 4. TESTUDO'S DIALOGUE  */

    const TESTUDO_LINES = {
        home: "Psst! Click the greeting above to switch up the language!",
        about: "Let's get to know the little missy behind this portfolio!",
        projects: "Ooh! Let's explore some of her projects!",
        skills: "These are the tools and skills she's learning and leveling up!",
        experience: "Look at all the things she's been working on!",
        education: "Come follow along on her learning journey!",
        certificates: "Achievement unlocked! Check out these certificates!",
        achievements: "Look at all the awesome things she's accomplished!",
        contact: "Want to say hello? Feel free to drop her a message anytime!"
    };

    const DIALOGUE_DURATION = 6500;

    const turtle = document.getElementById("testudo");
    const turtleBody = document.getElementById("turtle-body");
    const dialogue = document.getElementById("turtle-dialogue");
    const dialogueText = document.getElementById("turtle-dialogue-text");

    let dialogueTimer = null;
    let introTimer = null;
    let currentSection = "home";

    // tips about everything on the site; clicking Testudo again goes through them
    const TESTUDO_TIPS = [
        "Drag me anywhere! Drop me in the sea and I'll go for a swim.",
        "Click the greeting up top to hear it in another language!",
        "See the little weather chip? That's the real weather in Manila right now.",
        "Tap the moon button for dark mode. I love the beach at night!",
        "Turn on the speaker button for beach sounds: waves, gulls, and crickets at night.",
        "The beach follows the time in the Philippines: dawn, day, sunset and night.",
        "The bookmarks on the left open Experience, Education, Certificates and Achievements.",
        "In Projects, the filter buttons show one kind of project at a time.",
        "Click a project's screenshots to see them bigger!",
        "Her certificates are sorted into folders. Open one to peek inside!",
        "Spot all the hibiscus? Some are floating out on the sea too!",
        "Want to reach her? The Contact panel has all her links."
    ];

    function contextLine() {
        if (turtle && turtle.classList.contains("is-swimming")) return "Wheee! The water's perfect today. Drag me back whenever you like!";
        const weather = beach && beach.dataset.weather;
        if (weather === "rain" || weather === "storm") return "It's raining in Manila right now... good thing I carry my own roof!";
        if (beach && beach.dataset.theme === "night") return "Shh... the stars are out. Isn't the beach pretty at night?";
        return null;
    }

    let tipIndex = 0;
    let lastClickSection = null;

    function testudoSay(line) {
        if (!dialogue || !dialogueText) return;

        clearTimeout(dialogueTimer);
        clearTimeout(introTimer);

        // quick hide/show so a new line visibly "pops" even if one is showing
        dialogue.classList.remove("is-visible");

        requestAnimationFrame(() => {
            dialogueText.textContent = line;
            dialogue.classList.add("is-visible");
        });

        dialogueTimer = setTimeout(() => {
            dialogue.classList.remove("is-visible");
        }, DIALOGUE_DURATION);
    }

    function testudoSays(section) {
        testudoSay(TESTUDO_LINES[section] || TESTUDO_LINES.home);
    }

    // first click in a section: that section's line (or something about the moment);
    // every click after that: the next tip
    function testudoClicked() {
        if (lastClickSection !== currentSection) {
            lastClickSection = currentSection;
            const context = currentSection === "home" ? contextLine() : null;
            testudoSay(context || TESTUDO_LINES[currentSection] || TESTUDO_LINES.home);
            return;
        }
        testudoSay(TESTUDO_TIPS[tipIndex]);
        tipIndex = (tipIndex + 1) % TESTUDO_TIPS.length;
    }

    let justDragged = false;

    if (turtleBody) {
        turtleBody.addEventListener("click", () => {
            if (justDragged) { justDragged = false; return; } // that was a drag, not a click
            testudoClicked();
        });
    }


    /* 5. PORTFOLIO PANEL  */

    const PANELS = {
        about:        { title: "About Me",     icon: "icon-user" },
        projects:     { title: "Projects",     icon: "icon-folder" },
        skills:       { title: "Skills",       icon: "icon-code" },
        experience:   { title: "Experience",   icon: "icon-briefcase" },
        education:    { title: "Education",    icon: "icon-graduation" },
        certificates: { title: "Certificates", icon: "icon-certificate" },
        achievements: { title: "Achievements", icon: "icon-trophy" },
        contact:      { title: "Contact",      icon: "icon-mail" }
    };

    const overlay = document.getElementById("panel-overlay");
    const panel = document.getElementById("glass-panel");
    const panelTitle = document.getElementById("panel-title");
    const panelIconUse = document.querySelector("#panel-icon use");
    const panelContent = document.getElementById("panel-content");
    const closeButton = document.getElementById("panel-close");
    const sections = document.querySelectorAll(".panel-section");
    const panelTriggers = document.querySelectorAll("[data-open-panel]");
    const homeLinks = document.querySelectorAll("[data-home]");
    const navLinks = document.querySelectorAll(".nav-links a");
    const bookmarks = document.querySelectorAll(".bookmark");

    let lastTrigger = null;

    function setActive(section) {
        navLinks.forEach((link) => {
            const target = link.dataset.openPanel || (link.hasAttribute("data-home") ? "home" : "");
            const isActive = target === section;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        bookmarks.forEach((bookmark) => {
            const isActive = bookmark.dataset.openPanel === section;
            bookmark.classList.toggle("is-active", isActive);
            bookmark.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
    }

    function updateHash(section) {
        const url = section === "home"
            ? window.location.pathname + window.location.search
            : "#" + section;
        history.replaceState(null, "", url);
    }

    function openPanel(section, trigger) {
        const config = PANELS[section];
        if (!config || !overlay || !panel) return;

        const isAlreadyOpen = !overlay.hidden;
        if (!isAlreadyOpen) {
            lastTrigger = trigger || document.activeElement;
        }

        sections.forEach((el) => {
            el.hidden = el.dataset.panel !== section;
        });

        if (panelTitle) panelTitle.textContent = config.title;
        if (panelIconUse) panelIconUse.setAttribute("href", "#" + config.icon);
        if (panelContent) panelContent.scrollTop = 0;

        overlay.hidden = false;
        beach.classList.add("is-panel-open");

        currentSection = section;
        setActive(section);
        updateHash(section);
        testudoSays(section);

        if (!isAlreadyOpen) {
            panel.focus({ preventScroll: true });
        }
    }

    function closePanel(options = {}) {
        if (!overlay || overlay.hidden) return;

        overlay.hidden = true;
        beach.classList.remove("is-panel-open");

        currentSection = "home";
        setActive("home");
        updateHash("home");

        if (options.sayHome) testudoSays("home");

        if (lastTrigger && typeof lastTrigger.focus === "function" && document.contains(lastTrigger)) {
            lastTrigger.focus({ preventScroll: true });
        }
        lastTrigger = null;
    }

    panelTriggers.forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            openPanel(trigger.dataset.openPanel, trigger);
        });
    });

    homeLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            if (overlay && !overlay.hidden) {
                closePanel({ sayHome: true });
            } else {
                currentSection = "home";
                setActive("home");
                testudoSays("home");
            }
        });
    });

    if (closeButton) {
        closeButton.addEventListener("click", () => closePanel());
    }

    let panelDragEnded = 0; // set by the panel dragging in §13

    if (overlay) {
        // click on the dimmed area (not the panel) closes it,
        // but not right after letting go of a dragged panel
        overlay.addEventListener("click", (event) => {
            if (event.target === overlay && Date.now() - panelDragEnded > 300) closePanel();
        });
    }

    document.addEventListener("keydown", (event) => {
        if (!overlay || overlay.hidden) return;

        if (event.key === "Escape") {
            closePanel();
            return;
        }

        // keep Tab focus inside the panel while it is open
        if (event.key === "Tab" && panel) {
            const focusable = panel.querySelectorAll(
                'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            );
            const visible = Array.from(focusable).filter((el) => el.offsetParent !== null);
            if (!visible.length) return;

            const first = visible[0];
            const last = visible[visible.length - 1];

            if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    // open straight into a section from a shared link like /#projects
    const initialSection = window.location.hash.replace("#", "");

    if (PANELS[initialSection]) {
        openPanel(initialSection);
    } else {
        introTimer = setTimeout(() => testudoSays("home"), 900);
    }


    /* 6. TESTUDO: WALKING, SWIMMING, DRAGGING
       One requestAnimationFrame loop moves a transform. On the sand he walks;
       now and then he wanders into the sea for a swim. Anyone can pick him up
       and drop him on the sand or in the water. Pauses when the tab is hidden. */

    const WALK_SPEED = 26;      // px per second on sand
    const SWIM_SPEED = 38;      // px per second in water
    const TRAVEL_SPEED = 34;    // px per second walking up/down the beach
    const PAUSE_AT_EDGE = 1600; // ms Testudo stops to look around before turning
    const SWIM_TIME = [16000, 26000];

    const sandEl = document.querySelector(".sand");
    const oceanEl = document.querySelector(".ocean");

    let x = 0;
    let lift = 0;               // px above his starting spot on the sand
    let liftTarget = 0;
    let direction = 1;
    let minX = 0;
    let maxX = 0;
    let pausedUntil = 0;
    let lastTime = 0;
    let walking = false;
    let mode = "walk";          // walk | swim | travel | held
    let modeAfterTravel = "walk";
    let swimUntil = 0;
    let turnsSinceSwim = 0;

    // scene landmarks, measured in px from the top of the beach
    const scene = { baseBottom: 0, horizon: 0, sandTop: 0, swimHigh: 0, swimLow: 0 };

    function measureBounds() {
        if (!turtle || !beach) return;

        const beachWidth = beach.clientWidth;
        const turtleWidth = turtle.offsetWidth || 144;
        const sideMargin = beachWidth < 600 ? 10 : 24;

        minX = sideMargin;
        maxX = Math.max(minX, beachWidth - turtleWidth - sideMargin);
        x = Math.min(Math.max(x, minX), maxX);

        scene.baseBottom = turtle.offsetTop + turtle.offsetHeight;
        scene.horizon = oceanEl ? oceanEl.offsetTop : beach.clientHeight * 0.46;
        scene.sandTop = sandEl ? sandEl.offsetTop : beach.clientHeight * 0.7;
        const water = scene.sandTop - scene.horizon;
        scene.swimHigh = scene.horizon + water * 0.45;  // farthest out he swims
        scene.swimLow = scene.sandTop + 4;              // just past the shoreline
        lift = Math.min(lift, scene.baseBottom - scene.horizon - 40);
    }

    const bottomY = () => scene.baseBottom - lift;
    const isWater = (y) => y < scene.sandTop + 18;
    const liftFor = (y) => scene.baseBottom - y;

    // farther away = smaller
    function depthScale() {
        const span = scene.baseBottom - scene.horizon;
        if (span <= 0) return 1;
        const t = Math.min(Math.max((bottomY() - scene.horizon) / span, 0), 1);
        return 0.55 + 0.45 * t;
    }

    function placeTurtle() {
        // snap to 2px steps so the pixel art stays crisp
        const sx = Math.round(x / 2) * 2;
        const sy = Math.round(lift / 2) * 2;
        turtle.style.transform = `translate3d(${sx}px, ${-sy}px, 0) scale(${depthScale().toFixed(3)})`;
        // up the beach or out at sea he'd sit on top of an open panel; the CSS tucks him behind it
        turtle.classList.toggle("is-lifted", lift > 40);

        // keep the speech bubble on screen: point it left on the right half
        if (dialogue) {
            dialogue.classList.toggle("is-flipped", x > (minX + maxX) / 2);
        }
    }

    function setWalking(isWalking) {
        if (walking === isWalking) return;
        walking = isWalking;
        turtle.classList.toggle("is-walking", isWalking);
    }

    function setMode(next) {
        mode = next;
        turtle.classList.toggle("is-swimming", next === "swim");
        turtle.classList.toggle("is-held", next === "held");
    }

    function travelTo(targetLift, then) {
        liftTarget = targetLift;
        modeAfterTravel = then;
        setMode("travel");
    }

    function startSwim(time) {
        setMode("swim");
        swimUntil = time + SWIM_TIME[0] + Math.random() * (SWIM_TIME[1] - SWIM_TIME[0]);
        turnsSinceSwim = 0;
    }

    function step(time) {
        if (!lastTime) lastTime = time;
        const dt = Math.min(time - lastTime, 100) / 1000;
        lastTime = time;

        if (mode === "held") {
            // the pointer moves him; nothing to do here
        } else if (mode === "travel") {
            setWalking(true);
            const gap = liftTarget - lift;
            const move = TRAVEL_SPEED * dt;
            lift = Math.abs(gap) <= move ? liftTarget : lift + Math.sign(gap) * move;
            turtle.classList.toggle("is-swimming", isWater(bottomY()));
            if (lift === liftTarget) {
                if (modeAfterTravel === "swim") startSwim(time);
                else setMode("walk");
                pausedUntil = time + 600;
            }
            placeTurtle();
        } else if (time < pausedUntil) {
            setWalking(false);
        } else {
            setWalking(true);
            x += direction * (mode === "swim" ? SWIM_SPEED : WALK_SPEED) * dt;

            if (x >= maxX || x <= minX) {
                x = Math.min(Math.max(x, minX), maxX);
                direction *= -1;
                pausedUntil = time + PAUSE_AT_EDGE;
                turtle.classList.toggle("is-facing-left", direction < 0);
                turnsSinceSwim += 1;

                // every so often he fancies a swim
                if (mode === "walk" && turnsSinceSwim >= 2 && Math.random() < 0.5) {
                    const lane = scene.swimHigh + Math.random() * (scene.swimLow - scene.swimHigh);
                    travelTo(liftFor(lane), "swim");
                }
            }

            // swim's over: back to the sand
            if (mode === "swim" && time > swimUntil) {
                travelTo(0, "walk");
            }

            placeTurtle();
        }

        requestAnimationFrame(step);
    }


    /* dragging: press and move to pick him up, let go to drop him */

    let drag = null;

    function onPointerDown(event) {
        if (event.button !== 0) return;
        const box = turtle.getBoundingClientRect();
        drag = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            // where on Testudo they grabbed, from his bottom-left corner
            grabX: event.clientX - box.left,
            grabFromBottom: box.bottom - event.clientY,
            moved: false
        };
        turtleBody.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event) {
        if (!drag || event.pointerId !== drag.id) return;

        if (!drag.moved) {
            if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 6) return;
            drag.moved = true;
            setMode("held");
            setWalking(true);
            testudoSay(Math.random() < 0.5 ? "Whoa! Up we go!" : "Hey! Where are we going?");
        }

        const beachBox = beach.getBoundingClientRect();
        // the sky is off limits: his feet stop a little below the horizon,
        // so even out at sea all of him stays in the water
        const maxLift = scene.baseBottom - (scene.horizon + Math.max(70, (scene.sandTop - scene.horizon) * 0.3));
        x = Math.min(Math.max(event.clientX - beachBox.left - drag.grabX, minX), maxX);
        lift = Math.min(Math.max(liftFor(event.clientY - beachBox.top + drag.grabFromBottom), 0), maxLift);
        turtle.classList.toggle("is-swimming", isWater(bottomY()));
        placeTurtle();
    }

    function onPointerUp(event) {
        if (!drag || event.pointerId !== drag.id) return;
        const wasDrag = drag.moved;
        drag = null;
        if (!wasDrag) return; // a plain click: the click handler talks

        justDragged = true;
        setTimeout(() => { justDragged = false; }, 50);
        lastTime = 0;

        if (isWater(bottomY())) {
            // let go too far out? he paddles to his swimming lane
            const lane = Math.min(Math.max(bottomY(), scene.swimHigh), scene.swimLow);
            liftTarget = liftFor(lane);
            if (Math.abs(liftTarget - lift) > 2) travelTo(liftTarget, "swim");
            else startSwim(performance.now());
            testudoSay("Splash! Time for a swim!");
        } else {
            setMode("walk");
            testudoSay("Thanks for the lift!");
        }
        pausedUntil = performance.now() + 900;
        placeTurtle();
    }

    if (turtle) {
        measureBounds();
        x = minX + (maxX - minX) * 0.18;
        placeTurtle();

        turtleBody.addEventListener("pointerdown", onPointerDown);
        turtleBody.addEventListener("pointermove", onPointerMove);
        turtleBody.addEventListener("pointerup", onPointerUp);
        turtleBody.addEventListener("pointercancel", onPointerUp);

        if (!prefersReducedMotion.matches) {
            requestAnimationFrame(step);
        } else {
            // no wandering, but dragging still works: keep the loop for drops into the sea
            const still = () => { if (mode === "travel") { lift = liftTarget; setMode(modeAfterTravel); placeTurtle(); } requestAnimationFrame(still); };
            requestAnimationFrame(still);
        }

        let resizeTimer = null;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                const wasLift = lift;
                lift = 0;
                turtle.style.transform = "none";
                measureBounds();
                lift = wasLift;
                measureBounds();
                placeTurtle();
            }, 120);
        });

        // reset the clock after the tab comes back so he doesn't teleport
        document.addEventListener("visibilitychange", () => {
            lastTime = 0;
        });
    }


    /* 7. BEACH SOUNDS 
       Ambient soundscapes made live with the Web Audio API (no audio files):
         dawn   – soft breeze + waves + a few early birds
         day    – waves + light breeze
         sunset – slower, warmer waves + breeze
         night  – calm waves + crickets
       Browsers only allow sound after a click, so it starts from the speaker button.
       The soundscape follows the beach theme automatically. */

    const SOUND_KEY = "beach-sound";

    const SOUNDSCAPES = {
        //        waves  wave tone  breeze  breeze tone  birds  crickets
        dawn:   { waves: .30, waveHz: 520, breeze: .16, breezeHz: 1100, birds: true,  crickets: false },
        day:    { waves: .42, waveHz: 680, breeze: .08, breezeHz: 1400, birds: false, crickets: false },
        sunset: { waves: .36, waveHz: 480, breeze: .12, breezeHz: 900,  birds: false, crickets: false },
        night:  { waves: .26, waveHz: 380, breeze: .04, breezeHz: 700,  birds: false, crickets: true }
    };

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const navbar = document.querySelector(".navbar");
    const clock = document.querySelector(".nav-clock");

    let audio = null;          // built on first use
    let soundOn = false;
    let chirpTimer = null;

    function readPreference() {
        try { return localStorage.getItem(SOUND_KEY) === "on"; } catch (e) { return false; }
    }

    function savePreference(on) {
        try { localStorage.setItem(SOUND_KEY, on ? "on" : "off"); } catch (e) { /* private mode */ }
    }

    function makeNoise(ctx) {
        // 4 seconds of soft "brown" noise, looped: the raw material for wind and surf
        const length = ctx.sampleRate * 4;
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let last = 0;
        for (let i = 0; i < length; i++) {
            last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
            data[i] = last * 3.5;
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        // start each copy at a random point so wind and surf don't sound in sync
        source.start(0, Math.random() * 4);
        return source;
    }

    function lfo(ctx, rate, depth, target) {
        // slow wobble connected to an AudioParam (gain or frequency)
        const osc = ctx.createOscillator();
        const amount = ctx.createGain();
        osc.frequency.value = rate;
        amount.gain.value = depth;
        osc.connect(amount).connect(target);
        osc.start();
    }

    function buildAudio() {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);

        // WAVES: low rumble that swells every ~8 s, in time with the CSS swash
        const waveFilter = ctx.createBiquadFilter();
        waveFilter.type = "lowpass";
        waveFilter.frequency.value = 600;
        const waveSwell = ctx.createGain();
        waveSwell.gain.value = 0.6;
        lfo(ctx, 1 / 8, 0.4, waveSwell.gain);
        const waves = ctx.createGain();
        waves.gain.value = 0;
        makeNoise(ctx).connect(waveFilter).connect(waveSwell).connect(waves).connect(master);

        // BREEZE: airy band of noise that drifts in pitch and strength
        const breezeFilter = ctx.createBiquadFilter();
        breezeFilter.type = "bandpass";
        breezeFilter.frequency.value = 1100;
        breezeFilter.Q.value = 0.6;
        lfo(ctx, 0.05, 350, breezeFilter.frequency);
        const breezeGust = ctx.createGain();
        breezeGust.gain.value = 0.7;
        lfo(ctx, 0.07, 0.3, breezeGust.gain);
        const breeze = ctx.createGain();
        breeze.gain.value = 0;
        makeNoise(ctx).connect(breezeFilter).connect(breezeGust).connect(breeze).connect(master);

        // CHIRPS (birds at dawn, crickets at night) are short notes played on a timer
        const chirps = ctx.createGain();
        chirps.gain.value = 0.5;
        chirps.connect(master);

        return { ctx, master, waves, waveFilter, breeze, breezeFilter, chirps };
    }

    function chirp(freqStart, freqEnd, duration, volume, when) {
        const { ctx, chirps } = audio;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freqStart, when);
        osc.frequency.exponentialRampToValueAtTime(freqEnd, when + duration);
        env.gain.setValueAtTime(0, when);
        env.gain.linearRampToValueAtTime(volume, when + 0.01);
        env.gain.exponentialRampToValueAtTime(0.0001, when + duration);
        osc.connect(env).connect(chirps);
        osc.start(when);
        osc.stop(when + duration + 0.05);
    }

    function scheduleChirps() {
        clearTimeout(chirpTimer);
        if (!soundOn || !audio) return;

        const scape = SOUNDSCAPES[beach.dataset.theme] || SOUNDSCAPES.day;
        const now = audio.ctx.currentTime + 0.05;

        if (scape.birds) {
            // a little two- or three-note bird call
            const base = 2400 + Math.random() * 1200;
            const notes = 2 + Math.floor(Math.random() * 2);
            for (let i = 0; i < notes; i++) {
                chirp(base, base * 1.35, 0.09, 0.05, now + i * 0.14);
            }
        }

        if (scape.crickets) {
            // cricket trill: a quick burst of tiny pulses
            for (let i = 0; i < 4; i++) {
                chirp(4600, 4500, 0.035, 0.018, now + i * 0.06);
            }
        }

        const wait = scape.birds ? 2500 + Math.random() * 5000 : 700 + Math.random() * 1400;
        chirpTimer = setTimeout(scheduleChirps, wait);
    }

    function applySoundscape() {
        if (!audio) return;
        const scape = SOUNDSCAPES[beach.dataset.theme] || SOUNDSCAPES.day;
        const t = audio.ctx.currentTime;
        // setTargetAtTime gives a smooth ~3 s crossfade between times of day
        audio.waves.gain.setTargetAtTime(scape.waves, t, 1);
        audio.waveFilter.frequency.setTargetAtTime(scape.waveHz, t, 1);
        audio.breeze.gain.setTargetAtTime(scape.breeze, t, 1);
        audio.breezeFilter.frequency.setTargetAtTime(scape.breezeHz, t, 1);
        scheduleChirps();
    }

    function setSound(on) {
        if (!AudioCtx) return;

        if (on && !audio) {
            audio = buildAudio();
        }

        soundOn = on;
        savePreference(on);
        soundButton.setAttribute("aria-pressed", on ? "true" : "false");
        soundButton.setAttribute("aria-label", on ? "Turn beach sounds off" : "Turn beach sounds on");
        soundButton.title = on ? "Sound on" : "Sound off";

        if (!audio) return;

        const t = audio.ctx.currentTime;
        if (on) {
            audio.ctx.resume();
            audio.master.gain.cancelScheduledValues(t);
            audio.master.gain.setTargetAtTime(0.9, t, 0.6);   // fade in
            applySoundscape();
        } else {
            audio.master.gain.cancelScheduledValues(t);
            audio.master.gain.setTargetAtTime(0, t, 0.3);     // fade out
            clearTimeout(chirpTimer);
            setTimeout(() => { if (!soundOn) audio.ctx.suspend(); }, 1500);
        }
    }

    // the toggle button lives in the navbar, just before the clock
    const soundButton = document.createElement("button");
    soundButton.type = "button";
    soundButton.className = "nav-sound";
    soundButton.setAttribute("aria-pressed", "false");
    soundButton.setAttribute("aria-label", "Turn beach sounds on");
    soundButton.title = "Sound off";
    soundButton.innerHTML =
        '<svg class="sound-icon" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path d="M4 9h4l5-4v14l-5-4H4z"/>' +
            '<path class="sound-waves" d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>' +
            '<path class="sound-mute" d="m16 9 6 6m0-6-6 6"/>' +
        '</svg>';

    if (AudioCtx && navbar) {
        navbar.insertBefore(soundButton, clock || null);

        soundButton.addEventListener("click", () => setSound(!soundOn));

        // follow the time-of-day theme
        new MutationObserver(applySoundscape).observe(beach, {
            attributes: true,
            attributeFilter: ["data-theme"]
        });

        // stay quiet while the tab is in the background
        document.addEventListener("visibilitychange", () => {
            if (!audio || !soundOn) return;
            if (document.hidden) {
                audio.ctx.suspend();
                clearTimeout(chirpTimer);
            } else {
                audio.ctx.resume();
                scheduleChirps();
            }
        });

        // if they turned sound on during an earlier visit, start it on their first tap
        if (readPreference()) {
            soundButton.classList.add("is-waiting");
            const resumeOnce = (event) => {
                if (event.target.closest(".nav-sound")) return; // the button handles itself
                soundButton.classList.remove("is-waiting");
                setSound(true);
            };
            document.addEventListener("pointerdown", resumeOnce, { once: true, capture: true });
        }
    }

    /* 8. PROJECT SHOWCASE + LIGHTBOX
       Every project card has a little browser window ([data-showcase]) that
       shows the project's interface: the screenshots / screen recordings
       saved in Admin -> Projects -> Project media.
       - arrows, dots, swipe and the arrow keys change the screenshot
       - it slides by itself every few seconds until the visitor touches it
       - clicking the screen opens the full-screen viewer (<dialog id="lightbox">)
       Certificate and achievement pictures ([data-lightbox-single]) open
       in the same viewer. */

    const AUTOPLAY_MS = 4500;   // time per screenshot while it plays by itself
    const SWIPE_MIN = 40;       // px a finger must move to count as a swipe

    const lightbox = document.getElementById("lightbox");
    const lbStage = document.getElementById("lightbox-stage");
    const lbTitle = document.getElementById("lightbox-title");
    const lbCount = document.getElementById("lightbox-count");
    const lbCaption = document.getElementById("lightbox-caption");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbClose = document.getElementById("lightbox-close");

    const showcases = [];

    function markShape(media, holder) {
        const check = () => {
            const w = media.naturalWidth || media.videoWidth;
            const h = media.naturalHeight || media.videoHeight;
            if (w && h) holder.classList.toggle("is-portrait", h > w * 1.1);
        };
        if (media.tagName === "VIDEO") {
            media.addEventListener("loadedmetadata", check);
            if (media.readyState >= 1) check();
        } else {
            if (media.complete) {
                // already finished before this script ran: 0 width means it failed
                if (media.naturalWidth === 0) holder.classList.add("is-broken");
                else check();
            }
            media.addEventListener("load", check);
        }
        media.addEventListener("error", () => holder.classList.add("is-broken"));
    }

    document.querySelectorAll("[data-showcase]").forEach((root) => {
        const slides = Array.from(root.querySelectorAll("[data-slide]"));
        if (!slides.length) return;

        const screen = root.querySelector("[data-showcase-screen]");
        const dots = Array.from(root.querySelectorAll("[data-showcase-dot]"));
        const count = root.querySelector("[data-showcase-count]");
        const caption = root.querySelector("[data-showcase-caption]");

        const sc = {
            root,
            slides,
            index: 0,
            visible: false,
            hovering: false,
            touched: false, // stops the auto-play for good once the visitor takes over
            lastMove: performance.now()
        };

        slides.forEach((slide) => {
            const media = slide.querySelector("img, video");
            if (media) markShape(media, slide);
        });

        function syncVideos() {
            slides.forEach((slide, k) => {
                const video = slide.querySelector("video");
                if (!video) return;
                if (k === sc.index && sc.visible && !prefersReducedMotion.matches && !(lightbox && lightbox.open)) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }

        sc.show = function (target, direction = 1) {
            const n = slides.length;
            const next = ((target % n) + n) % n;
            if (next === sc.index) return;

            const previous = slides[sc.index];
            const incoming = slides[next];

            previous.style.setProperty("--enter", (-24 * direction) + "px");
            incoming.style.setProperty("--enter", (24 * direction) + "px");
            void incoming.offsetWidth; // start the incoming slide from the right side

            previous.classList.remove("is-active");
            previous.setAttribute("aria-hidden", "true");
            incoming.classList.add("is-active");
            incoming.removeAttribute("aria-hidden");

            dots.forEach((dot, k) => {
                dot.classList.toggle("is-active", k === next);
                if (k === next) dot.setAttribute("aria-current", "true");
                else dot.removeAttribute("aria-current");
            });

            if (count) count.textContent = (next + 1) + " / " + n;
            if (caption) caption.textContent = incoming.dataset.caption || "";

            sc.index = next;
            sc.lastMove = performance.now();
            syncVideos();
        };

        sc.syncVideos = syncVideos;

        const takeOver = () => { sc.touched = true; };

        root.querySelector("[data-showcase-prev]")?.addEventListener("click", (event) => {
            event.stopPropagation();
            takeOver();
            sc.show(sc.index - 1, -1);
        });

        root.querySelector("[data-showcase-next]")?.addEventListener("click", (event) => {
            event.stopPropagation();
            takeOver();
            sc.show(sc.index + 1, 1);
        });

        dots.forEach((dot) => {
            dot.addEventListener("click", () => {
                takeOver();
                const target = Number(dot.dataset.showcaseDot);
                sc.show(target, target < sc.index ? -1 : 1);
            });
        });

        root.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                takeOver();
                sc.show(sc.index - 1, -1);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                takeOver();
                sc.show(sc.index + 1, 1);
            }
        });

        root.addEventListener("pointerenter", () => { sc.hovering = true; });
        root.addEventListener("pointerleave", () => { sc.hovering = false; });

        // swipe on phones; a short tap opens the full-screen viewer
        let startX = 0;
        let startY = 0;
        let swiped = false;

        screen.addEventListener("pointerdown", (event) => {
            startX = event.clientX;
            startY = event.clientY;
            swiped = false;
        });

        screen.addEventListener("pointerup", (event) => {
            const dx = event.clientX - startX;
            const dy = event.clientY - startY;
            if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) && slides.length > 1) {
                swiped = true;
                takeOver();
                sc.show(sc.index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
            }
        });

        screen.addEventListener("click", (event) => {
            if (swiped) { swiped = false; return; }
            if (event.target.closest(".showcase-arrow")) return;
            takeOver();
            openLightbox(
                slides.map((slide) => ({
                    kind: slide.dataset.kind,
                    src: slide.dataset.src,
                    caption: slide.dataset.caption || ""
                })),
                sc.index,
                root.dataset.title || "",
                sc
            );
        });

        showcases.push(sc);
    });

    // play videos / auto-advance only while the card is actually on screen
    if (showcases.length && "IntersectionObserver" in window) {
        const watcher = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const sc = showcases.find((item) => item.root === entry.target);
                if (!sc) return;
                sc.visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
                if (sc.visible) sc.lastMove = performance.now();
                sc.syncVideos();
            });
        }, { threshold: [0, 0.5] });

        showcases.forEach((sc) => watcher.observe(sc.root));
    }

    if (showcases.some((sc) => sc.slides.length > 1)) {
        setInterval(() => {
            if (document.hidden || prefersReducedMotion.matches || (lightbox && lightbox.open)) return;
            const now = performance.now();
            showcases.forEach((sc) => {
                if (sc.touched || sc.hovering || !sc.visible || sc.slides.length < 2) return;
                if (sc.root.contains(document.activeElement)) return;
                // let a screen recording finish a loop before moving on
                const active = sc.slides[sc.index];
                const wait = active.dataset.kind === "video" ? AUTOPLAY_MS * 2 : AUTOPLAY_MS;
                if (now - sc.lastMove >= wait) sc.show(sc.index + 1, 1);
            });
        }, 500);
    }


    /* full-screen viewer */

    const lb = { items: [], index: 0, owner: null };
    let lbStartX = 0;
    let lbSwiped = false;

    function renderLightbox() {
        if (!lbStage) return;
        const item = lb.items[lb.index];
        lbStage.textContent = "";

        let media;
        if (item.kind === "video") {
            media = document.createElement("video");
            media.src = item.src;
            media.controls = true;
            media.loop = true;
            media.muted = true;
            media.playsInline = true;
            if (!prefersReducedMotion.matches) media.autoplay = true;
        } else {
            media = document.createElement("img");
            media.src = item.src;
            media.alt = item.caption || lbTitle.textContent || "Preview";
        }
        lbStage.appendChild(media);

        if (lbCaption) lbCaption.textContent = item.caption || "";
        if (lbCount) lbCount.textContent = (lb.index + 1) + " / " + lb.items.length;
    }

    function stepLightbox(direction) {
        if (lb.items.length < 2) return;
        lb.index = (lb.index + direction + lb.items.length) % lb.items.length;
        renderLightbox();
    }

    function openLightbox(items, index, title, owner) {
        if (!lightbox || typeof lightbox.showModal !== "function" || !items.length) return;
        lb.items = items;
        lb.index = index;
        lb.owner = owner || null;
        if (lbTitle) lbTitle.textContent = title;
        lightbox.classList.toggle("is-single", items.length < 2);
        renderLightbox();
        lightbox.showModal();
        showcases.forEach((sc) => sc.syncVideos());
    }

    if (lightbox) {
        lbPrev?.addEventListener("click", () => stepLightbox(-1));
        lbNext?.addEventListener("click", () => stepLightbox(1));
        lbClose?.addEventListener("click", () => lightbox.close());

        // click on the dark area (not on the picture or buttons) closes it
        lightbox.addEventListener("click", (event) => {
            if (lbSwiped) { lbSwiped = false; return; }
            if (event.target === lightbox || event.target.classList.contains("lightbox-inner") || event.target === lbStage) {
                lightbox.close();
            }
        });

        lightbox.addEventListener("close", () => {
            if (lbStage) lbStage.textContent = ""; // stops any video
            // leave the card on the screenshot they were looking at
            if (lb.owner && lb.owner.index !== lb.index) {
                lb.owner.show(lb.index, lb.index < lb.owner.index ? -1 : 1);
            }
            showcases.forEach((sc) => sc.syncVideos());
        });

        // while the viewer is open, keys belong to it (Esc must not close the panel too)
        window.addEventListener("keydown", (event) => {
            if (!lightbox.open) return;
            event.stopPropagation();
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                stepLightbox(-1);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                stepLightbox(1);
            }
        }, true);

        // swipe inside the viewer
        lbStage?.addEventListener("pointerdown", (event) => {
            lbStartX = event.clientX;
            lbSwiped = false;
        });
        lbStage?.addEventListener("pointerup", (event) => {
            const dx = event.clientX - lbStartX;
            if (Math.abs(dx) > SWIPE_MIN) {
                lbSwiped = true;
                stepLightbox(dx < 0 ? 1 : -1);
            }
        });
    }

    document.querySelectorAll("[data-lightbox-single]").forEach((button) => {
        button.addEventListener("click", () => {
            openLightbox(
                [{ kind: "image", src: button.dataset.src, caption: "" }],
                0,
                button.dataset.caption || "",
                null
            );
        });
    });

    /* 9. PROJECT FILTERS
       Buttons above the projects (All / Web Development / Database Management...)
       show only the projects of that type. They appear when there are 2+ types. */

    const filterButtons = Array.from(document.querySelectorAll(".project-filter"));
    const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));
    const filterEmpty = document.querySelector("[data-filter-empty]");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const wanted = button.dataset.filter;

            filterButtons.forEach((other) => {
                const active = other === button;
                other.classList.toggle("is-active", active);
                other.setAttribute("aria-pressed", active ? "true" : "false");
            });

            let shown = 0;
            projectCards.forEach((card) => {
                const match = wanted === "all" || card.dataset.category === wanted;
                card.classList.toggle("is-filtered-out", !match);
                if (match) shown += 1;
            });

            if (filterEmpty) filterEmpty.hidden = shown > 0;
        });
    });


    /* 10. LIVE WEATHER
       Real weather where the clock is (Philippines), from Open-Meteo (free, no key).
       Shows a chip in the navbar and adds rain / storm / fog to the beach.
       Change WEATHER_PLACE to show another city. */

    const WEATHER_PLACE = { name: "Manila", lat: 14.5995, lon: 120.9842 };
    const WEATHER_REFRESH = 15 * 60 * 1000;

    const WEATHER_ICONS = {
        clear:  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
        night:  '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
        cloudy: '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z"/>',
        rain:   '<path d="M7 14h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
        storm:  '<path d="M7 14h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 14z"/><path d="m12 14-2 4h4l-2 4"/>',
        fog:    '<path d="M4 9h16M6 13h12M4 17h16"/>'
    };

    // WMO weather codes -> what the beach shows
    function weatherKind(code) {
        if (code === 0 || code === 1) return "clear";
        if (code === 2 || code === 3) return "cloudy";
        if (code === 45 || code === 48) return "fog";
        if (code >= 95) return "storm";
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
        return "cloudy";
    }

    const WEATHER_WORDS = {
        clear: "Clear", cloudy: "Cloudy", fog: "Foggy", rain: "Rainy", storm: "Thunderstorm"
    };

    if (beach && navbar) {
        ["weather-rain", "weather-fog", "weather-flash"].forEach((name) => {
            const layer = document.createElement("div");
            layer.className = "weather-layer " + name;
            layer.setAttribute("aria-hidden", "true");
            beach.appendChild(layer);
        });

        const chip = document.createElement("span");
        chip.className = "nav-weather";
        chip.hidden = true; // stays hidden until the first reading arrives
        chip.setAttribute("role", "status");
        navbar.insertBefore(chip, navbar.querySelector(".nav-sound") || clock || null);

        const loadWeather = () => {
            const url = "https://api.open-meteo.com/v1/forecast" +
                "?latitude=" + WEATHER_PLACE.lat + "&longitude=" + WEATHER_PLACE.lon +
                "&current=temperature_2m,weather_code,is_day&timezone=auto";

            fetch(url)
                .then((response) => response.ok ? response.json() : Promise.reject(response.status))
                .then((data) => {
                    const now = data.current;
                    const kind = weatherKind(now.weather_code);
                    const temp = Math.round(now.temperature_2m);
                    const icon = kind === "clear" && !now.is_day ? "night" : kind;
                    const label = WEATHER_PLACE.name + ": " + WEATHER_WORDS[kind] + ", " + temp + "°C";

                    beach.dataset.weather = kind;
                    chip.innerHTML =
                        '<svg class="weather-icon" viewBox="0 0 24 24" aria-hidden="true">' + WEATHER_ICONS[icon] + "</svg>" +
                        "<span>" + temp + "°</span>";
                    chip.title = label;
                    chip.setAttribute("aria-label", "Weather in " + label);
                    chip.hidden = false;
                })
                .catch(() => { /* offline or blocked: the beach just stays as it is */ });
        };

        loadWeather();
        setInterval(() => { if (!document.hidden) loadWeather(); }, WEATHER_REFRESH);
    }


    /* 11. CERTIFICATE FOLDERS
       One folder per category; clicking opens it, "All folders" goes back. */

    const certFolders = document.querySelector("[data-cert-folders]");

    if (certFolders) {
        const folderViews = document.querySelectorAll("[data-cert-folder]");

        const showFolder = (key) => {
            certFolders.hidden = Boolean(key);
            folderViews.forEach((view) => {
                view.hidden = view.dataset.certFolder !== key;
            });
            if (panelContent) panelContent.scrollTop = 0;
        };

        certFolders.addEventListener("click", (event) => {
            const button = event.target.closest("[data-cert-open]");
            if (!button) return;
            showFolder(button.dataset.certOpen);
            const back = document.querySelector('[data-cert-folder="' + button.dataset.certOpen + '"] [data-cert-back]');
            if (back) back.focus();
        });

        document.querySelectorAll("[data-cert-back]").forEach((back) => {
            back.addEventListener("click", () => {
                const key = back.closest("[data-cert-folder]").dataset.certFolder;
                showFolder(null);
                const folder = certFolders.querySelector('[data-cert-open="' + key + '"]');
                if (folder) folder.focus();
            });
        });
    }


    /* 12. DARK MODE
       Moon button in the navbar. Remembers the choice; until one is made it
       follows the device's setting. The <head> sets it early to avoid a flash. */

    const MODE_KEY = "xk-color-mode";
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

    function savedMode() {
        try { return localStorage.getItem(MODE_KEY); } catch (e) { return null; }
    }

    function applyMode(dark) {
        document.documentElement.dataset.mode = dark ? "dark" : "light";
        modeButton.setAttribute("aria-pressed", dark ? "true" : "false");
        modeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        modeButton.title = dark ? "Light mode" : "Dark mode";
        updateBeachTheme();
    }

    const modeButton = document.createElement("button");
    modeButton.type = "button";
    modeButton.className = "nav-mode";
    modeButton.innerHTML =
        '<svg class="sound-icon" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path class="mode-moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>' +
            '<g class="mode-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g>' +
        "</svg>";

    if (navbar) {
        navbar.insertBefore(modeButton, navbar.querySelector(".nav-sound") || clock || null);

        modeButton.addEventListener("click", () => {
            const dark = document.documentElement.dataset.mode !== "dark";
            try { localStorage.setItem(MODE_KEY, dark ? "dark" : "light"); } catch (e) { /* private mode */ }
            applyMode(dark);
        });

        systemDark.addEventListener("change", (event) => {
            if (!savedMode()) applyMode(event.matches);
        });

        const saved = savedMode();
        applyMode(saved ? saved === "dark" : systemDark.matches);
    }


    /* 13. DRAGGABLE PANEL
       Grab the panel by its title bar and move it anywhere. Double-click the
       title bar to put it back in the middle. It recentres when it closes. */

    const panelHeader = panel && panel.querySelector(".panel-header");

    if (panel && panelHeader && overlay) {
        let offsetX = 0;
        let offsetY = 0;
        let held = null;

        const applyOffset = () => {
            panel.style.translate = offsetX || offsetY ? `${offsetX}px ${offsetY}px` : "";
        };

        const resetPanel = () => {
            offsetX = 0;
            offsetY = 0;
            applyOffset();
        };

        // keep at least the title bar on screen so it can always be grabbed back
        const clampOffset = () => {
            const box = panel.getBoundingClientRect();
            const baseLeft = box.left - offsetX;
            const baseTop = box.top - offsetY;
            const keep = 120;
            offsetX = Math.min(Math.max(offsetX, keep - baseLeft - box.width), window.innerWidth - keep - baseLeft);
            offsetY = Math.min(Math.max(offsetY, -baseTop), window.innerHeight - 64 - baseTop);
        };

        panelHeader.addEventListener("pointerdown", (event) => {
            if (event.button !== 0 || event.target.closest("button, a")) return;
            held = { id: event.pointerId, x: event.clientX - offsetX, y: event.clientY - offsetY };
            panelHeader.setPointerCapture(event.pointerId);
            panel.classList.add("is-dragging");
            event.preventDefault();
        });

        panelHeader.addEventListener("pointermove", (event) => {
            if (!held || event.pointerId !== held.id) return;
            offsetX = event.clientX - held.x;
            offsetY = event.clientY - held.y;
            clampOffset();
            applyOffset();
        });

        const letGo = (event) => {
            if (!held || event.pointerId !== held.id) return;
            held = null;
            panel.classList.remove("is-dragging");
            panelDragEnded = Date.now();
        };

        panelHeader.addEventListener("pointerup", letGo);
        panelHeader.addEventListener("pointercancel", letGo);
        panelHeader.addEventListener("dblclick", (event) => {
            if (!event.target.closest("button, a")) resetPanel();
        });

        // closing puts it back in the middle for next time
        new MutationObserver(() => { if (overlay.hidden) resetPanel(); })
            .observe(overlay, { attributes: true, attributeFilter: ["hidden"] });

        window.addEventListener("resize", () => { clampOffset(); applyOffset(); });
    }


})();
