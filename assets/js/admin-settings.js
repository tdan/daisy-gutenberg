document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.getElementById("daisy_dark_mode_toggle");
    const container = document.getElementById("daisy_dark_theme_container");
    if (!toggle || !container) return;

    toggle.addEventListener("change", function () {
        container.style.display = this.checked ? "": "none";
    });
});
