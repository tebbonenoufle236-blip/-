// ========== 1) رسالة زر الاشتراك ==========
let subscribeBtn = document.getElementById("subscribeBtn");
let heroMessage = document.getElementById("heroMessage");

if (subscribeBtn && heroMessage) {
    subscribeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        heroMessage.textContent = "شكراً لاهتمامك! اختر خطتك أو املأ نموذج الاشتراك بالأسفل.";
        heroMessage.style.color = "#22c55e";
        heroMessage.style.fontWeight = "bold";

        setTimeout(function () {
            heroMessage.textContent = "";
        }, 4000);
    });
}

// ========== 2) إظهار / إخفاء المميزات ==========
let toggleBtn = document.getElementById("toggleFeatures");
let featuresSection = document.getElementById("features");

if (toggleBtn && featuresSection) {
    toggleBtn.addEventListener("click", function () {
        if (featuresSection.style.display === "none") {
            featuresSection.style.display = "block";
            toggleBtn.textContent = "إخفاء المميزات";
        } else {
            featuresSection.style.display = "none";
            toggleBtn.textContent = "إظهار المميزات";
        }
    });
}

// ========== 3) التحقق من النموذج ==========
let form = document.getElementById("subscribeForm");
let formMessage = document.getElementById("formMessage");

if (form && formMessage) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let plan = document.getElementById("plan").value;
        let agree = document.getElementById("agree").checked;

        if (name === "" || email === "") {
            formMessage.textContent = "من فضلك املأ الاسم والإيميل";
            formMessage.style.color = "red";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            formMessage.textContent = "الإيميل غير صحيح";
            formMessage.style.color = "red";
            return;
        }

        if (plan === "") {
            formMessage.textContent = "اختر خطة الاشتراك";
            formMessage.style.color = "red";
            return;
        }

        if (!agree) {
            formMessage.textContent = "يجب الموافقة على الشروط";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent = "تم استلام طلبك بنجاح يا " + name + " ✓";
        formMessage.style.color = "green";
        form.reset();

        setTimeout(function () {
            formMessage.textContent = "";
        }, 5000);
    });
}

// ========== 4) قائمة الجوال ==========
let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

    let links = document.querySelectorAll("#navLinks a");
    links.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
        });
    });
}

// ========== 5) تمرير ناعم ==========
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
        let targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;

        let target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// ========== 6) أزرار الخطط ==========
let planButtons = document.querySelectorAll(".price-card .btn");
let planSelect = document.getElementById("plan");
let subscribeSection = document.getElementById("subscribe");

if (planButtons.length > 0 && planSelect) {
    planButtons.forEach(function (btn, index) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();

            if (index === 0) planSelect.value = "basic";
            if (index === 1) planSelect.value = "pro";
            if (index === 2) planSelect.value = "advanced";

            if (subscribeSection) {
                subscribeSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

// ========== 7) تأثير النافبار عند التمرير ==========
let navbar = document.querySelector(".navbar");

if (navbar) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}