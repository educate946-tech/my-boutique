
function showDetails(dressName) {
    window.location.href = "details.html?dress=" + encodeURIComponent(dressName);
}

const dresses = {
    "Elegant Pink Suit": {
        price: "Rs. 3,500",
        description: "Beautiful pink unstitched 3-piece suit.",
        image: "https://placehold.co/350x400/f5dfe0/493535?text=Pink+Suit"
    },
    "Classic Beige Suit": {
        price: "Rs. 4,000",
        description: "Elegant beige unstitched 3-piece suit.",
        image: "https://placehold.co/350x400/eadbd0/493535?text=Beige+Suit"
    },
    "Floral Printed Suit": {
        price: "Rs. 3,000",
        description: "Beautiful floral printed unstitched suit.",
        image: "https://placehold.co/350x400/e8dce5/493535?text=Floral+Suit"
    },
    "Royal Maroon Suit": {
        price: "Rs. 4,500",
        description: "Elegant royal maroon unstitched suit.",
        image: "https://placehold.co/350x400/f2dce5/493535?text=Maroon+Suit"
    },
    "Soft Lavender Suit": {
        price: "Rs. 3,800",
        description: "Soft lavender unstitched suit.",
        image: "https://placehold.co/350x400/eadbd0/493535?text=Lavender"
    },
    "Peach Elegance": {
        price: "Rs. 3,600",
        description: "Beautiful peach unstitched suit.",
        image: "https://placehold.co/350x400/f5e5d8/493535?text=Peach"
    },
    "Lavender Floral Suit": {
        price: "Rs. 4,200",
        description: "Lavender floral printed unstitched suit.",
        image: "https://placehold.co/350x400/e5e0ec/493535?text=Floral+Lavender"
    },
    "Rose Gold Suit": {
        price: "Rs. 4,000",
        description: "Graceful rose gold unstitched suit.",
        image: "https://placehold.co/350x400/e9d7d0/493535?text=Rose+Gold"
    },
    "Sage Green Suit": {
        price: "Rs. 3,900",
        description: "Fresh sage green unstitched suit.",
        image: "https://placehold.co/350x400/dce8e1/493535?text=Sage+Green"
    },
    "Ivory Classic Suit": {
        price: "Rs. 4,500",
        description: "Classic ivory unstitched suit.",
        image: "https://placehold.co/350x400/f0dfd5/493535?text=Ivory"
    },
    "Dusty Pink Suit": {
        price: "Rs. 3,700",
        description: "Elegant dusty pink unstitched suit.",
        image: "https://placehold.co/350x400/e6d5dc/493535?text=Dusty+Pink"
    },
    "Sky Blue Suit": {
        price: "Rs. 4,100",
        description: "Beautiful sky blue unstitched suit.",
        image: "https://placehold.co/350x400/d9e1e8/493535?text=Sky+Blue"
    },
    "Golden Beige Suit": {
        price: "Rs. 4,300",
        description: "Beautiful golden beige unstitched suit.",
        image: "https://placehold.co/350x400/e8d8c5/493535?text=Golden+Beige"
    },
    "Blush Pink Suit": {
        price: "Rs. 3,900",
        description: "Lovely blush pink unstitched suit.",
        image: "https://placehold.co/350x400/e8dce0/493535?text=Blush+Pink"
    },
    "Royal Purple Suit": {
        price: "Rs. 4,800",
        description: "Premium royal purple unstitched suit.",
        image: "https://placehold.co/350x400/ded8e8/493535?text=Royal+Purple"
    }
};

const params = new URLSearchParams(window.location.search);
const selectedDress = params.get("dress");

