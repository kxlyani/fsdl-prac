const grid = document.getElementById("product-grid")
let cart = []

const products = [
  { "id":1, "name":"Wireless Headphones", "price":1299, "emoji":"🎧", "color":"#ede9fe" },
  { "id":2, "name":"Smart Watch", "price":2499, "emoji":"⌚", "color":"#fef9c3" },
  { "id":3, "name":"Running Shoes", "price":999, "emoji":"👟", "color":"#fce7f3" },
  { "id":4, "name":"Laptop Stand", "price":599, "emoji":"💻", "color":"#e0f2fe" },
  { "id":5, "name":"Mechanical Keyboard", "price":1799, "emoji":"⌨️", "color":"#dcfce7" },
  { "id":6, "name":"Gaming Mouse", "price":899, "emoji":"🖱️", "color":"#fee2e2" }
]

products.forEach(p => {
    grid.innerHTML += `
        <div class="product-card">
            <div class="product-image">
                ${p.emoji}
            </div>
            <h3>${p.name}</h3>
            <p>price: ${p.price}</p>
            <button onClick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `
})

function addToCart(id){
    const product = products.find(p => id === p.id);
    cart.push(product);
    console.log(cart)
    displayCart();
}

function displayCart() {
    const cartBox = document.getElementById("product-cart");

    cartBox.innerHTML = ""; // clear previous items

    let sum = 0;

    cart.forEach((c, index) => {
        sum += c.price;

        cartBox.innerHTML += `
            <div class="cart-item">
                ${c.name} - ₹${c.price}
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    // show total
    cartBox.innerHTML += `<h3>Total: ₹${sum}</h3>`;
}

function removeItem(index){
    cart.splice(index, 1);
    displayCart();
}

function updateProfile(){
    const name = document.getElementById("input-name").value
    const email = document.getElementById("input-email").value
    const bio = document.getElementById("input-bio").value
    const role = document.getElementById("input-role").value

    document.getElementById("pc-name").textContent = name;
    document.getElementById("pc-email").innerText = email;
    document.getElementById("pc-bio").innerText = bio;
    document.getElementById("pc-role").innerText = role;
}