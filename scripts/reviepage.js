// --- Retrieve and display review data ---
const params = new URLSearchParams(window.location.search);

document.getElementById("productNameDisplay").textContent = params.get("productName") || "N/A";
document.getElementById("ratingDisplay").textContent = params.get("rating") || "N/A";
document.getElementById("dateDisplay").textContent = params.get("installDate") || "N/A";
document.getElementById("featuresDisplay").textContent = params.getAll("features").join(", ") || "None";
document.getElementById("reviewDisplay").textContent = params.get("review") || "No written review provided.";
document.getElementById("nameDisplay").textContent = params.get("userName") || "Anonymous";

// --- Update review counter in localStorage ---
let reviewCount = parseInt(localStorage.getItem("reviewCount")) || 0;
reviewCount++;
localStorage.setItem("reviewCount", reviewCount);
document.getElementById("reviewCount").textContent = reviewCount;
