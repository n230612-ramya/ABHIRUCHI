// Welcome Greeting
let hour = new Date().getHours();
let greeting = document.getElementById("greeting");

if (greeting) {
    if (hour < 12) {
        greeting.textContent = "Good Morning! Welcome to ABHIRUCHI";
    } else if (hour < 17) {
        greeting.textContent = "Good Afternoon! Welcome to ABHIRUCHI";
    } else {
        greeting.textContent = "Good Evening! Welcome to ABHIRUCHI";
    }
}

// Food Menu
const foods = [
    { name: "Dosa", price: 20, image: "images/dosa.jpeg", description: "Crispy and delicious dosa" },
    { name: "Idli", price: 20, image: "images/idli.jpeg", description: "Soft and fluffy idli" },
    { name: "Vada", price: 25, image: "images/vada.jpeg", description: "Crispy medu vada" },
    { name: "Pongal", price: 30, image: "images/pongal.jpeg", description: "Traditional South Indian pongal" },
    { name: "Uttapam", price: 35, image: "images/uttapam.jpeg", description: "Fresh vegetable uttapam" },
    { name: "South Indian Meals", price: 0, image: "images/meals.jpeg", description: "Traditional South Indian meals" }
];

const foodContainer = document.getElementById("food-container");

if (foodContainer) {
    foods.forEach((food, index) => {
        foodContainer.innerHTML += `
            <article class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
                <p>${food.price ? "₹" + food.price : "Contact for Price"}</p>
                <button onclick="addToCart(${index})">
                    ${food.price ? "Add to Cart" : "Enquire"}
                </button>
            </article>
        `;
    });
}

// Shopping Cart
let cart = [];

function addToCart(index) {
    if (foods[index].price === 0) {
        alert("Please contact us for South Indian Meals price.");
        return;
    }

    let item = cart.find(product => product.name === foods[index].name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ ...foods[index], quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (cartCount) cartCount.textContent = count;

    if (cartItems) {
        cartItems.innerHTML = "";

        cart.forEach((item, index) => {
            cartItems.innerHTML += `
                <p>
                    ${item.name} - ₹${item.price} × ${item.quantity}
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <button onclick="removeItem(${index})">Remove</button>
                </p>
            `;
        });
    }

    if (totalElement) totalElement.textContent = total;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

// WhatsApp Order
function orderWhatsApp() {
    if (cart.length === 0) {
        alert("Please add food items to your cart first!");
        return;
    }

    let message = "Hello ABHIRUCHI! I want to order:\n\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    message += `\nTotal Amount: ₹${total}`;

    let url = "https://wa.me/917093625215?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

// Contact Form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;

        let subject = "ABHIRUCHI Customer Enquiry";

        let body = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;

        let mailURL = "mailto:chandakaramyasri29@gmail.com?subject="
            + encodeURIComponent(subject)
            + "&body=" + encodeURIComponent(body);

        window.location.href = mailURL;
    });
}

// Current Year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// Initial Cart Display
updateCart();