export const TermsOfService = () => {
    const page = document.createElement("div");
    page.classList.add("page");

    const descriptionPanel = document.createElement("div");
    descriptionPanel.classList.add("content-panel");
    descriptionPanel.setAttribute("data-tag", "TOS");

    const addHeading = (text) => {
        const heading = document.createElement("h3");
        heading.textContent = text;
        descriptionPanel.append(heading);
    };

    const addParagraph = (text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        descriptionPanel.append(paragraph);
    };

    const addList = (items) => {
        const ul = document.createElement("ul");
        items.forEach(item => {
            const list = document.createElement("li");
            list.textContent = item;
            ul.append(list);
        });
        descriptionPanel.append(ul);
    };

    // Header
    const header = document.createElement("p");
    header.classList.add("tos-header");
    header.textContent = "BY PURCHASING ANY COMMISSION FROM ME, YOU ARE STATING THAT YOU HAVE READ AND AGREE TO THE FOLLOWING CONDITIONS. I WILL WORK UNDER THE ASSUMPTION THAT YOU HAVE READ MY T.O.S.";
    descriptionPanel.append(header);

    // Payment
    addHeading("Payment");
    addParagraph("I will always do my best to communicate the costs of a commission beforehand, as well as delays that could happen. Please do not hesitate to ask about updates if you are unsure.");
    addParagraph("For commissions over $50, I will ask for half of the cost upfront. The rest of the payment is only required once I have shown you the finished mod and before I send the files over.");
    addParagraph("For commissions under $50, like recolors, I just take the money once the commission is finished. I usually only take payment over Ko-fi. I am able to use PayPal, Venmo, or Cash App too if Ko-fi doesn't work — please let me know beforehand. Payment is generally in USD.");
    addParagraph("Refunds are only accepted under specific conditions: if I'm not able to finish your commission for any reason, or if I have not yet started your commission. If the client chooses to cancel a commission after work has begun, any payments already made are non-refundable unless otherwise agreed upon.");
    addParagraph("By paying an invoice sent to you, you automatically accept that you are paying for a digital product/service, so it's impossible to get a physical item. Chargebacks should only be initiated in cases of unauthorized transactions or failure to receive the agreed-upon service. Initiating a chargeback after receiving the commissioned work may result in revocation of usage rights and future refusal of service. You are also confirming that you are the owner of this account and money, or have permission to use it fully.");
    addParagraph("Any attempts of chargeback will be considered bad faith by the buyer and will result in automatic loss of character rights/art made. The seller will also have full rights to resell the character design or recycle the art made if a chargeback is initiated.");

    // Types of Mods
    addHeading("Types of Mods");
    addParagraph("Generally I have no issues making any kinds of outfits and styles. That includes character outfits from other games, designs based on art pieces or OCs, and so on. Please keep in mind that some mods might genuinely not be possible, or at least not in a quality you might expect. If I think a design might not turn out as expected, I will always communicate the potential issues and ask if you would be ok with the limitations. I also like offering alternatives to ensure the highest quality I can deliver.");
    addParagraph("NSFW commissions involving adult characters and themes are accepted with an additional $10 fee. I also don't usually publish NSFW mods publicly.");
    addParagraph("I do NOT accept underage persons commissioning me for MATURE (18+) content. I reserve the right to refuse said commissions if I know the customer is under 18. Purchasing any MATURE type of art from me confirms you are at least 18 and you agree to this; if this is untrue at any point, it is not my responsibility.");

    const doesNotLabel = document.createElement("p");
    doesNotLabel.textContent = "I DO NOT make:";
    descriptionPanel.append(doesNotLabel);
    addList([
        "Extreme/fetish content (ask if unsure)",
        "Sexual mods of underage characters",
        "Hate designs of any kind",
        "Designs without the creator's permission (e.g. if based on fanart)",
    ]);

    // References
    addHeading("References");
    addParagraph("I accept any kind of references in general — screenshots of characters from other media, art pieces, simple color schemes, or real-life inspirations. I'd usually prefer any kind of reference over AI images that were specifically created as a reference for me. If you use art as a reference that uses an original design, I do ask you to get permission from the artist.");

    // Changes / Edits
    addHeading("Changes & Edits");
    addParagraph("I will send progress pictures of the commission and get your opinion on it. I'm generally ok with making changes to mods if it's reasonable. Any details I missed from the original reference will always be changed for free. Any edits past 5 fixes may incur an additional fee.");

    // Privacy
    addHeading("Privacy of My Mods");
    addParagraph("I usually let the commissioner decide if they want the commission to be public or private. If a mod is supposed to be public, it will get published on Gamebanana. I always retain the right to publish pictures of my mods.");
    addParagraph("If a commission is based on an artwork of another creator, that creator always gets the right to use the mod, no matter if it's public or private.");
    addParagraph("Private commissions are hidden from public release but are not automatically exclusive. Exclusive rights must be discussed and agreed upon beforehand. Other people can generally purchase mods that are private if they are willing to pay the same amount as the original commissioner — with the exception of mods based on an original design by the original commissioner.");

    // Estimated Time
    addHeading("Estimated Time");
    addParagraph("Completion times vary depending on complexity, workload, and real-life obligations. Estimated completion times will be discussed before work begins, but these estimates are not guaranteed. If significant delays occur, I will communicate them as soon as possible. You can always check up with me if you are worried about the timing.");
    addParagraph("If I request feedback, approvals, or required information and do not receive a response within 30 days, I reserve the right to place the commission on hold or consider it abandoned. Refund eligibility may be affected if a commission is abandoned due to lack of communication.");

    // Usage Rights
    addHeading("Usage Rights");
    addParagraph("Purchasing a commission grants you the right to use the mod for personal, non-commercial purposes unless otherwise agreed upon. You may not resell, redistribute, claim authorship of, or commercially profit from the mod without my explicit written permission.");

    page.append(descriptionPanel);

    return page;
}
