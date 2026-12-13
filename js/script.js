// Safe localStorage helpers (idk yt tutorial said it helpd with cached images & data)
function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
    }
}

// Dark mode toggle
const themeButton = document.getElementById("theme-toggle");

function setTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

const savedTheme = readStorage("theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

setTheme(savedTheme ? savedTheme === "dark" : prefersDark);

themeButton.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark-mode");
    setTheme(isDark);
    writeStorage("theme", isDark ? "dark" : "light");
});

//Mobile nav hide on scroll down, show on scroll up, and always visible when on the home. 
const nav = document.querySelector("nav");
const homeSection = document.getElementById("home");
const mobileQuery = window.matchMedia("(max-width: 768px)");
const SCROLL_THRESHOLD = 5;
let lastScrollY = window.scrollY;
let navTicking = false;

function updateNav() {
    navTicking = false;
    const currentY = window.scrollY;

    if (!mobileQuery.matches) {
        nav.classList.remove("nav-hidden");
        lastScrollY = currentY;
        return;
    }

    const delta = currentY - lastScrollY;
    if (Math.abs(delta) < SCROLL_THRESHOLD) {
        return;
    }

    const inHome = homeSection.getBoundingClientRect().bottom > nav.offsetHeight;

    if (inHome || delta < 0) {
        nav.classList.remove("nav-hidden");
    } else {
        nav.classList.add("nav-hidden");
    }

    lastScrollY = currentY;
}

window.addEventListener("scroll", function () {
    if (!navTicking) {
        navTicking = true;
        window.requestAnimationFrame(updateNav);
    }
}, { passive: true });

// Reset when the screen size changes
mobileQuery.addEventListener("change", function () {
    nav.classList.remove("nav-hidden");
    lastScrollY = window.scrollY;
});

// Update hash and active nav link as the user scrolls
const trackedSections = document.querySelectorAll(".park-home[id], .park-section[id]");
const navAnchors = document.querySelectorAll("#nav-links a");
let scrollTimer;

window.addEventListener("scroll", function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
        let current = "";

        trackedSections.forEach(function (section) {
            if (section.getBoundingClientRect().top <= 100) {
                current = section.id;
            }
        });

        if (!current) {
            return;
        }

        navAnchors.forEach(function (link) {
            if (link.getAttribute("href") === "#" + current) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        if (location.hash !== "#" + current) {
            history.replaceState(null, "", "#" + current);
        }
    }, 100);
});

// Restores position on reload
window.addEventListener("load", function () {
    const hash = location.hash.slice(1);
    if (hash) {
        const target = document.getElementById(hash);
        if (target) {
            target.scrollIntoView();
        }
    }
});