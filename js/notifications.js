/* =========================================================
   AURELIA ESTATES
   PREMIUM NOTIFICATION CENTER
   FILE: notifications.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. CONFIGURATION
    ===================================================== */

    const CONFIG = {
        duration: 4000,
        maximumNotifications: 5
    };

    let notificationCount = 0;

    /* =====================================================
       02. CREATE NOTIFICATION CONTAINER
    ===================================================== */

    let container = document.querySelector(
        "#notificationContainer"
    );

    if (!container) {

        container = document.createElement("div");

        container.id = "notificationContainer";
        container.className = "notification-container";

        container.setAttribute("aria-live", "polite");
        container.setAttribute("aria-atomic", "false");

        document.body.appendChild(container);

    }

    /* =====================================================
       03. NOTIFICATION ICONS
    ===================================================== */

    const icons = {
        success: "✓",
        error: "!",
        warning: "⚠",
        info: "i"
    };

    /* =====================================================
       04. SHOW NOTIFICATION
    ===================================================== */

    function show(message, type = "info", duration = CONFIG.duration) {

        if (!message) return null;

        const allowedTypes = [
            "success",
            "error",
            "warning",
            "info"
        ];

        if (!allowedTypes.includes(type)) {
            type = "info";
        }

        while (
            container.children.length >=
            CONFIG.maximumNotifications
        ) {

            container.firstElementChild.remove();

        }

        const notification = document.createElement("div");

        notification.className =
            `notification notification-${type}`;

        notification.setAttribute("role", "status");

        const icon = document.createElement("span");

        icon.className = "notification-icon";
        icon.textContent = icons[type];

        const content = document.createElement("div");

        content.className = "notification-content";

        const messageElement = document.createElement("p");

        messageElement.className = "notification-message";
        messageElement.textContent = message;

        const closeButton = document.createElement("button");

        closeButton.type = "button";
        closeButton.className = "notification-close";
        closeButton.setAttribute("aria-label", "Dismiss notification");
        closeButton.textContent = "×";

        content.appendChild(messageElement);

        notification.appendChild(icon);
        notification.appendChild(content);
        notification.appendChild(closeButton);

        container.appendChild(notification);

        notificationCount++;

        requestAnimationFrame(() => {
            notification.classList.add("show");
        });

        let timer = null;

        function dismiss() {

            if (timer) {
                clearTimeout(timer);
            }

            notification.classList.remove("show");
            notification.classList.add("hide");

            notification.addEventListener(
                "transitionend",
                () => notification.remove(),
                { once: true }
            );

            setTimeout(() => {
                notification.remove();
            }, 500);

        }

        closeButton.addEventListener("click", dismiss);

        if (duration > 0) {
            timer = setTimeout(dismiss, duration);
        }

        return {
            element: notification,
            dismiss
        };

    }

    /* =====================================================
       05. NOTIFICATION SHORTCUTS
    ===================================================== */

    function success(message, duration) {
        return show(message, "success", duration);
    }

    function error(message, duration) {
        return show(message, "error", duration);
    }

    function warning(message, duration) {
        return show(message, "warning", duration);
    }

    function info(message, duration) {
        return show(message, "info", duration);
    }

    /* =====================================================
       06. CLEAR ALL NOTIFICATIONS
    ===================================================== */

    function clearAll() {

        container.querySelectorAll(
            ".notification"
        ).forEach(notification => {

            notification.remove();

        });

    }

    /* =====================================================
       07. GLOBAL NOTIFICATION API
    ===================================================== */

    window.AureliaNotifications = {

        show,

        success,

        error,

        warning,

        info,

        clearAll,

        getCount: () => notificationCount

    };

    /* =====================================================
       08. CUSTOM NOTIFICATION EVENTS
    ===================================================== */

    document.addEventListener(
        "aurelia:notify",
        event => {

            const detail = event.detail || {};

            show(
                detail.message,
                detail.type || "info",
                detail.duration || CONFIG.duration
            );

        }
    );

});