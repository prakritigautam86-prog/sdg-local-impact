
const facilityList = document.getElementById("facility-list");
const searchInput = document.getElementById("search");
const categoryInput = document.getElementById("category");
const sortInput = document.getElementById("sort");
const summary = document.getElementById("summary");
const reportForm = document.getElementById("report-form");

let facilities = [];
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
let addedFacilities = JSON.parse(localStorage.getItem("addedFacilities")) || [];

async function loadFacilities() {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Could not load healthcare data.");
        }

        const data = await response.json();

        facilities = [...data, ...addedFacilities];

        displayFacilities();
    } catch (error) {
        facilityList.innerHTML =
            "<p>Sorry! Healthcare information could not be loaded. Please try again.</p>";

        summary.textContent = "Data loading failed.";
        console.error(error);
    }
}

function displayFacilities() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryInput.value;

    let filteredFacilities = facilities.filter(facility => {
        const matchesSearch =
            facility.name.toLowerCase().includes(searchText) ||
            facility.location.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            facility.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (sortInput.value === "id-asc") {
    filteredFacilities.sort((a, b) => a.id - b.id);
} else if (sortInput.value === "id-desc") {
    filteredFacilities.sort((a, b) => b.id - a.id);
} else {
    filteredFacilities.sort((a, b) =>
        a.name.localeCompare(b.name)
    );
}

    updateSummary(filteredFacilities);

    facilityList.innerHTML = "";

    if (filteredFacilities.length === 0) {
        facilityList.innerHTML =
            "<p>No healthcare facilities match your search.</p>";
        return;
    }

    filteredFacilities.forEach(facility => {
        const card = document.createElement("article");

        card.className = "facility-card";
        card.dataset.id = facility.id;

        card.innerHTML = `
            <span class="category-tag">${facility.category}</span>
            <h3>${facility.name}</h3>
            <p><strong>Location:</strong> ${facility.location}</p>
<p><strong>Consultation fee:</strong> ${
    facility.fee === null ? "Not confirmed" : "NPR " + facility.fee
}</p>            <p><strong>Opening hours:</strong> ${facility.hours}</p>
            <p><strong>Services:</strong> ${facility.services}</p>
            <button class="favourite-btn" data-action="favourite"
                data-id="${facility.id}">
                ${favourites.includes(facility.id) ? "★ Saved" : "☆ Save"}
            </button>
        `;

        facilityList.appendChild(card);
    });
}

function updateSummary(items) {
    const totalFee = items.reduce((total, facility) => {
        return total + facility.fee;
    }, 0);

    const averageFee = items.length
        ? (totalFee / items.length).toFixed(2)
        : 0;

    summary.textContent =
        `${items.length} facilities found | Average listed fee: NPR ${averageFee}`;
}

searchInput.addEventListener("input", displayFacilities);
categoryInput.addEventListener("change", displayFacilities);
sortInput.addEventListener("change", displayFacilities);

facilityList.addEventListener("click", event => {
    const button = event.target.closest("[data-action='favourite']");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
    } else {
        favourites.push(id);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));

    displayFacilities();
});

reportForm.addEventListener("submit", event => {
    event.preventDefault();

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    const name = document.getElementById("place-name").value.trim();
    const category = document.getElementById("place-category").value;
    const location = document.getElementById("place-location").value.trim();
    const fee = Number(document.getElementById("place-fee").value);
    const hours = document.getElementById("place-hours").value.trim();

    let valid = true;

    if (name.length < 2) {
        document.getElementById("name-error").textContent =
            "Enter a valid facility name.";
        valid = false;
    }

    if (!category) {
        document.getElementById("category-error").textContent =
            "Please select a category.";
        valid = false;
    }

    if (location.length < 2) {
        document.getElementById("location-error").textContent =
            "Enter the facility location.";
        valid = false;
    }

    if (
        document.getElementById("place-fee").value === "" ||
        !Number.isFinite(fee) ||
        fee < 0
    ) {
        document.getElementById("fee-error").textContent =
            "Enter a valid fee.";
        valid = false;
    }

    if (!hours) {
        document.getElementById("hours-error").textContent =
            "Enter opening hours.";
        valid = false;
    }

    if (!valid) return;

    const newFacility = {
        id: Date.now(),
        name,
        category,
        location,
        fee,
        hours,
        services: "Information submitted by a visitor"
    };

    addedFacilities.push(newFacility);
    facilities.push(newFacility);

    localStorage.setItem(
        "addedFacilities",
        JSON.stringify(addedFacilities)
    );

    reportForm.reset();

    document.getElementById("form-message").textContent =
        "Thank you! Your information has been added.";

    displayFacilities();
});

loadFacilities();
