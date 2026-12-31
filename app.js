const propertiesData = [
    {
        id: 1,
        title: "מגדל רוטשילד - פנטהאוז יוקרתי",
        location: "תל אביב, רוטשילד",
        price: 8750000,
        rooms: 5,
        area: 180,
        floor: 32,
        type: "פנטהאוז",
        badge: "חדש",
        city: "tel-aviv",
        image: "rothschild-penthouse"
    },
    {
        id: 2,
        title: "וילה בירושלים - נוף לעיר העתיקה",
        location: "ירושלים, טלביה",
        price: 6200000,
        rooms: 6,
        area: 240,
        floor: 2,
        type: "וילה",
        badge: "בלעדי",
        city: "jerusalem",
        image: "jerusalem-villa"
    },
    {
        id: 3,
        title: "דירת גן בהרצליה פיתוח",
        location: "הרצליה, הרצליה פיתוח",
        price: 4850000,
        rooms: 4,
        area: 140,
        floor: 0,
        type: "דירת גן",
        badge: "הזדמנות",
        city: "herzliya",
        image: "herzliya-garden"
    },
    {
        id: 4,
        title: "מגדל יוקרה בחיפה - קו ראשון לים",
        location: "חיפה, בת גלים",
        price: 3950000,
        rooms: 4,
        area: 135,
        floor: 18,
        type: "דירה",
        badge: "נוף לים",
        city: "haifa",
        image: "haifa-sea"
    },
    {
        id: 5,
        title: "פנטהאוז בנתניה - פולג",
        location: "נתניה, עיר ימים",
        price: 4200000,
        rooms: 5,
        area: 165,
        floor: 24,
        type: "פנטהאוז",
        badge: "חדש",
        city: "netanya",
        image: "netanya-penthouse"
    },
    {
        id: 6,
        title: "דירת בוטיק במרכז תל אביב",
        location: "תל אביב, נווה צדק",
        price: 5600000,
        rooms: 3,
        area: 110,
        floor: 3,
        type: "דירת בוטיק",
        badge: "שימור",
        city: "tel-aviv",
        image: "neve-tzedek"
    }
];

let displayedPropertiesCount = 3;
let animationFrameId = null;
let heroCanvas = null;
let heroCtx = null;
let particles = [];
let statsAnimated = false;

function init() {
    cacheElements();
    wireEvents();
    initHeroCanvas();
    animateHeroCanvas();
    initStatsAnimation();
    renderProperties();
    initFeatureIcons();
    handleResize();
    window.addEventListener("resize", handleResize);
}

function cacheElements() {
    window.navToggle = document.getElementById("navToggle");
    window.mainNav = document.getElementById("mainNav");
    window.cityFilter = document.getElementById("cityFilter");
    window.priceRange = document.getElementById("priceRange");
    window.priceValue = document.getElementById("priceValue");
    window.propertiesGrid = document.getElementById("propertiesGrid");
    window.loadMoreBtn = document.getElementById("loadMoreBtn");
    window.contactForm = document.getElementById("contactForm");
    window.contactName = document.getElementById("contactName");
    window.contactPhone = document.getElementById("contactPhone");
    window.contactEmail = document.getElementById("contactEmail");
    window.contactInterest = document.getElementById("contactInterest");
    window.contactMessage = document.getElementById("contactMessage");
    window.submitBtn = document.getElementById("submitBtn");
    window.formStatus = document.getElementById("formStatus");
    window.nameError = document.getElementById("nameError");
    window.phoneError = document.getElementById("phoneError");
    window.emailError = document.getElementById("emailError");
    window.toastContainer = document.getElementById("toastContainer");
    window.heroCanvas = document.getElementById("heroCanvas");
    window.statProjects = document.getElementById("statProjects");
    window.statUnits = document.getElementById("statUnits");
    window.statYield = document.getElementById("statYield");
    window.statClients = document.getElementById("statClients");
    window.ctaButton = document.getElementById("ctaButton");
}

function wireEvents() {
    navToggle.addEventListener("click", toggleNav);
    cityFilter.addEventListener("change", filterProperties);
    priceRange.addEventListener("input", updatePriceDisplay);
    priceRange.addEventListener("change", filterProperties);
    loadMoreBtn.addEventListener("click", loadMoreProperties);
    contactForm.addEventListener("submit", handleFormSubmit);
    contactName.addEventListener("blur", () => validateField(contactName, nameError, validateName));
    contactPhone.addEventListener("blur", () => validateField(contactPhone, phoneError, validatePhone));
    contactEmail.addEventListener("blur", () => validateField(contactEmail, emailError, validateEmail));
    ctaButton.addEventListener("click", scrollToProperties);
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", handleSmoothScroll);
    });
}

function toggleNav() {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !isExpanded);
    mainNav.classList.toggle("open");
}

