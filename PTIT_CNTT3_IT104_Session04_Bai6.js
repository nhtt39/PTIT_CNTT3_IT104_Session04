var listProduct = [
    {
        id: "1",
        name: "Áo sơ mi",
        price: 300000,
        category: { id: "1", name: "Quần áo" },
        discount: 10
    },
    {
        id: "2",
        name: "Giày dép",
        price: 500000,
        category: { id: "2", name: "Giày dép" }
    },
    {
        id: "3",
        name: "Điện thoại",
        price: 10000000,
        category: { id: "3", name: "Điện tử" },
        discount: 20
    }
];
function getFinalPrice(product) {
    return product.discount ? product.price * (1 - product.discount / 100) : product.price;
}
function printProductInfo(product) {
    var finalPrice = getFinalPrice(product);
    console.log("T\u00EAn: ".concat(product.name));
    console.log("Gi\u00E1 g\u1ED1c: ".concat(product.price.toLocaleString(), " VND"));
    console.log("Gi\u00E1 cu\u1ED1i: ".concat(finalPrice.toLocaleString(), " VND"));
    console.log("Danh m\u1EE5c: ".concat(product.category.name));
    if (product.discount) {
        console.log("Gi\u1EA3m gi\u00E1: ".concat(product.discount, "%"));
    }
    console.log("---");
}
function printProductsInfo(products) {
    products.forEach(function (product) { return printProductInfo(product); });
}
// Ví dụ sử dụng
printProductsInfo(listProduct);