if (selectedDress && dresses[selectedDress]) {
    const dress = dresses[selectedDress];

    document.getElementById("dressName").textContent = selectedDress;
    document.getElementById("dressPrice").textContent = dress.price;
    document.getElementById("dressDescription").textContent = dress.description;
    document.getElementById("dressImage").src = dress.image;
const qrContainer = document.getElementById("dressQR");

if (qrContainer && typeof QRCode !== "undefined") {
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: window.location.href,
        width: 180,
        height: 180
    });
}
}
// Generate a separate QR code for every dress
document.querySelectorAll(".product").forEach(function(card) {

    const dressName = card.querySelector("h3").textContent;

    const qrBox = document.createElement("div");
    qrBox.className = "product-qr";

    card.appendChild(qrBox);

    const dressURL =
        window.location.origin +
        window.location.pathname.replace(/index\.html$/, "") +
        "details.html?dress=" + encodeURIComponent(dressName);

    if (typeof QRCode !== "undefined") {
        new QRCode(qrBox, {
            text: dressURL,
            width: 120,
            height: 120
        });
    }
});
// Dynamic Fashion Assistant
const fashionTips = {
    "Elegant Pink Suit": {
        jewellery: "Rose gold earrings and delicate pearl jewellery.",
        hijab: "Soft beige, champagne or dusty pink hijab.",
        styling: "Elegant straight shirt with a graceful dupatta."
    },
    "Classic Beige Suit": {
        jewellery: "Golden jewellery with pearl details.",
        hijab: "Coffee brown, ivory or soft olive hijab.",
        styling: "Classic straight shirt with matching trousers."
    },
    "Floral Printed Suit": {
        jewellery: "Simple earrings matching one colour in the print.",
        hijab: "Choose a solid hijab matching a colour in the floral print.",
        styling: "Keep the outfit balanced with a simple dupatta."
    }
};

const currentTip = fashionTips[selectedDress];

if (currentTip) {
    const assistant = document.querySelector(".ai-assistant");

    if (assistant) {
        assistant.innerHTML += `
            <div class="ai-personal-suggestion">
                <h3>Suggestions for ${selectedDress}</h3>
                <p><b>Jewellery:</b> ${currentTip.jewellery}</p>
                <p><b>Hijab:</b> ${currentTip.hijab}</p>
                <p><b>Styling:</b> ${currentTip.styling}</p>
            </div>
        `;
    }
    "Royal Maroon Suit": {
    jewellery: "Antique gold earrings and a delicate necklace.",
    hijab: "Beige, champagne or maroon hijab.",
    styling: "Classic straight shirt with elegant sleeves."
},
"Soft Lavender Suit": {
    jewellery: "Silver or pearl jewellery.",
    hijab: "White, grey or lavender hijab.",
    styling: "Soft A-line shirt with matching trousers."
},
"Peach Elegance": {
    jewellery: "Rose gold or pearl jewellery.",
    hijab: "Cream, peach or beige hijab.",
    styling: "Simple straight shirt with a soft dupatta."
},
"Lavender Floral Suit": {
    jewellery: "Minimal silver earrings.",
    hijab: "Plain lavender or soft grey hijab.",
    styling: "Keep stitching simple to highlight the print."
},
"Rose Gold Suit": {
    jewellery: "Rose gold bangles and earrings.",
    hijab: "Champagne, cream or dusty pink hijab.",
    styling: "Elegant shirt with delicate neckline details."
},
"Sage Green Suit": {
    jewellery: "Gold or pearl jewellery.",
    hijab: "Ivory, beige or sage green hijab.",
    styling: "Straight shirt with a coordinated dupatta."
},
"Ivory Classic Suit": {
    jewellery: "Gold, pearl or kundan-style jewellery.",
    hijab: "Coffee, beige or ivory hijab.",
    styling: "Classic embroidered shirt with straight trousers."
},
"Dusty Pink Suit": {
    jewellery: "Rose gold or pearl earrings.",
    hijab: "Mauve, cream or dusty pink hijab.",
    styling: "Soft A-line shirt with a matching dupatta."
},
"Sky Blue Suit": {
    jewellery: "Silver or pearl jewellery.",
    hijab: "White, navy or sky blue hijab.",
    styling: "Straight shirt with subtle detailing."
},
"Golden Beige Suit": {
    jewellery: "Antique gold jewellery.",
    hijab: "Brown, cream or champagne hijab.",
    styling: "Traditional shirt with elegant sleeves."
},
"Blush Pink Suit": {
    jewellery: "Pearl or rose gold jewellery.",
    hijab: "Ivory, blush or soft grey hijab.",
    styling: "Graceful straight shirt with a light dupatta."
},
"Royal Purple Suit": {
    jewellery: "Silver or gold statement earrings.",
    hijab: "Lavender, silver-grey or cream hijab.",
    styling: "Elegant long shirt with coordinated trousers."
}
}
