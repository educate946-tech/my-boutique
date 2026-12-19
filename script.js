
function showDetails(dressName) {
    window.location.href = "details.html?dress=" + encodeURIComponent(dressName);
}

const dresses = {
    "Elegant Pink Suit": {
        price: "Rs. 3,500",
        description: "Beautiful pink unstitched 3-piece suit.",
        image: "https://placehold.co/350x400?text=Pink+Suit"
    },
    "Classic Beige Suit": {
        price: "Rs. 4,000",
        description: "Elegant beige unstitched 3-piece suit.",
        image: "https://placehold.co/350x400?text=Beige+Suit"
    },
    "Floral Printed Suit": {
        price: "Rs. 3,000",
        description: "Beautiful floral printed unstitched suit.",
        image: "https://placehold.co/350x400?text=Floral+Suit"
    },
    "Royal Maroon Suit": {
        price: "Rs. 4,500",
        description: "Elegant royal maroon unstitched suit.",
        image: "https://placehold.co/350x400?text=Maroon+Suit"
    },
    "Soft Lavender Suit": {
        price: "Rs. 3,800",
        description: "Soft lavender unstitched suit.",
        image: "https://placehold.co/350x400?text=Lavender"
    },
    "Peach Elegance": {
        price: "Rs. 3,600",
        description: "Beautiful peach unstitched suit.",
        image: "https://placehold.co/350x400?text=Peach"
    },
    "Lavender Floral Suit": {
        price: "Rs. 4,200",
        description: "Lavender floral printed unstitched suit.",
        image: "https://placehold.co/350x400?text=Floral+Lavender"
    },
    "Rose Gold Suit": {
        price: "Rs. 4,000",
        description: "Graceful rose gold unstitched suit.",
        image: "https://placehold.co/350x400?text=Rose+Gold"
    },
    "Sage Green Suit": {
        price: "Rs. 3,900",
        description: "Fresh sage green unstitched suit.",
        image: "https://placehold.co/350x400?text=Sage+Green"
    },
    "Ivory Classic Suit": {
        price: "Rs. 4,500",
        description: "Classic ivory unstitched suit.",
        image: "https://placehold.co/350x400?text=Ivory"
    },
    "Dusty Pink Suit": {
        price: "Rs. 3,700",
        description: "Elegant dusty pink unstitched suit.",
        image: "https://placehold.co/350x400?text=Dusty+Pink"
    },
    "Sky Blue Suit": {
        price: "Rs. 4,100",
        description: "Beautiful sky blue unstitched suit.",
        image: "https://placehold.co/350x400?text=Sky+Blue"
    },
    "Golden Beige Suit": {
        price: "Rs. 4,300",
        description: "Beautiful golden beige unstitched suit.",
        image: "https://placehold.co/350x400?text=Golden+Beige"
    },
    "Blush Pink Suit": {
        price: "Rs. 3,900",
        description: "Lovely blush pink unstitched suit.",
        image: "https://placehold.co/350x400?text=Blush+Pink"
    },
    "Royal Purple Suit": {
        price: "Rs. 4,800",
        description: "Premium royal purple unstitched suit.",
        image: "https://placehold.co/350x400?text=Royal+Purple"
    },
        "Beige Maroon Embroidered Suit": {
        price: "Rs. 4,500",
        description: "Beautiful beige and deep maroon embroidered 3-piece suit.",
        image: "beige-maroon-suit.webp"
    }
};

