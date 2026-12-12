const themeButton = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "Light Mode";
    themeButton.setAttribute("aria-pressed", "true");
}

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeButton.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "Dark Mode";
        localStorage.setItem("theme", "light");
    }

    themeButton.setAttribute("aria-pressed", isDark);
});

// Update hash as user scrolls
let t;
window.addEventListener('scroll', () => {
  clearTimeout(t);
  t = setTimeout(() => {
    const els = document.querySelectorAll('[id]');
    let current = '';
    els.forEach(el => {
      if (el.getBoundingClientRect().top <= 100) current = el.id;
    });
    if (current && location.hash !== `#${current}`) {
      history.replaceState(null, '', `#${current}`);
    }
  }, 100);
});

// Restore position on load
window.addEventListener('load', () => {
  const hash = location.hash.slice(1);
  if (hash) {
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView();
  }
});