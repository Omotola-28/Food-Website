const darkModeBtn = document.getElementById("dark-mode-toggle");

// Load the saved appearance preference.
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (darkModeBtn) darkModeBtn.textContent = "☀️ Light Mode";
}

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", (event) => {
        event.preventDefault();
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        darkModeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
}
