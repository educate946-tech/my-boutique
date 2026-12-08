
function showDetails(dressName) {
    window.location.href = "details.html?dress=" + encodeURIComponent(dressName);
}

const params = new URLSearchParams(window.location.search);
const selectedDress = params.get("dress");

if (selectedDress) {
    let price = "";
    let description = "";
    let imageUrl = "";

    if (selectedDress === "Elegant Pink Suit") {
        price = "Rs. 3,500";
        description = "Beautiful pink unstitched 3-piece suit.";
        imageUrl = "https://placehold.co/350x400/f5dfe0/493535?text=Pink+Suit";
    }
    else if (selectedDress === "Classic Beige Suit") {
        price = "Rs. 4,000";
        description = "Elegant beige unstitched 3-piece suit.";
        imageUrl = "https://placehold.co/350x400/eadbd0/493535?text=Beige+Suit";
    }
    else {
        price = "Rs. 3,000";
        description = "Beautiful floral printed unstitched suit.";
        imageUrl = "https://placehold.co/350x400/e8dce5/493535?text=Floral+Suit";
    }

    document.getElementById("dressName").textContent = selectedDress;
    document.getElementById("dressPrice").textContent = price;
    document.getElementById("dressDescription").textContent = description;
    document.getElementById("dressImage").src = imageUrl;
}
