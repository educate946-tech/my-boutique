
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

const uploadInput = document.getElementById("dressUpload");
const generateButton = document.getElementById("generateAI");
const aiStatus = document.getElementById("aiStatus");

if (uploadInput && generateButton) {
    generateButton.addEventListener("click", async function () {
        const file = uploadInput.files[0];

        if (!file) {
            aiStatus.textContent = "Please upload your dress photo first.";
            return;
        }

        generateButton.disabled = true;

        const prompts = [
            {
                id: "aiImage1",
                name: "Straight Shirt",
                prompt: "Create a realistic Pakistani women's stitched outfit with a classic straight shirt and matching trousers."
            },
            {
                id: "aiImage2",
                name: "A-Line Shirt",
                prompt: "Create a realistic Pakistani women's stitched outfit with an elegant A-line long shirt and matching trousers."
            },
            {
                id: "aiImage3",
                name: "Frock Style",
                prompt: "Create a realistic Pakistani women's stitched outfit with a graceful flared frock-style shirt and matching trousers."
            }
        ];

        try {
            const originalImage = new Image();
            const imageURL = URL.createObjectURL(file);
            originalImage.src = imageURL;

            await new Promise((resolve, reject) => {
                originalImage.onload = resolve;
                originalImage.onerror = reject;
            });

            const canvas = document.createElement("canvas");
            const scale = Math.min(
                512 / originalImage.width,
                512 / originalImage.height,
                1
            );

            canvas.width = Math.round(originalImage.width * scale);
            canvas.height = Math.round(originalImage.height * scale);

            canvas.getContext("2d").drawImage(
                originalImage, 0, 0, canvas.width, canvas.height
            );

            URL.revokeObjectURL(imageURL);

            const photoBlob = await new Promise(resolve =>
                canvas.toBlob(resolve, "image/jpeg", 0.9)
            );

            if (!photoBlob) throw new Error("Photo preparation failed.");

            for (let i = 0; i < prompts.length; i++) {
                const item = prompts[i];
                const output = document.getElementById(item.id);

                aiStatus.textContent =
                    "Generating look " + (i + 1) + " of 3: " + item.name;

                const formData = new FormData();

                formData.append(
                    "prompt",
                    item.prompt +
                    " Use the uploaded reference fabric as closely as possible. Preserve its original colour, embroidery, print and fabric details. Professional fashion catalogue photograph."
                );

                formData.append("dressImage", photoBlob, "dress.jpg");

                const response = await fetch(
                    "https://my-boutique-ai.educate946.workers.dev",
                    {
                        method: "POST",
                        body: formData
                    }
                );

                if (!response.ok) {
                    throw new Error(await response.text());
                }

                const resultBlob = await response.blob();

                if (!resultBlob.type.startsWith("image/")) {
                    throw new Error("Invalid image returned.");
                }

                output.src = URL.createObjectURL(resultBlob);
                output.style.display = "block";
            }

            aiStatus.textContent = "All 3 stitching looks are ready!";

        } catch (error) {
            aiStatus.textContent = "Error: " + error.message;
        } finally {
            generateButton.disabled = false;
        }
    });
}

const uploadInput = document.getElementById("dressUpload");
const generateButton = document.getElementById("generateAI");
const aiStatus = document.getElementById("aiStatus");

if (uploadInput && generateButton) {
    generateButton.addEventListener("click", async function () {
        const file = uploadInput.files[0];

        if (!file) {
            aiStatus.textContent = "Please upload your dress photo first.";
            return;
        }

        generateButton.disabled = true;

        const prompts = [
            {
                id: "aiImage1",
                name: "Straight Shirt",
                prompt: "Create a Pakistani women's outfit with a classic straight shirt and matching trousers."
            },
            {
                id: "aiImage2",
                name: "A-Line Shirt",
                prompt: "Create a Pakistani women's outfit with an elegant A-line long shirt and matching trousers."
            },
            {
                id: "aiImage3",
                name: "Frock Style",
                prompt: "Create a Pakistani women's outfit with a graceful flared frock-style shirt and matching trousers."
            }
        ];

        try {
            const originalImage = new Image();
            const imageURL = URL.createObjectURL(file);
            originalImage.src = imageURL;

            await new Promise((resolve, reject) => {
                originalImage.onload = resolve;
                originalImage.onerror = reject;
            });

            const canvas = document.createElement("canvas");
            const scale = Math.min(
                512 / originalImage.width,
                512 / originalImage.height,
                1
            );

            canvas.width = Math.round(originalImage.width * scale);
            canvas.height = Math.round(originalImage.height * scale);

            canvas.getContext("2d").drawImage(
                originalImage, 0, 0, canvas.width, canvas.height
            );

            URL.revokeObjectURL(imageURL);

            const photoBlob = await new Promise(resolve =>
                canvas.toBlob(resolve, "image/jpeg", 0.9)
            );

            if (!photoBlob) throw new Error("Photo preparation failed.");

            for (let i = 0; i < prompts.length; i++) {
                const item = prompts[i];
                const output = document.getElementById(item.id);
                if (!output) {
    throw new Error("Image element not found: " + item.id);
}

                aiStatus.textContent =
                    "Generating look " + (i + 1) + " of 3: " + item.name;

                const formData = new FormData();

                formData.append(
                    "prompt",
                    item.prompt +
                    " Use the uploaded reference fabric. Preserve its original colours, embroidery, print and fabric details. Professional fashion catalogue photograph."
                );

                formData.append("dressImage", photoBlob, "dress.jpg");

                const response = await fetch(
                    "https://my-boutique-ai.educate946.workers.dev",
                    {
                        method: "POST",
                        body: formData
                    }
                );

                if (!response.ok) {
                    throw new Error(await response.text());
                }

                const resultBlob = await response.blob();

                if (!resultBlob.type.startsWith("image/")) {
                    throw new Error("Invalid image returned.");
                }

                output.src = URL.createObjectURL(resultBlob);
                output.style.display = "block";
            }

            aiStatus.textContent = "All 3 stitching looks are ready!";

        } catch (error) {
            aiStatus.textContent = "Error: " + error.message;
        } finally {
            generateButton.disabled = false;
        }
    });
}

