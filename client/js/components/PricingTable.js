import { pricingData } from "../../data/pricingData.js"

export const PricingTable = () => {
    const table = document.createElement("div");

    const header = document.createElement("div");
    header.classList.add("pricing-row", "table-header");

    const headerTitle = document.createElement("div");
    headerTitle.textContent = "Service";
    headerTitle.classList.add("header-title");

    const headerPrice = document.createElement("div");
    headerPrice.textContent = "Pricing";
    headerPrice.classList.add("header-price");

    const headerDescription = document.createElement("div");
    headerDescription.textContent = "Details";
    headerDescription.classList.add("header-description");

    header.append(headerTitle, headerPrice, headerDescription);
    table.appendChild(header);

    pricingData.forEach(item => {
        const row = document.createElement("div");
        row.classList.add("pricing-row");

        const title = document.createElement("div");
        title.textContent = item.title;
        title.classList.add("pricing-title")

        const price = document.createElement("div");
        price.textContent = item.price;
        price.classList.add("pricing-price");

        const description = document.createElement("div");
        description.textContent = item.description;
        description.classList.add("pricing-description");

        row.append(title, price, description);
        table.appendChild(row);
    });
    
    return table;
}