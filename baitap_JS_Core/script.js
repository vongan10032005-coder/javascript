class Product {
    constructor(id, title, price, brand) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.brand = brand;
    }
}
const ProductApp = {
    productList: [],
    initData: function(apiData) {
        this.productList = apiData.map(item => {
            return new Product(item.id, item.title, item.price, item.brand);
        });
        this.render(); 
    },
    render: function() {
        const tbody = document.getElementById('productTableBody');
        let htmlRows = this.productList.map(p => {
            return `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.title}</td>
                    <td>${p.price}</td>
                    <td>${p.brand}</td>
                </tr>
            `;
        });
        tbody.innerHTML = htmlRows.join('');
    }
};
fetch('https://dummyjson.com/products')
    .then(res => res.json())
    .then(data => {
        ProductApp.initData(data.products);
    });