function initHeroCanvas() {
    heroCanvas = document.getElementById("heroCanvas");
    heroCtx = heroCanvas.getContext("2d");
    resizeHeroCanvas();
    createParticles();
}

function resizeHeroCanvas() {
    const rect = heroCanvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    heroCanvas.width = rect.width * dpr;
    heroCanvas.height = rect.height * dpr;
    heroCtx.scale(dpr, dpr);
    heroCanvas.style.width = rect.width + "px";
    heroCanvas.style.height = rect.height + "px";
    createParticles();
}

function createParticles() {
    particles = [];
    const rect = heroCanvas.getBoundingClientRect();
    const count = Math.min(40, Math.floor((rect.width * rect.height) / 15000));
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height,
            radius: Math.random() * 1.5 + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.4 + 0.1,
            color: Math.random() > 0.6 ? "#c9a84c" : "#ffffff"
        });
    }
}

function animateHeroCanvas() {
    if (!heroCtx) return;
    const rect = heroCanvas.getBoundingClientRect();
    heroCtx.clearRect(0, 0, rect.width, rect.height);
    
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0) p.x = rect.width;
        if (p.x > rect.width) p.x = 0;
        if (p.y < 0) p.y = rect.height;
        if (p.y > rect.height) p.y = 0;
        
        heroCtx.beginPath();
        heroCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        heroCtx.fillStyle = p.color;
        heroCtx.globalAlpha = p.opacity;
        heroCtx.fill();
        heroCtx.globalAlpha = 1;
        
        particles.forEach(p2 => {
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
                heroCtx.beginPath();
                heroCtx.moveTo(p.x, p.y);
                heroCtx.lineTo(p2.x, p2.y);
                heroCtx.strokeStyle = p.color;
                heroCtx.globalAlpha = (1 - dist / 120) * 0.15;
                heroCtx.lineWidth = 0.5;
                heroCtx.stroke();
                heroCtx.globalAlpha = 1;
            }
        });
    });
    
    animationFrameId = requestAnimationFrame(animateHeroCanvas);
}

function initStatsAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroStats = document.getElementById("heroStats");
    if (heroStats) {
        observer.observe(heroStats);
    }
}

function animateStats() {
    const targets = [
        { el: statProjects, target: 24, suffix: "", duration: 1800 },
        { el: statUnits, target: 187, suffix: "", duration: 2000 },
        { el: statYield, target: 6.8, suffix: "%", duration: 2200 },
        { el: statClients, target: 342, suffix: "", duration: 1600 }
    ];
    
    targets.forEach(({ el, target, suffix, duration }) => {
        animateValue(el, 0, target, duration, suffix);
    });
}

function animateValue(element, start, end, duration, suffix = "") {
    const startTime = performance.now();
    const isFloat = end % 1 !== 0;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = start + (end - start) * eased;
        
        if (isFloat) {
            element.textContent = current.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(current).toLocaleString("he-IL") + suffix;
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = (isFloat ? end.toFixed(1) : end.toLocaleString("he-IL")) + suffix;
        }
    }
    
    requestAnimationFrame(update);
}

function renderProperties() {
    const filtered = getFilteredProperties();
    const toShow = filtered.slice(0, displayedPropertiesCount);
    
    propertiesGrid.innerHTML = "";
    
    toShow.forEach((prop, index) => {
        const card = createPropertyCard(prop);
        card.style.animationDelay = `${index * 80}ms`;
        propertiesGrid.appendChild(card);
    });
    
    loadMoreBtn.style.display = displayedPropertiesCount >= filtered.length ? "none" : "block";
    loadMoreBtn.textContent = `טען עוד נכסים (${filtered.length - displayedPropertiesCount} נותרו)`;
}

function getFilteredProperties() {
    const city = cityFilter.value;
    const maxPrice = parseInt(priceRange.value, 10);
    
    return propertiesData.filter(prop => {
        const cityMatch = city === "all" || prop.city === city;
        const priceMatch = prop.price <= maxPrice;
        return cityMatch && priceMatch;
    });
}

function createPropertyCard(prop) {
    const card = document.createElement("article");
    card.className = "property-card";
    card.setAttribute("role", "listitem");
    
    const formattedPrice = prop.price.toLocaleString("he-IL") + " ₪";
    const roomText = prop.rooms === 1 ? "חדר" : prop.rooms === 2 ? "חדרים" : "חדרים";
    const floorText = prop.floor === 0 ? "קומת קרקע" : `קומה ${prop.floor}`;
    
    card.innerHTML = `
        <div class="property-image" data-image="${prop.image}"></div>
        <span class="property-badge">${prop.badge}</span>
        <div class="property-info">
            <div class="property-location">${prop.location}</div>
            <h3 class="property-title">${prop.title}</h3>
            <div class="property-details">
                <span class="property-detail">${prop.rooms} ${roomText}</span>
                <span class="property-detail">${prop.area} מ״ר</span>
                <span class="property-detail">${floorText}</span>
            </div>
            <div class="property-price">${formattedPrice}</div>
            <button class="property-action" data-property-id="${prop.id}">פרטים נוספים</button>
        </div>
    `;
    
    card.querySelector(".property-action").addEventListener("click", () => showPropertyDetails(prop));
    return card;
}

