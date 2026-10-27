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
 
    const description = document.createElement("p");
    description.textContent = "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos. Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.";
 
    descriptionPanel.append(description);
 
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