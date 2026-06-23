document.addEventListener("DOMContentLoaded", () => {
    // Render lucide icons
    lucide.createIcons();

    // Set dynamic current year for copyright
    const currentYearSpan = document.getElementById("current-year");
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // DOM Elements
    const body = document.body;
    const themeToggleBtn = document.getElementById("theme-toggle");

    const feedbackForm = document.getElementById("feedback-form");
    const web3FormsKeyHidden = document.getElementById("web3forms-access-key");
    const btnSubmit = document.getElementById("btn-submit");
    const submitSpinner = document.getElementById("submit-spinner");
    const btnClear = document.getElementById("btn-clear");

    // Contact Permission Radios and Phone container
    const contactRadios = document.getElementsByName("contact agreement");
    const phoneFieldContainer = document.getElementById("phone-field-container");
    const phoneInput = document.getElementById("usr-phone");

    // Validation Inputs
    const fieldsToValidate = [
        { id: "pub-title", errorId: "pub-title-error", required: true },
        { id: "pub-number", errorId: "pub-number-error", required: true },
        { id: "usr-name", errorId: "usr-name-error", required: true },
        { id: "usr-company", errorId: "usr-company-error", required: true },
        { id: "usr-country", errorId: "usr-country-error", required: true },
        { id: "usr-email", errorId: "usr-email-error", required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
        { id: "usr-phone", errorId: "usr-phone-error", required: false } // Required condition updated dynamically
    ];

    // ==========================================
    // 1. Theme Configuration (Dark / Light Mode)
    // ==========================================
    const initTheme = () => {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme) {
            body.setAttribute("data-theme", savedTheme);
        } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            body.setAttribute("data-theme", "dark");
        } else {
            body.setAttribute("data-theme", "light");
        }
    };

    const toggleTheme = () => {
        const currentTheme = body.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        body.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    };

    themeToggleBtn.addEventListener("click", toggleTheme);
    initTheme();

    // ==========================================
    // 2. Access Key Configuration (Web3Forms)
    // ==========================================
    const getAccessKey = () => {
        // Read key from config.js
        if (typeof CONFIG !== "undefined" && CONFIG.WEB3FORMS_ACCESS_KEY && CONFIG.WEB3FORMS_ACCESS_KEY.trim() !== "") {
            return CONFIG.WEB3FORMS_ACCESS_KEY.trim();
        }
        return "";
    };

    // ==========================================
    // 3. Dynamic Field Control (Contact & Phone)
    // ==========================================
    const evaluateContactPermission = () => {
        let selectedVal = "No";
        for (const radio of contactRadios) {
            if (radio.checked) {
                selectedVal = radio.value;
                break;
            }
        }

        const phoneConfig = fieldsToValidate.find(f => f.id === "usr-phone");

        if (selectedVal === "Call") {
            phoneFieldContainer.classList.add("show");
            phoneInput.setAttribute("required", "required");
            phoneConfig.required = true;
        } else {
            phoneFieldContainer.classList.remove("show");
            phoneInput.removeAttribute("required");
            phoneConfig.required = false;
            // Clean up error state if field is hidden
            const parent = phoneInput.closest(".floating-label-group");
            if (parent) parent.classList.remove("error");
        }
    };

    for (const radio of contactRadios) {
        radio.addEventListener("change", evaluateContactPermission);
    }

    // ==========================================
    // 4. Form Validation Logic
    // ==========================================
    const validateField = (config) => {
        const input = document.getElementById(config.id);
        if (!input) return true;
        
        const parent = input.closest(".floating-label-group");
        let isValid = true;
        const val = input.value.trim();

        if (config.required && val === "") {
            isValid = false;
        } else if (val !== "" && config.pattern && !config.pattern.test(val)) {
            isValid = false;
        }

        if (!isValid) {
            if (parent) parent.classList.add("error");
        } else {
            if (parent) parent.classList.remove("error");
        }

        return isValid;
    };

    // Add live blur event validation for smoother UX
    fieldsToValidate.forEach(config => {
        const input = document.getElementById(config.id);
        if (input) {
            input.addEventListener("blur", () => {
                validateField(config);
            });
            input.addEventListener("input", () => {
                const parent = input.closest(".floating-label-group");
                if (parent && parent.classList.contains("error")) {
                    validateField(config);
                }
            });
        }
    });

    const validateForm = () => {
        let isFormValid = true;
        fieldsToValidate.forEach(config => {
            // Re-check requirements (e.g. Phone could have changed)
            if (config.id === "usr-phone") {
                config.required = phoneInput.hasAttribute("required");
            }
            const isFieldValid = validateField(config);
            if (!isFieldValid) {
                isFormValid = false;
            }
        });
        return isFormValid;
    };

    // ==========================================
    // 5. Toast System Notification
    // ==========================================
    const showToast = (message, type = "info") => {
        const container = document.getElementById("toast-container");
        const toast = document.createElement("div");
        toast.className = `toast ${type}`;

        let iconName = "info";
        if (type === "success") iconName = "check-circle";
        if (type === "error") iconName = "alert-circle";
        if (type === "warning") iconName = "alert-triangle";

        toast.innerHTML = `
            <i data-lucide="${iconName}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);
        lucide.createIcons();

        // Auto remove toast
        setTimeout(() => {
            toast.style.animation = "toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards";
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    };

    // ==========================================
    // 6. Form Submission Handling
    // ==========================================
    feedbackForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const useCustomBackend = typeof CONFIG !== "undefined" && CONFIG.USE_CUSTOM_BACKEND;
        const key = getAccessKey();

        // 1. Check Access Key (Web3Forms only)
        if (!useCustomBackend && !key) {
            showToast("System Error: Email Transmission API Key is not configured. Please contact the administrator.", "error");
            return;
        }

        // 2. Validate Form
        if (!validateForm()) {
            showToast("Please fill in all required fields correctly.", "error");
            // Scroll to the first error
            const firstError = document.querySelector(".floating-label-group.error");
            if (firstError) {
                firstError.scrollIntoView({ behavior: "smooth", block: "center" });
            }
            return;
        }

        // 3. Prepare payload and submit
        btnSubmit.disabled = true;
        submitSpinner.style.display = "block";
        
        // Grab form data
        const formData = new FormData(feedbackForm);
        
        // Process checkboxes explicitly so they always appear in the email (even if unchecked)
        const checkboxes = [
            "Technical Data", "Illustration", "Feature",
            "Example", "Guideline", "Link/Navigation",
            "Explanation", "Definition", "Other"
        ];
        checkboxes.forEach(name => {
            const element = document.getElementsByName(name)[0];
            if (element) {
                // If checked, send "Yes (Checked)", otherwise "No (Unchecked)"
                formData.set(name, element.checked ? "Yes (Checked)" : "No");
            }
        });

        // Ensure Severity is explicitly populated
        let severityValue = "None Selected";
        const severityRadios = document.getElementsByName("Severity");
        for (const radio of severityRadios) {
            if (radio.checked) {
                severityValue = radio.value;
                break;
            }
        }
        formData.set("Severity", severityValue);

        // Ensure Contact Agreement display format
        let contactAgreementVal = "No";
        for (const radio of contactRadios) {
            if (radio.checked) {
                contactAgreementVal = radio.value;
                break;
            }
        }
        formData.set("contact agreement", contactAgreementVal);

        try {
            let response;
            
            if (useCustomBackend) {
                // Submit as JSON to custom backend server
                const payload = {};
                formData.forEach((value, k) => {
                    payload[k] = value;
                });
                
                response = await fetch(CONFIG.BACKEND_API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                });
            } else {
                // Submit as FormData to Web3Forms
                formData.set("access_key", key);
                response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });
            }

            const data = await response.json();

            // Web3Forms returns { success: true }, custom backend should do the same
            if (data.success) {
                showToast("Feedback submitted successfully! Thank you.", "success");
                feedbackForm.reset();
                evaluateContactPermission(); // Reset phone view states
                // Clear validation error classes if any
                document.querySelectorAll(".floating-label-group").forEach(el => el.classList.remove("error"));
            } else {
                showToast(data.message || "Failed to submit feedback. Please try again.", "error");
            }
        } catch (error) {
            console.error("Submission Error:", error);
            showToast("An error occurred while transmitting your feedback. Please check connection.", "error");
        } finally {
            btnSubmit.disabled = false;
            submitSpinner.style.display = "none";
        }
    });

    // ==========================================
    // 7. Clear Form Control
    // ==========================================
    btnClear.addEventListener("click", () => {
        // Confirmation is not strictly required but we can clear directly
        feedbackForm.reset();
        
        // Remove error classes
        document.querySelectorAll(".floating-label-group").forEach(el => {
            el.classList.remove("error");
        });
        
        // Evaluate fields
        evaluateContactPermission();
        showToast("Form cleared.", "info");
    });
});
