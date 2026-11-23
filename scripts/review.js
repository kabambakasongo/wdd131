const storageKey = "wdd131-review-count";
const reviewCountElement = document.getElementById("review-count");

let reviewCount = Number(localStorage.getItem(storageKey)) || 0;
reviewCount += 1;

localStorage.setItem(storageKey, String(reviewCount));
reviewCountElement.textContent = reviewCount;
