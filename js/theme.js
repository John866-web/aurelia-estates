/* =========================================================
   AURELIA ESTATES
   ADVANCED THEME MANAGEMENT
   FILE: theme.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. ELEMENTS
    ===================================================== */

    const themeToggle = document.querySelector(
        ".theme-toggle"
    );

    const themeIcon = themeToggle
        ? themeToggle.querySelector("i, svg, .theme-icon")
        : null;

    const root = document.documentElement;

    const THEME_KEY = "aurelia-estates-theme";

    /* =====================================================
       02. GET SAVED THEME
    ===================================================== */

    function getSavedTheme() {

        try {

            return localStorage.getItem(THEME_KEY);

        } catch (error) {

            return null;

        }

    }

    /* =====================================================
       03. DETECT SYSTEM THEME
    ===================================================== */

    function getSystemTheme() {

        return window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches ? "dark" : "light";

    }

    /* =====================================================
       04. UPDATE THEME ICON
    ===================================================== */

    function updateIcon(theme) {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector(
            ".theme-icon"
        );

        if (icon) {

            icon.classList.toggle(
                "icon-moon",
                theme === "light"
            );

            icon.classList.toggle(
                "icon-sun",
                theme === "dark"
            );

        }

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "aria-pressed",
            String(theme === "dark")
        );

    }

    /* =====================================================
       05. APPLY THEME
    ===================================================== */

    function applyTheme(theme, save = true) {

        if (!["light", "dark"].includes(theme)) {
            theme = "light";
        }

        root.setAttribute("data-theme", theme);

        root.classList.toggle(
            "dark-mode",
            theme === "dark"
        );

        document.body.classList.toggle(
            "dark-mode",
            theme === "dark"
        );

        updateIcon(theme);

        if (save) {

            try {

                localStorage.setItem(
                    THEME_KEY,
                    theme
                );

            } catch (error) {

                // Theme remains active for this session.

            }

        }

        document.dispatchEvent(
            new CustomEvent("aurelia:theme-change", {
                detail: { theme }
            })
        );

    }

    /* =====================================================
       06. INITIALIZE THEME
    ===================================================== */

    const savedTheme = getSavedTheme();

    const initialTheme =
        savedTheme || getSystemTheme();

    applyTheme(initialTheme, Boolean(savedTheme));

    /* =====================================================
       07. THEME TOGGLE
    ===================================================== */

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const currentTheme =
                root.getAttribute("data-theme") || "light";

            const nextTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(nextTheme);

        });

    }

    /* =====================================================
       08. SYSTEM THEME CHANGE
    ===================================================== */

    const systemThemeQuery = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    systemThemeQuery.addEventListener("change", event => {

        if (!getSavedTheme()) {

            applyTheme(
                event.matches ? "dark" : "light",
                false
            );

        }

    });

    /* =====================================================
       09. PUBLIC THEME API
    ===================================================== */

    window.AureliaTheme = {

        set: applyTheme,

        toggle: () => {

            const currentTheme =
                root.getAttribute("data-theme") || "light";

            applyTheme(
                currentTheme === "dark" ? "light" : "dark"
            );

        },

        get: () => {

            return root.getAttribute("data-theme") || "light";

        }

    };

});