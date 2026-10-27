import { PricingTable } from "../js/components/PricingTable.js";
import { CommissionForm } from "../js/components/CommissionForm.js";
import { PolaroidCard } from "../js/components/Card.js";

export const CommissionPage = () => {
    const page = document.createElement("div");
    page.classList.add("page", "commission-page");

    const heading = document.createElement("h1");
    heading.textContent = "Commissions";
    heading.classList.add("page-heading");

    const recolorCard = PolaroidCard("/client/assets/images/CommissionPage/Recolor.png", "Recolor");
    recolorCard.classList.add("recolor-card");

    const minorMesh = PolaroidCard("/client/assets/images/CommissionPage/MinorMesh.png", "Minor Mesh");
    minorMesh.classList.add("minormesh-card");

    const fullBody = PolaroidCard("/client/assets/images/CommissionPage/FullBodyMesh.png", "Full Body Mesh");
    fullBody.classList.add("fullbody-card");

    const pricingTable = PricingTable();
    pricingTable.classList.add("pricing");

    const commissionForm = CommissionForm();

    page.append(heading, pricingTable, recolorCard, minorMesh, fullBody, commissionForm);
    return page;
}