const fashionTips = {
    "Elegant Pink Suit": {
        jewellery: "Rose gold earrings and pearl jewellery.",
        hijab: "Beige, champagne or dusty pink.",
        styling: "Straight shirt with a graceful dupatta."
    },
    "Classic Beige Suit": {
        jewellery: "Golden jewellery with pearl details.",
        hijab: "Coffee brown, ivory or soft olive.",
        styling: "Classic straight shirt with matching trousers."
    },
    "Floral Printed Suit": {
        jewellery: "Simple earrings matching one colour in the print.",
        hijab: "Solid hijab matching a colour in the floral print.",
        styling: "Simple dupatta to balance the print."
    },
    "Royal Maroon Suit": {
        jewellery: "Antique gold earrings and a delicate necklace.",
        hijab: "Beige, champagne or maroon.",
        styling: "Classic straight shirt with elegant sleeves."
    },
    "Soft Lavender Suit": {
        jewellery: "Silver or pearl jewellery.",
        hijab: "White, grey or lavender.",
        styling: "A-line shirt with matching trousers."
    },
    "Peach Elegance": {
        jewellery: "Rose gold or pearl jewellery.",
        hijab: "Cream, peach or beige.",
        styling: "Straight shirt with a soft dupatta."
    },
    "Lavender Floral Suit": {
        jewellery: "Minimal silver earrings.",
        hijab: "Plain lavender or soft grey.",
        styling: "Simple stitching to highlight the print."
    },
    "Rose Gold Suit": {
        jewellery: "Rose gold bangles and earrings.",
        hijab: "Champagne, cream or dusty pink.",
        styling: "Elegant shirt with delicate neckline details."
    },
    "Sage Green Suit": {
        jewellery: "Gold or pearl jewellery.",
        hijab: "Ivory, beige or sage green.",
        styling: "Straight shirt with a coordinated dupatta."
    },
    "Ivory Classic Suit": {
        jewellery: "Gold or pearl jewellery.",
        hijab: "Coffee, beige or ivory.",
        styling: "Classic embroidered shirt with straight trousers."
    },
    "Dusty Pink Suit": {
        jewellery: "Rose gold or pearl earrings.",
        hijab: "Mauve, cream or dusty pink.",
        styling: "A-line shirt with matching dupatta."
    },
    "Sky Blue Suit": {
        jewellery: "Silver or pearl jewellery.",
        hijab: "White, navy or sky blue.",
        styling: "Straight shirt with subtle detailing."
    },
    "Golden Beige Suit": {
        jewellery: "Antique gold jewellery.",
        hijab: "Brown, cream or champagne.",
        styling: "Traditional shirt with elegant sleeves."
    },
    "Blush Pink Suit": {
        jewellery: "Pearl or rose gold earrings.",
        hijab: "Ivory, blush or soft grey.",
        styling: "Straight shirt with a light dupatta."
    },
    "Royal Purple Suit": {
        jewellery: "Silver or gold statement earrings.",
        hijab: "Lavender, silver-grey or cream.",
        styling: "Long shirt with coordinated trousers."
    },
        "Beige Maroon Embroidered Suit": {
        jewellery: "Antique gold jewellery with maroon stones.",
        hijab: "Beige, maroon or champagne.",
        styling: "Elegant straight shirt with embroidered sleeves."
    }
};

const params = new URLSearchParams(window.location.search);
const selectedDress = params.get("dress");

