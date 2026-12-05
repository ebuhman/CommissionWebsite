import { submitCommission } from "../services/commissionApi.js";

const acceptedTypes = new Set(["image/png", "image/jpeg", "image/webp"]);
const maxImageSizeBytes = 5 * 1024 * 1024;
const form = document.getElementById("commission-form");

if (form) {
    const name = form.elements.name;
    const contact = form.elements.contact;
    const details = form.elements.details;
    const images = form.elements.image;
    const submit = form.querySelector("button[type=submit]");
    const apiError = document.getElementById("api-error");
    const nameError = document.getElementById("name-error");
    const contactError = document.getElementById("contact-error");
    const imageError = document.getElementById("image-error");
    const status = document.getElementById("form-status");
    let submitting = false;

    const setError = (element, input, message) => {
        element.textContent = message;
        input.setAttribute("aria-invalid", message ? "true" : "false");
    };

    const validateImages = () => {
        const files = Array.from(images.files || []);
        if (files.length > 5) return "Please select no more than 5 images.";
        if (files.some((file) => !acceptedTypes.has(file.type))) return "Images must be PNG, JPEG, or WebP files.";
        if (files.some((file) => file.size > maxImageSizeBytes)) return "Each image must be 5 MiB or smaller.";
        return "";
    };

    images.addEventListener("change", () => setError(imageError, images, validateImages()));
    name.addEventListener("input", () => setError(nameError, name, ""));
    contact.addEventListener("input", () => setError(contactError, contact, ""));

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (submitting) return;
        apiError.textContent = "";
        status.textContent = "";

        const trimmedName = name.value.trim();
        const trimmedContact = contact.value.trim();
        if (!trimmedName) { setError(nameError, name, "Name is required."); name.focus(); return; }
        if (!trimmedContact) { setError(contactError, contact, "Contact information is required."); contact.focus(); return; }
        const imageMessage = validateImages();
        if (imageMessage) { setError(imageError, images, imageMessage); images.focus(); return; }

        const data = new FormData();
        data.append("name", trimmedName);
        data.append("contact", trimmedContact);
        data.append("details", details.value);
        Array.from(images.files || []).forEach((file) => data.append("image", file));

        submitting = true;
        submit.disabled = true;
        submit.textContent = "Sending...";
        status.textContent = "Sending your commission...";
        try {
            const result = await submitCommission(data);
            if (!result.success) {
                apiError.textContent = result.message || "There was an error with your submission.";
                status.textContent = "Your information is still here. Please review the message and try again.";
                return;
            }
            form.replaceWith(Object.assign(document.createElement("div"), {
                className: "success-message",
                textContent: "Your submission has been sent successfully!"
            }));
        } catch {
            apiError.textContent = "The submission could not be completed. Please try again.";
        } finally {
            submitting = false;
            submit.disabled = false;
            submit.textContent = "Submit";
        }
    });
}
