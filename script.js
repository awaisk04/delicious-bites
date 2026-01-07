const cards = document.querySelectorAll(".recipe-card");

const detailModal = document.getElementById("detailModal");
const orderModal = document.getElementById("orderModal");

const detailTitle = document.getElementById("detailTitle");
const detailDesc = document.getElementById("detailDesc");
const detailIngredients = document.getElementById("detailIngredients");

const orderFood = document.getElementById("orderFood");
const orderPrice = document.getElementById("orderPrice");

cards.forEach(card => {

    card.addEventListener("click", e => {
        if (e.target.classList.contains("order-btn")) return;

        detailTitle.innerText = card.dataset.title;
        detailDesc.innerText = card.dataset.description;

        detailIngredients.innerHTML = "";
        card.dataset.ingredients.split(",").forEach(i => {
            const li = document.createElement("li");
            li.innerText = i.trim();
            detailIngredients.appendChild(li);
        });

        detailModal.style.display = "flex";
    });

    card.querySelector(".order-btn").addEventListener("click", () => {
        orderFood.innerText = card.dataset.title;
        orderPrice.innerText = "Price: Rs. " + card.dataset.price;
        orderModal.style.display = "flex";
    });
});

document.getElementById("closeDetail").onclick = () => detailModal.style.display = "none";
document.getElementById("closeOrder").onclick = () => orderModal.style.display = "none";

document.getElementById("confirmOrder").onclick = () => {
    alert("Order placed successfully!");
    orderModal.style.display = "none";
};
