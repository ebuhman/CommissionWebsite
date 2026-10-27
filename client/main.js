import { AboutPage } from './pages/about.js'
import { CommissionPage } from './pages/commissions.js';
import { GalleryPage } from './pages/gallery.js';
import { TermsOfService } from './pages/TOS.js';
import { NavBar } from './js/components/NavBar.js';

const navRoot = document.getElementById("nav-root");
const pageRoot = document.getElementById("page-root");

const pages = {
    gallery: GalleryPage,
    about: AboutPage,
    commissions: CommissionPage,
    tos: TermsOfService
};

const getPageFromURL = () => {
    const path = window.location.pathname;
    return path === "/" ? "gallery" : path.slice(1);
}

const renderPageFromURL = () => {
    const pageName = getPageFromURL();
    const Page = pages[pageName] || pages.gallery;

    pageRoot.innerHTML = "";
    pageRoot.appendChild(Page());
};

window.addEventListener("popstate", () => {
    renderPageFromURL();
});

const nav = NavBar(renderPageFromURL);
navRoot.appendChild(nav);

renderPageFromURL(); // Initial Page Render