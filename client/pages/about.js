import { PolaroidCard } from "../js/components/Card.js";
 
export const AboutPage = () => {
    const page = document.createElement("div");
    page.classList.add("page", "about-page");
 
    const headingWrapper = document.createElement("div");
    headingWrapper.classList.add("page-heading");
 
    const headingInner = document.createElement("div");
 
    const headingLabel = document.createElement("span");
    headingLabel.classList.add("page-heading__label");
    headingLabel.textContent = "Profile";
 
    const heading = document.createElement("h1");
    heading.textContent = "About";
 
    const headingBar = document.createElement("span");
    headingBar.classList.add("page-heading__bar");
    headingBar.setAttribute("aria-hidden", "true");
 
    headingInner.append(headingLabel, heading);
    headingWrapper.append(headingInner, headingBar);
 
    const dizzyPlush = PolaroidCard("client/assets/images/icons/Dizzy.jpeg", "Dizzy");
    dizzyPlush.classList.add("dz-polaroid--left");
 
    const profilePicture = PolaroidCard("client/assets/images/icons/ProfilePicture.jpeg", "Maccaoiato"); 
    profilePicture.classList.add("dz-polaroid--center");
 
    const elpheltPlush = PolaroidCard("client/assets/images/icons/Elphelt.jpeg", "Elphelt");
    elpheltPlush.classList.add("dz-polaroid--right");
 
    const profileRow = document.createElement("div");
    profileRow.classList.add("dz-polaroid-row");
    profileRow.append(dizzyPlush, profilePicture, elpheltPlush);
 
    const descriptionPanel = document.createElement("div");
    descriptionPanel.classList.add("content-panel");
    descriptionPanel.setAttribute("data-tag", "Bio");
 
    const descriptionParagraphs = [
        "HI! You can call me Maccaoiato or Hannah ^.^",
        "I'm a modder and artist from Germany currently based in Idaho and I specialize in Mods for Fighting Games like Guilty Gear Strive or Tokon! I do everything from Recolors, Mesh mods, Materials or sound editing! I've started making mods in 2023 and made over 300 mods since then (Elphelt and Dizzy are my favs!) :D You can see a bunch of them here or on my Gamebanana or Twitter.",
        "Thank you for considering me and checking out my stuff <3",
        "Feel free to reach out to me on my platforms if there's anything you need or have questions about ^.^"
    ];

    descriptionParagraphs.forEach((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        descriptionPanel.append(paragraph);
    });
 
    const twitter = document.createElement("a");
    twitter.href = "https://x.com/Maccaoiato";
    twitter.textContent = "Twitter";
    twitter.target = "_blank";
 
    const kofi = document.createElement("a");
    kofi.href = "https://ko-fi.com/maccaoiato33150";
    kofi.textContent = "Ko-Fi";
    kofi.target = "_blank";
 
    const linksContainer = document.createElement("div");
    linksContainer.classList.add("dz-links");
    linksContainer.append(twitter, kofi);
 
    page.append(headingWrapper, profileRow, descriptionPanel, linksContainer);
 
    return page;
};
