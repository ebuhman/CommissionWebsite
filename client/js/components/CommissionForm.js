import { submitCommission } from "../../services/commissionApi.js";

export const CommissionForm = () => {
    const form = document.createElement("form");
    form.classList.add("commission-form");

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Your tag or name to go by";

    const contactInput = document.createElement("input");
    contactInput.type = "text";
    contactInput.placeholder = "Your Discord or Twitter";

    const detailInput = document.createElement("textarea");
    detailInput.placeholder = "Description of your commission";

    const referenceImage = document.createElement("input");
    referenceImage.type = "file"; // Allows uploads
    referenceImage.accept = "image/*" // Restricts to images

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Submit";

    const nameError = document.createElement("div");
    nameError.classList.add("error-message");

    const contactError = document.createElement("div");
    contactError.classList.add("error-message");

    const apiError = document.createElement("div");
    apiError.classList.add("error-message")
    form.prepend(apiError);

    const SuccessMessage = () => { // Component for success message
        const success = document.createElement("div");
        success.textContent = "Your submission has been sent successfully!";
        success.classList.add("success-message");
        return success;
    };

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        
        apiError.textContent = "";

        const name = nameInput.value.trim();
        const contact = contactInput.value.trim();
        const file = referenceImage.files[0];

        if (!name) {
            nameError.textContent = "Name is required";
            return;
        }

        if (!contact) {
            contactError.textContent = "Contact information is required";
            return;
        }

        const formData = new FormData();

        formData.append("name", name);
        formData.append("contact", contact);
        formData.append("details", detailInput.value);

        if (file) {
            formData.append("image", file);
        }

        const result = await submitCommission(formData)
        
        if (!result.success) {
            apiError.textContent = "There was an error with your submission.";
            return;
        }
        form.parentElement.replaceChild(SuccessMessage(), form);
    });

    nameInput.addEventListener("input", () => {
        nameError.textContent = "";
        apiError.textContent = "";
    });

    contactInput.addEventListener("input", () => {
        contactError.textContent = "";
        apiError.textContent = "";
    });

    form.append(
        nameInput, nameError,
        contactInput, contactError,
        detailInput, referenceImage,
        submitButton
    );

    return form;
}