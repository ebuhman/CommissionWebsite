import { GalleryGrid } from "../js/components/GalleryGrid.js";
import { PolaroidCard } from "../js/components/Card.js";
import { paginateGalleryGrid } from "../js/components/GalleryPagination.js";
import { attachGalleryModal } from "../js/components/GalleryModal.js";

export const GalleryPage = () => {
    const page = document.createElement("div");
    page.classList.add("page");

    const heading = document.createElement("h1");
    heading.textContent = "Gallery";
    heading.classList.add("page-heading");

    const polaroidWrapper = document.createElement("div");
    polaroidWrapper.classList.add("polaroid-wrapper");
    const polaroidHeader = document.createElement("h2");
    polaroidHeader.textContent = "Best Works"

    const featured1 = PolaroidCard("/client/assets/images/Major3/Material.png", "All-Stars Mercy");
    featured1.classList.add("polaroid-top");
    const featured2 = PolaroidCard("/client/assets/images/Major3/SummerUnika.png", "Summer Unika");
    featured2.classList.add("polaroid-middle");
    const featured3 = PolaroidCard("/client/assets/images/Major3/XRDElphelt.png", "XRD Elphelt");
    featured3.classList.add("polaroid-bottom");

    polaroidWrapper.append(polaroidHeader, featured1, featured2, featured3);

    const galleryWrapper = document.createElement("div");
    galleryWrapper.classList.add("gallery-wrapper");

    const minorHeading = document.createElement("h2");
    minorHeading.textContent = "Other Memorable Projects";
    
    const gallery = GalleryGrid();
    galleryWrapper.append(minorHeading, gallery);
    paginateGalleryGrid(gallery);
    attachGalleryModal(gallery);

    page.append(heading, polaroidWrapper, galleryWrapper);
    return page;
}
