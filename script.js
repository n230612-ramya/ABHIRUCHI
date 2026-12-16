// ==================================
// ABHIRUCHI JAVASCRIPT
// ==================================


// 1. SHOPPING CART

let cart = [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


// Add item to cart
document.querySelectorAll(".add-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        displayCart();

        alert(name + " added to your cart!");

    });

});


// Display cart items
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<li class="empty-cart">Your cart is empty.</li>';
    }

    let total = 0;

    cart.forEach(function(item, index) {

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const li = document.createElement("li");

        const itemText = document.createElement("span");
        itemText.textContent =
            item.name + " × " + item.quantity + " — ₹" + itemTotal;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            cart.splice(index, 1);
            displayCart();
        });

        li.appendChild(itemText);
        li.appendChild(removeButton);

        cartItems.appendChild(li);

    });

    cartTotal.textContent = "₹" + total;

}


// 2. CLEAR CART

document.getElementById("clearCart").addEventListener("click", function() {

    cart = [];
    displayCart();

});


// 3. WHATSAPP ORDER

document.getElementById("orderWhatsApp").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add food items to your cart first.");
        return;
    }

    // Replace this with your WhatsApp number.
    // Include country code 91, without + or spaces.
    const phoneNumber = "YOUR_PHONE_NUMBER";

    if (phoneNumber === "YOUR_PHONE_NUMBER") {
        alert("Please add your WhatsApp number in script.js first.");
        return;
    }

    let message = "Hello ABHIRUCHI! I want to place an order:\n\n";

    let total = 0;

    cart.forEach(function(item) {

        const itemTotal = item.price * item.quantity;

        message += item.name + " x " + item.quantity +
                   " = ₹" + itemTotal + "\n";

        total += itemTotal;

    });

    message += "\nTotal Amount: ₹" + total;
    message += "\n\nThank you!";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});


// 4. CUSTOMER FEEDBACK

const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value;

    document.getElementById("feedbackMessage").textContent =
        "Thank you, " + customerName +
        "! Your feedback has been received on this page.";

    feedbackForm.reset();

});


// 5. DARK MODE / LIGHT MODE

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});