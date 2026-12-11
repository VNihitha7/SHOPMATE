document.addEventListener("DOMContentLoaded", () => {

    function renderCart() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const container = document.getElementById("cartItemsContainer");
        const totalPriceEl = document.getElementById("totalPrice");
        const totalItemsEl = document.getElementById("totalItems");

        let totalPrice = 0;
        let totalItems = 0;

        container.innerHTML = "";

        if (cart.length === 0) {
            container.innerHTML = `<p class="empty-cart-message">Your cart is empty.</p>`;
            return;
        }

        cart.forEach(item => {
            const div = document.createElement("div");
            div.classList.add("cart-item");

            div.innerHTML = `
                <img src="${item.product.image}" alt="${item.product.name}">
                
                <div class="cart-details">
                    <h3>${item.product.name}</h3>
                    <p>${item.product.description || ""}</p>
                    <div class="cart-price">₹${item.product.price}</div>
                </div>

                <div class="right-actions">
                    <div class="qty-controls">
                        <button class="qty-minus" data-id="${item.id}">-</button>
                        <span class="qty-number">${item.qty}</span>
                        <button class="qty-plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-btn" data-id="${item.id}">Remove</button>
                </div>
            `;

            container.appendChild(div);

            totalItems += item.qty;
            totalPrice += item.product.price * item.qty;
        });

        totalItemsEl.textContent = totalItems;
        totalPriceEl.textContent = `₹${totalPrice}`;
    }


    document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
        const id = parseInt(e.target.dataset.id);
        if (!id) return;

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const index = cart.findIndex(i => i.id === id);

        if (index === -1) return;

        if (e.target.classList.contains("qty-plus")) {
            cart[index].qty++;
        } 
        else if (e.target.classList.contains("qty-minus")) {
            if (cart[index].qty > 1) cart[index].qty--;
            else cart.splice(index, 1);
        }
        else if (e.target.classList.contains("remove-btn")) {
            cart.splice(index, 1);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    });

    renderCart();
});