if (selectedDress && dresses[selectedDress]) {
    const dress = dresses[selectedDress];

    const name = document.getElementById("dressName");
    const price = document.getElementById("dressPrice");
    const description = document.getElementById("dressDescription");
    const image = document.getElementById("dressImage");

    if (name) name.textContent = selectedDress;
    if (price) price.textContent = dress.price;
    if (description) description.textContent = dress.description;
    if (image) image.src = dress.image;

    const tip = fashionTips[selectedDress];
    const assistant = document.querySelector(".ai-assistant");

    if (tip && assistant) {
        assistant.innerHTML += `
            <div class="ai-personal-suggestion">
                <h3>Suggestions for ${selectedDress}</h3>
                <p><b>Jewellery:</b> ${tip.jewellery}</p>
                <p><b>Hijab:</b> ${tip.hijab}</p>
                <p><b>Styling:</b> ${tip.styling}</p>
            </div>
        `;
    }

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

// Generate QR codes on homepage product cards
document.querySelectorAll(".product").forEach(function(card) {
    const heading = card.querySelector("h3");
    if (!heading) return;

    const dressName = heading.textContent.trim();
    if (!dresses[dressName]) return;

    const qrBox = document.createElement("div");
    qrBox.className = "product-qr";
    card.appendChild(qrBox);

    const dressURL = window.location.origin +
        window.location.pathname.replace(/index\.html$/, "") +
        "details.html?dress=" + encodeURIComponent(dressName);

    if (typeof QRCode !== "undefined") {
        new QRCode(qrBox, {
            text: dressURL,
            width: 220,
            height: 220
        });
        
    }
    const downloadBtn = document.createElement("button");

downloadBtn.textContent = "Download QR";
downloadBtn.className = "download-qr-btn";

downloadBtn.onclick = function() {
    const qrImage = qrBox.querySelector("img");
    const qrCanvas = qrBox.querySelector("canvas");

    let imageURL;

    if (qrImage && qrImage.src) {
        imageURL = qrImage.src;
    } else if (qrCanvas) {
        imageURL = qrCanvas.toDataURL("image/png");
    } else {
        alert("QR Code is not ready!");
        return;
    }

    const link = document.createElement("a");
    link.href = imageURL;
    link.download = dressName.replace(/\s+/g, "-") + "-QR.png";
    link.click();
};

card.appendChild(downloadBtn);
});
const printBtn = document.createElement("button");

printBtn.textContent = "Print All QR Labels";
printBtn.className = "print-qr-btn";

printBtn.onclick = function() {
    const labels = [];

    document.querySelectorAll(".product").forEach(function(card) {
        const name = card.querySelector("h3")?.textContent.trim();
        const qr = card.querySelector(".product-qr img");

        if (name && qr) {
            labels.push(`
                <div class="label">
                    <h3>${name}</h3>
                    <img src="${qr.src}">
                    <p>MY Boutique</p>
                </div>
            `);
        }
    });

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups for this website.");
        return;
    }

    printWindow.document.write(`
        <html>
        <head>
            <title>MY Boutique QR Labels</title>
            <style>
                body {
                    font-family: Arial;
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 15px;
                    text-align: center;
                }
                .label {
                    border: 1px solid #999;
                    padding: 10px;
                    page-break-inside: avoid;
                }
                .label img {
                    width: 130px;
                    height: 130px;
                }
            </style>
        </head>
        <body>
            ${labels.join("")}
            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    printWindow.document.close();
};

const productSection = document.querySelector(".products");

if (productSection) {
    productSection.appendChild(printBtn);
}

(function () {
    const generateBtn = document.getElementById("generateAI");
    const uploadInput = document.getElementById("dressUpload");
    const status = document.getElementById("aiStatus");

    if (!generateBtn || !uploadInput || !status) return;

    const workerURL =
        "https://my-boutique-ai.educate946.workers.dev";

   
const prompts = [
    "Create a realistic Pakistani women's straight shirt outfit using the exact uploaded fabric. Preserve original colors, print and embroidery.",
    "Create a realistic Pakistani women's A-line shirt outfit using the exact uploaded fabric. Preserve original colors, print and embroidery.",
    "Create a realistic Pakistani women's frock-style outfit using the exact uploaded fabric. Preserve original colors, print and embroidery.",


"Create a luxury jewellery product photograph of a complete Pakistani bridal jewellery set: one necklace, matching earrings, and bangles. Use the uploaded fabric ONLY as a color and embroidery reference. Create actual wearable jewellery with gold details and stones matching the fabric colors. Display jewellery neatly on a clean cream-colored jewellery display. The jewellery must be the main subject and clearly visible. Absolutely no clothes, no fabric, no dress, no textile flat lay.",



"Analyze the uploaded Pakistani dress fabric, its colors, embroidery, neckline and overall style. Create a photorealistic portrait of an adult Pakistani female model wearing an outfit inspired by this fabric. Choose a hairstyle that specifically complements this particular outfit. Do not repeat the same hairstyle for every dress. Select a suitable style such as an elegant bun, soft waves, side-swept curls, braided updo or a graceful ponytail. Show the hairstyle naturally styled on the model's own head, with her face and hair clearly visible. Add hair accessories that coordinate with the dress. Professional fashion photography.",


"Create a realistic full-length fashion photograph of an adult Pakistani female model wearing a complete beautifully stitched Pakistani outfit inspired by the uploaded fabric. Preserve its exact color, print and embroidery on the dress. The model must wear a matching elegant hijab on her own head, covering her hair and neck and neatly framing her face. Show her complete outfit from head to toe. The dress and hijab must be worn together by the same model. Use a hijab color that complements the dress. Modest Pakistani fashion catalogue photography. Do not show a separate hijab, fabric display, mannequin or clothing flat lay.",
];

const imageIds = [
    "aiImage1",
    "aiImage2",
    "aiImage3",
    "jewelleryImage",
    "hairstyleImage",
    "hijabImage"
];


    generateBtn.addEventListener("click", async function () {
        const file = uploadInput.files[0];

        if (!file) {
            status.textContent = "Please upload your dress fabric photo first.";
            return;
        }

        generateBtn.disabled = true;

        imageIds.forEach(function (id) {
            const img = document.getElementById(id);
            if (img) {
                img.style.display = "none";
                img.removeAttribute("src");
            }
        });

        try {
            for (let i = 0; i < prompts.length; i++) {
                status.textContent =
                   status.textContent = `Generating fashion image ${i + 1} of ${prompts.length}...`;

                const formData = new FormData();
                formData.append("prompt", prompts[i]);
                formData.append("dressImage", file);

                const response = await fetch(workerURL, {
                    method: "POST",
                    body: formData
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText);
                }

                const blob = await response.blob();

                if (!blob.type.startsWith("image/")) {
                    throw new Error("Worker did not return an image.");
                }

                const img = document.getElementById(imageIds[i]);

                if (!img) {
                    throw new Error("Image element not found: " + imageIds[i]);
                }

                img.src = URL.createObjectURL(blob);
                img.style.display = "block";
            }

          status.textContent = "All 6 fashion images generated successfully!";

        } catch (error) {
            console.error("MY Boutique AI Error:", error);
            status.textContent = "AI Error: " + error.message;

        } finally {
            generateBtn.disabled = false;
        }
    });
})();