function showPropertyDetails(prop) {
    const details = [
        `נכס: ${prop.title}`,
        `מיקום: ${prop.location}`,
        `מחיר: ${prop.price.toLocaleString("he-IL")} ₪`,
        `חדרים: ${prop.rooms}`,
        `שטח: ${prop.area} מ״ר`,
        `קומה: ${prop.floor === 0 ? "קרקע" : prop.floor}`,
        `סוג: ${prop.type}`
    ].join("\n");
    
    showToast(`פרטי הנכס:\n${details}`, "success");
}

function filterProperties() {
    displayedPropertiesCount = 3;
    renderProperties();
}

function updatePriceDisplay() {
    const value = parseInt(priceRange.value, 10);
    priceValue.textContent = value.toLocaleString("he-IL") + " ₪";
}

function loadMoreProperties() {
    const filtered = getFilteredProperties();
    const nextCount = Math.min(displayedPropertiesCount + 3, filtered.length);
    const newItems = filtered.slice(displayedPropertiesCount, nextCount);
    
    newItems.forEach((prop, index) => {
        const card = createPropertyCard(prop);
        card.style.animationDelay = `${index * 80}ms`;
        propertiesGrid.appendChild(card);
    });
    
    displayedPropertiesCount = nextCount;
    
    if (displayedPropertiesCount >= filtered.length) {
        loadMoreBtn.style.display = "none";
    } else {
        loadMoreBtn.textContent = `טען עוד נכסים (${filtered.length - displayedPropertiesCount} נותרו)`;
    }
}

function initFeatureIcons() {
    const icons = {
        iconExperience: "🏢",
        iconTransparency: "🔍",
        iconManagement: "🔧",
        iconReturns: "📈"
    };
    
    Object.entries(icons).forEach(([id, emoji]) => {
        const el = document.getElementById(id);
        if (el) {
            el.style.display = "flex";
            el.style.alignItems = "center";
            el.style.justifyContent = "center";
            el.style.fontSize = "1.8rem";
            el.textContent = emoji;
        }
    });
}

function validateName(value) {
    if (!value.trim()) return "שם מלא הוא שדה חובה";
    if (value.trim().length < 2) return "שם חייב להכיל לפחות 2 תווים";
    return null;
}

function validatePhone(value) {
    if (!value.trim()) return "טלפון הוא שדה חובה";
    const phoneRegex = /^0[0-9]{1,2}[-\s]?[0-9]{3,4}[-\s]?[0-9]{4}$/;
    if (!phoneRegex.test(value.replace(/\s/g, ""))) return "מספר טלפון לא תקין (דוגמה: 050-1234567)";
    return null;
}

function validateEmail(value) {
    if (!value.trim()) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "כתובת אימייל לא תקינה";
    return null;
}

function validateField(input, errorEl, validator) {
    const error = validator(input.value);
    if (error) {
        input.style.borderColor = "#e86c6c";
        errorEl.textContent = error;
        return false;
    } else {
        input.style.borderColor = "";
        errorEl.textContent = "";
        return true;
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const nameValid = validateField(contactName, nameError, validateName);
    const phoneValid = validateField(contactPhone, phoneError, validatePhone);
    const emailValid = validateField(contactEmail, emailError, validateEmail);
    
    if (!nameValid || !phoneValid || !emailValid) {
        showToast("אנא תקן את השגיאות בטופס", "error");
        return;
    }
    
    submitBtn.disabled = true;
    submitBtn.textContent = "שולח...";
    
    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "שלח פנייה";
        contactForm.reset();
        nameError.textContent = "";
        phoneError.textContent = "";
        emailError.textContent = "";
        contactName.style.borderColor = "";
        contactPhone.style.borderColor = "";
        contactEmail.style.borderColor = "";
        
        formStatus.textContent = "הפנייה נשלחה בהצלחה! נחזור אליך בהקדם.";
        formStatus.className = "form-status success";
        
        showToast("הפנייה התקבלה בהצלחה! ניצור קשר בקרוב.", "success");
    }, 1200);
}

function scrollToProperties() {
    const section = document.getElementById("propertiesSection");
    if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function handleSmoothScroll(event) {
    const href = this.getAttribute("href");
    if (href && href.startsWith("#")) {
        event.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            if (mainNav.classList.contains("open")) {
                mainNav.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        }
    }
}

function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add("removing");
        toast.addEventListener("animationend", () => toast.remove());
    }, 4000);
}

function handleResize() {
    if (heroCanvas) {
        resizeHeroCanvas();
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}