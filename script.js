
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
