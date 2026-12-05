import { submitCommission } from "../../services/commissionApi.js";

const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_IMAGE_COUNT = 5;
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;

export const CommissionForm = () => {
    const form = document.createElement("form");
    form.classList.add("commission-form");
    form.noValidate = true;

    const formId = `commission-form-${Date.now()}`;
    const nameInput = document.createElement("input");
    nameInput.id = `${formId}-name`;
    nameInput.name = "name";
    nameInput.type = "text";
    nameInput.placeholder = "Your tag or name to go by";
    nameInput.autocomplete = "name";

    const contactInput = document.createElement("input");
    contactInput.id = `${formId}-contact`;
    contactInput.name = "contact";
    contactInput.type = "text";
    contactInput.placeholder = "Your Discord or Twitter";
    contactInput.autocomplete = "off";

    const detailInput = document.createElement("textarea");
    detailInput.id = `${formId}-details`;
    detailInput.name = "details";
    detailInput.placeholder = "Description of your commission";

    const referenceImage = document.createElement("input");
    referenceImage.id = `${formId}-images`;
    referenceImage.name = "image";
    referenceImage.type = "file";
    referenceImage.accept = ACCEPTED_IMAGE_TYPES.join(",");
    referenceImage.multiple = true;

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Submit";

    const nameLabel = document.createElement("label");
    nameLabel.htmlFor = nameInput.id;
    nameLabel.textContent = "Name or tag";

    const contactLabel = document.createElement("label");
    contactLabel.htmlFor = contactInput.id;
    contactLabel.textContent = "Contact";

    const detailLabel = document.createElement("label");
    detailLabel.htmlFor = detailInput.id;
    detailLabel.textContent = "Commission details";

    const referenceLabel = document.createElement("label");
    referenceLabel.htmlFor = referenceImage.id;
    referenceLabel.textContent = "Reference images";

    const imageGuidance = document.createElement("div");
    imageGuidance.textContent = "Optional. Add up to 5 PNG, JPEG, or WebP images, 5 MiB or smaller each.";
    imageGuidance.classList.add("form-guidance");

    const nameError = document.createElement("div");
    nameError.classList.add("error-message");
    nameError.id = `${formId}-name-error`;

    const contactError = document.createElement("div");
    contactError.classList.add("error-message");
    contactError.id = `${formId}-contact-error`;

    const imageError = document.createElement("div");
    imageError.classList.add("error-message");
    imageError.id = `${formId}-image-error`;

    const apiError = document.createElement("div");
    apiError.classList.add("error-message");
    apiError.setAttribute("role", "alert");
    form.prepend(apiError);

    const statusMessage = document.createElement("div");
    statusMessage.setAttribute("aria-live", "polite");
    statusMessage.classList.add("form-guidance");
    let isSubmitting = false;

    const SuccessMessage = () => {
        const success = document.createElement("div");
        success.textContent = "Your submission has been sent successfully!";
        success.classList.add("success-message");
        return success;
    };

    const setError = (element, input, message) => {
        element.textContent = message;
        input.setAttribute("aria-invalid", message ? "true" : "false");
    };

    const validateImages = () => {
        const files = Array.from(referenceImage.files || []);

        if (files.length > MAX_IMAGE_COUNT) {
            return `Please select no more than ${MAX_IMAGE_COUNT} images.`;
        }

        const invalidFile = files.find((file) => !ACCEPTED_IMAGE_TYPES.includes(file.type));
        if (invalidFile) {
            return "Images must be PNG, JPEG, or WebP files.";
        }

        if (files.some((file) => file.size > MAX_IMAGE_SIZE_BYTES)) {
            return "Each image must be 5 MiB or smaller.";
        }

        return "";
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (isSubmitting) {
            return;
        }

        apiError.textContent = "";
        statusMessage.textContent = "";

        const name = nameInput.value.trim();
        const contact = contactInput.value.trim();
        const files = Array.from(referenceImage.files || []);

        if (!name) {
            setError(nameError, nameInput, "Name is required.");
            nameInput.focus();
            return;
        }

        if (!contact) {
            setError(contactError, contactInput, "Contact information is required.");
            contactInput.focus();
            return;
        }

        const imageValidationError = validateImages();
        if (imageValidationError) {
            setError(imageError, referenceImage, imageValidationError);
            referenceImage.focus();
            return;
        }

        const formData = new FormData();

        formData.append("name", name);
        formData.append("contact", contact);
        formData.append("details", detailInput.value);

        files.forEach((file) => formData.append("image", file));

        isSubmitting = true;
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        statusMessage.textContent = "Sending your commission...";

        let result;
        try {
            result = await submitCommission(formData);
        } catch {
            result = {
                success: false,
                message: "The submission could not be completed. Please try again."
            };
        } finally {
            isSubmitting = false;
            submitButton.disabled = false;
            submitButton.textContent = "Submit";
        }

        if (!result.success) {
            apiError.textContent = result.message || "There was an error with your submission.";
            statusMessage.textContent = "Your information is still here. Please review the message and try again.";
            return;
        }
        form.parentElement.replaceChild(SuccessMessage(), form);
    });

    nameInput.addEventListener("input", () => {
        setError(nameError, nameInput, "");
        apiError.textContent = "";
    });

    contactInput.addEventListener("input", () => {
        setError(contactError, contactInput, "");
        apiError.textContent = "";
    });

    referenceImage.addEventListener("change", () => {
        setError(imageError, referenceImage, validateImages());
        apiError.textContent = "";
    });

    nameInput.setAttribute("aria-describedby", nameError.id);
    contactInput.setAttribute("aria-describedby", contactError.id);
    referenceImage.setAttribute("aria-describedby", `${formId}-image-guidance ${imageError.id}`);
    imageGuidance.id = `${formId}-image-guidance`;

    form.append(
        nameLabel, nameInput, nameError,
        contactLabel, contactInput, contactError,
        detailLabel, detailInput,
        referenceLabel, referenceImage, imageGuidance, imageError,
        statusMessage, submitButton
    );

    return form;
}
