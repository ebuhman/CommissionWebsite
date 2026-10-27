export const NavBar = (onNavigate) => {
    const nav = document.createElement("nav");
    nav.classList.add("site-nav");

    const homePage = document.createElement("button");
    homePage.textContent = "Home";
    homePage.addEventListener("click", () => {
        window.history.pushState({}, "", "/");
        onNavigate();
    });

    const aboutPage = document.createElement("button");
    aboutPage.textContent = "About";
    aboutPage.addEventListener("click", () => {
        window.history.pushState({}, "", "/about");
        onNavigate();
    });

    const commissionPage = document.createElement("button");
    commissionPage.textContent = "Commission Me";
    commissionPage.addEventListener("click", () => {
        window.history.pushState({}, "", "/commissions");
        onNavigate();
    });

    const ToSPage = document.createElement("button");
    ToSPage.textContent = "Terms of Service";
    ToSPage.addEventListener("click", () => {
        window.history.pushState({}, "", "/tos");
        onNavigate();
    });
    
    nav.append(homePage, aboutPage, commissionPage, ToSPage);
    return nav;
}