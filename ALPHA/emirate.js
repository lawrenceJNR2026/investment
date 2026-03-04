// ======================================
// EMIRATE INVESTMENT - MASTER JAVASCRIPT
// ======================================


// =============================
// 1. MOBILE NAVIGATION
// =============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// =============================
// 2. ACTIVE NAVIGATION LINK
// =============================

const currentPage = window.location.pathname.split("/").pop();
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});


// =============================
// 3. SMOOTH SCROLL
// =============================

document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// =============================
// 4. CONTACT FORM HANDLER
// =============================

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("✅ Message sent successfully! Emirate team will contact you soon.");

        contactForm.reset();
    });
}


// =============================
// 5. INVESTMENT FORM VALIDATION
// =============================

const investForm = document.querySelector(".invest-form form");

if (investForm) {
    investForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const amountInput = investForm.querySelector("input[type='number']");
        const amount = parseFloat(amountInput.value);

        if (!amount || amount < 100) {
            alert("⚠ Minimum investment is $100");
            return;
        }

        alert("✅ Investment submitted successfully!");
        investForm.reset();
    });
}


// =============================
// 6. LIVE PROFIT CALCULATOR
// =============================

const planSelect = document.getElementById("plan");
const amountInput = document.getElementById("amount");
const profitDisplay = document.getElementById("profit");
const totalDisplay = document.getElementById("total");

function calculateProfit() {

    if (!planSelect || !amountInput) return;

    const roi = parseFloat(planSelect.value);
    const amount = parseFloat(amountInput.value);

    if (!roi || !amount) {
        if (profitDisplay) profitDisplay.textContent = "$0.00";
        if (totalDisplay) totalDisplay.textContent = "$0.00";
        return;
    }

    const profit = amount * roi;
    const total = amount + profit;

    if (profitDisplay) profitDisplay.textContent = "$" + profit.toFixed(2);
    if (totalDisplay) totalDisplay.textContent = "$" + total.toFixed(2);
}

if (planSelect && amountInput) {
    planSelect.addEventListener("change", calculateProfit);
    amountInput.addEventListener("input", calculateProfit);
}


// =============================
// 7. ANIMATED COUNTER (for stats)
// =============================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };

    updateCounter();
});


// =============================
// 8. SCROLL REVEAL ANIMATION
// =============================

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealOnScroll);


// =============================
// 9. BACK TO TOP BUTTON
// =============================

const backToTop = document.createElement("button");
backToTop.innerText = "↑";
backToTop.classList.add("back-to-top");
document.body.appendChild(backToTop);

backToTop.style.display = "none";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =============================
// 10. PAGE LOAD EFFECT
// =============================

window.addEventListener("load", () => {
    console.log("🚀 Emirate Investment Platform Loaded Successfully");
});