let products = []
const nameInput = document.getElementById('name')
const priceInput = document.getElementById('price')
const categoryInput= document.getElementById('category')
const stockInput = document.getElementById('stock')
const searchInput= document.getElementById('searchInput')
const button = document.getElementById('addBtn')
const container = document.getElementById('container')


button.addEventListener('click', () => {
const newProduct = {
  id: Date.now(),
  name: nameInput.value.toLowerCase(),
  price: Number(priceInput.value),
  category: categoryInput.value.toLowerCase(),
  stock: Number(stockInput.value),
}
    products.push(newProduct);
    console.log(products);
    displayProducts(products);
    nameInput.value ='';
    priceInput.value ='';
    categoryInput.value ='';
    stockInput.value ='';
})


function displayProducts(productsArray) {
    container.innerHTML = productsArray.map(product => {
        return `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>💲${product.price}</p>
            <p>${product.category}</p>
            <p class="stock">Stock: ${product.stock}</p>
        </div>
        `;
    }).join('');
}

searchInput.addEventListener('input', () => {
   const search = searchInput.value;
   const filteredSearch = products.filter(
    product => product.name.toLowerCase().includes(search)
   );

   displayProducts(filteredSearch);
});





