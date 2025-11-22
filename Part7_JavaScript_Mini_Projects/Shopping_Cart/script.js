document.addEventListener("DOMContentLoaded", () => {

    // creating products
    const products = [
        {id: 1, name: "Product 1", price: 29.99},
        {id: 2, name: "Product 2", price: 9.99},
        {id: 3, name: "Product 3", price: 59.99}
    ];

    // creating cart
    const cart = [];

    const productList = document.getElementById("product-list");
    const cartItemsDisplay = document.getElementById("cart-items");
    const emptyCartMsg = document.getElementById("empty-cart");
    const cartTotalMsg = document.getElementById("cart-total");
    const totalPriceDisplay = document.getElementById("total-price");
    const checkoutBtn = document.getElementById("checkout-btn");


    // Loop through each product in the products array and:
        // 1️⃣ Create a new <div> element for that product
        // 2️⃣ Add the product's name, price, and an "Add to Cart" button inside it
        // 3️⃣ Set a data-id on the button (to identify which product it is later)
        // 4️⃣ Finally, append this product <div> to the product list section on the page
    products.forEach(product => {

        // create d div under "product-list" to a show products 
        const productDiv = document.createElement("div");

        productDiv.classList.add("product");
        productDiv.innerHTML = `
        <span>${product.name} - $${product.price.toFixed(2)}</span>
        <button data-id=${product.id}>Add to Cart</button>`;

        productList.appendChild(productDiv);
    });

    productList.addEventListener("click", (e) => {
        if(e.target.tagName === "BUTTON"){
            // get the product id, so that we can filter the products and add them in cart. Coverting it into INT
            const productId = parseInt(e.target.getAttribute("data-id"));

            // comparing the slected id with the product id in array
            const product = products.find(p => p.id === productId);

            addToCart(product);
        }
    })

    function addToCart(product){
        cart.push(product);
        renderCart(cart);
    }

    function renderCart(){
        cartItemsDisplay.innerHTML = "";
        let totalPrice = 0;

        if(cart.length > 0){
            emptyCartMsg.classList.add("hidden");
            cartTotalMsg.classList.remove("hidden");

            cart.forEach((item, index) => {
                totalPrice += item.price;

            // creating a div under "cart-item" to disp;ay products added to cart
            const cartItem = document.createElement("div")
            cartItem.innerHTML = `${item.name} - $${item.price.toFixed(2)}`;

            cartItemsDisplay.appendChild(cartItem);

            totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;
        });
        }
        else{
            emptyCartMsg.classList.remove("hidden");
            totalPriceDisplay.textContent = `$0.00`;
        }
    }


    checkoutBtn.addEventListener("click", () =>{
        cart.length = 0;
        alert("CheckOut Successfull");
        renderCart();
    });

})