import { galleryData } from "../../data/galleryData.js";

export const GalleryGrid = () => {
    const galleryGrid = document.createElement("div");
    galleryGrid.classList.add("gallery-grid");
    galleryData.forEach(item => { // Creates a card for every object in my galleryData file
        const imageGallery = document.createElement("img");
        imageGallery.src = item.src.replace("/client/assets/", "/assets/");
        galleryGrid.appendChild(imageGallery);
    });
    return galleryGrid;
}
