//DOM Elements
const searchInput = document.getElementById("search-input");
const quantityInput = document.getElementById("quantity-input");
const searchButton = document.getElementById("search-button");
const gifsContainer = document.getElementById("gifs-div");

// Import configuration
import config from './config.js';

//Other Variables
const apiKey = config.apiKey;

let searchTerm = "";
let searchURI = "";
let searchQuantity = 5;

searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value;
});

quantityInput.addEventListener("input", (event) => {
    searchQuantity = event.target.value;
});

searchButton.addEventListener("click", () => {
    searchURI = createURI(searchTerm, searchQuantity);
    searchQuantity = Math.min(Math.max(1, quantityInput.value), 24);
    run();
    searchInput.value = "";
    quantityInput.value = 5;
});

function createURI (search, searchQuantity) {
    return `https://api.giphy.com/v1/gifs/search?q=${search}&limit=${searchQuantity}&api_key=${apiKey}`;
}

function run() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", searchURI, true);

    xhr.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            const data = JSON.parse(this.responseText);
            gifsContainer.innerHTML = "";
            data.data.forEach(gif => {
            const img = document.createElement("img");
            img.src = gif.images.original.url;
            gifsContainer.appendChild(img);
        });
        }
    }
    xhr.send();
}