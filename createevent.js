const form = document.getElementById("eventForm");

const previewTitle = document.getElementById("previewTitle");
const previewDate = document.getElementById("previewDate");
const previewLocation = document.getElementById("previewLocation");
const previewPrice = document.getElementById("previewPrice");
const previewCategory = document.getElementById("previewCategory");
const previewImg = document.getElementById("previewImg");

form.addEventListener("input", () => {
    previewTitle.textContent = document.getElementById("title").value || "Event Name";
    previewDate.textContent = document.getElementById("date").value || "Date";
    previewLocation.textContent = document.getElementById("location").value || "Location";
    previewPrice.textContent = "£" + (document.getElementById("price").value || "0");
    previewCategory.textContent = document.getElementById("category").value.toUpperCase();
});

document.getElementById("image").addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function () {
            previewImg.src = reader.result;
        };
        reader.readAsDataURL(file);
    }
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Event Created Successfully!");
});