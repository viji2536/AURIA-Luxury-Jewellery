
// AURIA - LUXURY JEWELS
// Shopping Cart System

let cart = [];


// 1. ADD TO CART

function addToCart(name, price) {

    let existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();

    alert(name + " added to your cart!");
}


// 2. BUY NOW

function buyNow(name, price) {

    cart = [];

    cart.push({
        name: name,
        price: price,
        quantity: 1
    });

    displayCart();

    goToCheckout();
}


// 3. DISPLAY CART

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    let cartTotal = document.getElementById("cart-total");

    let cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-message">Your cart is empty.</p>';

    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        count += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div>
                    <h3>${item.name}</h3>

                    <p>Price: ₹${item.price}</p>

                    <p>Subtotal: ₹${itemTotal}</p>
                </div>

                <div>

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <button class="remove-btn"
                        onclick="removeFromCart(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });

    cartTotal.innerText = total;

    cartCount.innerText = count;

    document.getElementById("checkout-total").innerText = total;

}


// 4. CHANGE QUANTITY

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    displayCart();

}


// 5. REMOVE PRODUCT

function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();

}


// 6. PROCEED TO CHECKOUT

function goToCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add a product.");

        return;

    }

    displayCart();

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });

}


// 7. PLACE ORDER

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let customerName = document.getElementById("customer-name").value;

    alert("Thank you " + customerName + "! Your demo order is successful.");

    document.getElementById("success").style.display = "block";

    document.getElementById("checkout").style.display = "none";

    document.getElementById("cart").style.display = "none";

    cart = [];

    displayCart();

    document.getElementById("success").scrollIntoView({
        behavior: "smooth"
    });

});


// 8. INITIAL DISPLAY

displayCart();

// PRODUCT CATEGORY FILTER

function filterCategory(category) {

    let products = document.querySelectorAll(".product-card");

    let searchInput = document.getElementById("searchInput");

    // Clear search when selecting a category
    searchInput.value = "";

    products.forEach(function(product) {

        let productCategory = product.getAttribute("data-category");

        if (category === "all" || productCategory === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}
function addToWishlist(productName) {
    if (wishlist.includes(productName)) {
        alert("Already in your wishlist!");
    } else {
        wishlist.push(productName);
        displayWishlist();
        alert(productName + " added to your wishlist!");
    }
}

function displayWishlist() {
    let wishlistItems = document.getElementById("wishlist-items");

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is empty.</p>";
        return;
    }

    wishlist.forEach(function(item) {
        wishlistItems.innerHTML += `
            <div class="wishlist-item">
                <span>${item}</span>
                <button onclick="removeFromWishlist('${item}')">Remove</button>
            </div>
        `;
    });
}

function removeFromWishlist(productName) {
    wishlist = wishlist.filter(item => item !== productName);
    displayWishlist();
}
function clearWishlist() {
    if (wishlist.length === 0) {
        alert("Your wishlist is already empty!");
        return;
    }

    wishlist = [];
    displayWishlist();

    alert("Wishlist cleared successfully!");
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
window.addEventListener("load", function() {
    document.getElementById("loader").style.display = "none";
});
function subscribeNewsletter() {

    let email = document.getElementById("newsletter-email").value;

    if (email === "") {
        alert("Please enter your email address!");
        return;
    }

    alert("Thank you for subscribing to AURIA!");

    document.getElementById("newsletter-email").value = "";
}
function showProductDetails(name, description, price) {
    document.getElementById("modal-name").innerText = name;

    document.getElementById("modal-description").innerText = description;

    document.getElementById("modal-price").innerText = "Price: ₹" + price;

    document.getElementById("product-modal").style.display = "flex";
}

function closeProductDetails() {
    document.getElementById("product-modal").style.display = "none";
}
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    let button = document.getElementById("theme-toggle");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("auria-theme", "dark");
        button.innerText = "☀️ Light Mode";
    } else {
        localStorage.setItem("auria-theme", "light");
        button.innerText = "🌙 Dark Mode";
    }
}
window.addEventListener("DOMContentLoaded", function() {

    let savedTheme = localStorage.getItem("auria-theme");
    let button = document.getElementById("theme-toggle");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        button.innerText = "☀️ Light Mode";
    } else {
        button.innerText = "🌙 Dark Mode";
    }

});
function toggleMenu() {
    let navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("active");
}
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.querySelector(".nav-links").classList.remove("active");
    });
});
