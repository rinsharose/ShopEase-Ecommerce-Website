let cart = [];


// Add product to cart

function addToCart(name, price) {

    const existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(name + " added to cart!");
}


// Update cart

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((product, index) => {

        total += product.price * product.quantity;
        count += product.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>
                    <strong>${product.name}</strong>

                    <br>

                    ₹${product.price} × ${product.quantity}
                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>

        `;
    });

    cartCount.textContent = count;

    cartTotal.textContent = total;
}


// Remove product

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


// Open cart

function openCart() {

    document.getElementById("cart-modal").style.display = "block";
}


// Close cart

function closeCart() {

    document.getElementById("cart-modal").style.display = "none";
}


// Search products

function searchProducts() {

    const searchValue =
        document.getElementById("search")
        .value
        .toLowerCase();

    const products =
        document.querySelectorAll(".product-card");

    products.forEach(product => {

        const productName =
            product.querySelector("h3")
            .textContent
            .toLowerCase();

        if (productName.includes(searchValue)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });
}


// Filter products

function filterProducts() {

    const category =
        document.getElementById("category").value;

    const products =
        document.querySelectorAll(".product-card");

    products.forEach(product => {

        const productCategory =
            product.dataset.category;

        if (
            category === "all" ||
            category === productCategory
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });
}


// Checkout

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert(
        "Order placed successfully! Thank you for shopping with ShopEase."
    );

    cart = [];

    updateCart();

    closeCart();
}