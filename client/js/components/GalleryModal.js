const MODAL_MARKER = "galleryModalAttached";
const MODAL_ID = "gallery-image-modal";

const getModal = () => {
    let modal = document.getElementById(MODAL_ID);
    if (modal) {
        return modal;
    }

    modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.className = "gallery-modal";
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
        <div class="gallery-modal__backdrop" data-gallery-modal-close></div>
        <div class="gallery-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="gallery-modal-title" tabindex="-1">
            <h2 class="gallery-modal__title" id="gallery-modal-title">Gallery image preview</h2>
            <button class="gallery-modal__close" type="button" aria-label="Close gallery image">&times;</button>
            <img class="gallery-modal__image" alt="">
        </div>
    `;

    document.body.appendChild(modal);

    const close = () => {
        const trigger = modal._trigger;
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
        modal._trigger = null;
        trigger?.focus();
    };

    modal.querySelector(".gallery-modal__close").addEventListener("click", close);
    modal.addEventListener("click", event => {
        if (event.target === modal || event.target.matches("[data-gallery-modal-close]")) {
            close();
        }
    });
    modal.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            event.preventDefault();
            close();
        }
    });

    modal._close = close;
    return modal;
};

const openModal = image => {
    const modal = getModal();
    const dialog = modal.querySelector(".gallery-modal__dialog");
    const modalImage = modal.querySelector(".gallery-modal__image");

    modalImage.src = image.dataset.fullSrc || image.currentSrc || image.src;
    modalImage.alt = image.alt || "Gallery image";
    modal._trigger = image;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    modal.querySelector(".gallery-modal__close").focus();
    dialog.scrollTop = 0;
};

export const attachGalleryModal = galleryGrid => {
    if (!galleryGrid || galleryGrid.dataset[MODAL_MARKER] === "true") {
        return;
    }

    galleryGrid.dataset[MODAL_MARKER] = "true";
    galleryGrid.addEventListener("click", event => {
        const image = event.target.closest("img");
        if (image && galleryGrid.contains(image)) {
            openModal(image);
        }
    });

    galleryGrid.addEventListener("keydown", event => {
        const image = event.target.closest("img");
        if (image && galleryGrid.contains(image) && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            openModal(image);
        }
    });

    galleryGrid.querySelectorAll("img").forEach(image => {
        image.classList.add("gallery-modal__trigger");
        image.tabIndex = 0;
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", image.alt || "Open gallery image");
    });
};
