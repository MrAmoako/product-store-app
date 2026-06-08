let products = JSON.parse(localStorage.getItem("products")) || [];
let editingId = null; //  important for update mode

const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const categoryInput = document.getElementById('category');
const stockInput = document.getElementById('stock');
const searchInput = document.getElementById('searchInput');
const button = document.getElementById('addBtn');
const container = document.getElementById('container');


// CREATE / UPDATE BUTTON
button.addEventListener('click', () => {

    const newProduct = {
        id: editingId ? editingId : Date.now(),
        name: nameInput.value.toLowerCase(),
        price: Number(priceInput.value),
        category: categoryInput.value.toLowerCase(),
        stock: Number(stockInput.value),
    };

    if (editingId) {
        // UPDATE MODE
        products = products.map(product => {
            if (product.id === editingId) {
                return newProduct;
            }
            return product;
        });

        editingId = null; // reset edit mode
    } else {
        //  CREATE MODE
        products.push(newProduct);

        localStorage.setItem("products", JSON.stringify(products));
    }

     localStorage.setItem("products", JSON.stringify(products));

    displayProducts(products);
    updateStats();
    // clear inputs
    nameInput.value = '';
    priceInput.value = '';
    categoryInput.value = '';
    stockInput.value = '';
});



//  DISPLAY PRODUCTS
function displayProducts(productsArray) {
    container.innerHTML = productsArray.map(product => {
        return `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>💲${product.price}</p>
            <p>${product.category}</p>
            <p class="stock">Stock: ${product.stock}</p>

            <button class="editBtn" data-id="${product.id}">edit</button>
            <button class="deleteBtn" data-id="${product.id}">delete</button>
        </div>
        `;
    }).join('');
}



// SEARCH
searchInput.addEventListener('input', () => {

    const search = searchInput.value.toLowerCase();

    const filteredSearch = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    displayProducts(filteredSearch);
});



// DELETE + EDIT
container.addEventListener('click', (event) => {

    const id = Number(event.target.dataset.id);

    // DELETE
    if (event.target.classList.contains('deleteBtn')) {

        products = products.filter(product => product.id !== id);

        displayProducts(products);
        updateStats();
        localStorage.setItem("products", JSON.stringify(products));
    }

    // EDIT
    if (event.target.classList.contains('editBtn')) {

        const product = products.find(p => p.id === id);

        nameInput.value = product.name;
        priceInput.value = product.price;
        categoryInput.value = product.category;
        stockInput.value = product.stock;

        editingId = id; // switch to edit mode
    }
});

function updateStats() {

    // TOTAL PRODUCTS
    document.getElementById("total").textContent = products.length;

    // TOTAL VALUE (price × stock)
    const totalValue = products.reduce((sum, product) => {
        return sum + (product.price * product.stock);
    }, 0);

    document.getElementById("value").textContent = totalValue;

    // UNIQUE CATEGORIES
    const categories = new Set(products.map(p => p.category));

    document.getElementById("cats").textContent = categories.size;
}

displayProducts(products);
updateStats();
