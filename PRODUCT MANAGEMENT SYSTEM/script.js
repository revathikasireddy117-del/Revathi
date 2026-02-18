// Load products from localStorage
let products = JSON.parse(localStorage.getItem("products")) || [];

// Show products when page loads
displayProducts();

// Add product
document.getElementById("productForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;

    let product = {
        name: name,
        price: price,
        quantity: quantity
    };

    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));

    displayProducts();
    document.getElementById("productForm").reset();
});

// Display products
function displayProducts() {
    let productList = document.getElementById("productList");
    productList.innerHTML = "";

    products.forEach((product, index) => {
        productList.innerHTML += `
            <tr>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>${product.quantity}</td>
                <td><button onclick="deleteProduct(${index})">Delete</button></td>
            </tr>
        `;
    });
}

// Delete product
function deleteProduct(index) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}