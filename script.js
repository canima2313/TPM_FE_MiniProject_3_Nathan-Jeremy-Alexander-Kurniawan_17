function displayprod(){
    //get data from API
    fetch('https://fakestoreapi.com/products')
        .then(res => {
            if (!res.ok) {
                console.log("Bad request");
                return;
            }
            return res.json();
        })
        .then(data => {
            console.log(data);
            let container = document.getElementById('products-container');
            if(!container){
                console.log('Container not found');
                return;
            }
            container.innerHTML = '';
            if(data.length === 0){
                container.innerHTML = '<p>No products yet</p>';
                return;
            }
            data.forEach(product => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <span style="display: flex; align-items: center;" class="card-title">
                        <img
                        src="${product.image}"
                        width="40px"
                        height="40px"
                        style="margin: 15px;"
                        />
                        <p>${product.title}</p>
                    </span>
                    <div class="texts">
                        <p><span style="font-weight: bold;">Category:</span> ${product.category}</p>
                        <p><span style="font-weight: bold;">Price:</span> $ ${product.price}</p>
                        <p><span style="font-weight: bold;">Desc:</span> ${product.description}</p>
                        <div class="card_bottom">
                            <hr>
                            <span style="display: flex; align-items: center; justify-content: end; margin-bottom: 10px;">
                                <button class="edit" data-id="${product.id}">
                                    <img src="pics/Text.png"/>
                                </button>
                                <button class="remove" data-id="${product.id}">
                                    <img src="pics/Link_margin.png"/>
                                </button>
                            </span>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
        })
        .catch(error => {
            console.log("Something went wrong");
        });
}

function deleteitem(){
    console.log(2);
}