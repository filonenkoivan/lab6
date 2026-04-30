"use strict";

function parsePrice(text) {
    const digitsOnly = text.replace(/[^\d]/g, "");
    return digitsOnly ? Number(digitsOnly) : 0;
}

function highlightExpensiveProducts() {
    const productCards = document.querySelectorAll(".product, .card");

    for (const card of productCards) {
        const priceElement = card.querySelector("p");
        if (!priceElement) {
            continue;
        }

        const price = parsePrice(priceElement.textContent || "");
        if (price >= 30000) {
            card.style.border = "2px solid #ff6600";
        }
    }
}

function setupPurchaseConfirmation() {
    const possibleBuyElements = document.querySelectorAll("a, button");

    for (const element of possibleBuyElements) {
        const text = (element.textContent || "").trim().toLowerCase();
        if (!text.includes("купити")) {
            continue;
        }

        element.addEventListener("click", function (event) {
            const isConfirmed = confirm("Підтвердити покупку цього товару?");
            if (!isConfirmed) {
                event.preventDefault();
            } else {
                alert("Дякуємо! Ваше замовлення прийнято в обробку.");
            }
        });
    }
}

function setupFeedbackButton() {
    const contactsBox = document.querySelector(".contacts .box");
    if (!contactsBox) {
        return;
    }

    const button = document.createElement("button");
    button.textContent = "Замовити дзвінок";
    button.style.padding = "10px 16px";
    button.style.marginTop = "12px";
    button.style.border = "none";
    button.style.borderRadius = "6px";
    button.style.background = "#111";
    button.style.color = "#fff";
    button.style.cursor = "pointer";

    button.addEventListener("click", function () {
        alert("Менеджер зателефонує вам протягом 10 хвилин.");
    });

    contactsBox.appendChild(button);
}

function changeImg(el) {
    const mainImage = document.getElementById("mainImage");
    if (!mainImage || !el) {
        return;
    }

    mainImage.src = el.src;
}

window.changeImg = changeImg;

document.addEventListener("DOMContentLoaded", function () {
    highlightExpensiveProducts();
    setupPurchaseConfirmation();
    setupFeedbackButton();
});
