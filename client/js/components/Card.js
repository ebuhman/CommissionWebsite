export const PolaroidCard = (imageSrc, caption) => { // Takes image source and a caption and renders one polaroid
    const polaroidCard = document.createElement("div");
    polaroidCard.classList.add("dz-polaroid");

    const img = document.createElement("img");
    img.src = imageSrc;
    img.classList.add("polaroid__image");

    const polaroidCaption = document.createElement("span");
    polaroidCaption.textContent = caption;
    polaroidCaption.classList.add("polaroid__caption");

    polaroidCard.append(img, polaroidCaption);

    return polaroidCard;
}