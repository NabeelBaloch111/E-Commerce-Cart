const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 25000 },
    { id: 3, name: "Headphones", price: 5000 }
];

const newProduct = {
    id: 4,
    name: "Keyboard",
    price: 3000
};

const updatedProducts = [...products, newProduct];

function showProducts() {

    let output = "<h2>Products List</h2>";

    updatedProducts.forEach(product => {
        output += `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p><strong>ID:</strong> ${product.id}</p>
            <p><strong>Price:</strong> Rs. ${product.price}</p>
        </div>
        `;
    });

    const { name, price } = updatedProducts[0];

    output += `
    <div class="destructuring-box">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Price:</strong> Rs. ${price}</p>
    </div>
    `;

    document.getElementById("output").innerHTML = output;
}