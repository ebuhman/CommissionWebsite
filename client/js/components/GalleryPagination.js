const DEFAULT_PAGE_SIZE = 20;

export const paginateGalleryGrid = (galleryGrid, pageSize = DEFAULT_PAGE_SIZE) => {
    const items = Array.from(galleryGrid.children);
    const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
    let currentPage = 1;

    const pagination = document.createElement("nav");
    pagination.className = "gallery-pagination";
    pagination.setAttribute("aria-label", "Gallery pages");

    const previousButton = document.createElement("button");
    previousButton.className = "gallery-pagination__button";
    previousButton.type = "button";
    previousButton.textContent = "Previous";
    previousButton.setAttribute("aria-label", "Show previous gallery page");

    const status = document.createElement("span");
    status.className = "gallery-pagination__status";
    status.setAttribute("aria-live", "polite");

    const nextButton = document.createElement("button");
    nextButton.className = "gallery-pagination__button";
    nextButton.type = "button";
    nextButton.textContent = "Next";
    nextButton.setAttribute("aria-label", "Show next gallery page");

    const renderPage = () => {
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;

        items.forEach((item, index) => {
            item.hidden = index < start || index >= end;
        });

        previousButton.disabled = currentPage === 1;
        nextButton.disabled = currentPage === pageCount;
        status.textContent = `Page ${currentPage} of ${pageCount}`;
    };

    previousButton.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage -= 1;
            renderPage();
        }
    });

    nextButton.addEventListener("click", () => {
        if (currentPage < pageCount) {
            currentPage += 1;
            renderPage();
        }
    });

    pagination.append(previousButton, status, nextButton);
    galleryGrid.after(pagination);
    renderPage();

    return pagination;
};
