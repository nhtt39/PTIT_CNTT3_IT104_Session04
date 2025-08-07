function calculateOrderTotal(order) {
    var total = 0;
    for (var _i = 0, _a = order.items; _i < _a.length; _i++) {
        var item = _a[_i];
        total += item.product.price * item.quantity;
    }
    return total;
}
function printOrder(order) {
    console.log("\u0110\u01A1n h\u00E0ng: #".concat(order.orderId));
    console.log("Kh\u00E1ch h\u00E0ng: ".concat(order.customerName));
    console.log("S\u1EA3n ph\u1EA9m:");
    for (var _i = 0, _a = order.items; _i < _a.length; _i++) {
        var item = _a[_i];
        console.log("- ".concat(item.product.name, " x ").concat(item.quantity, " \u2192 ").concat(item.product.price * item.quantity, " VND"));
    }
    console.log("T\u1ED5ng c\u1ED9ng: ".concat(calculateOrderTotal(order), " VND"));
    if (order.note) {
        console.log("Ghi ch\u00FA: ".concat(order.note));
    }
}
var order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        { product: { id: "1", name: "Áo sơ mi", price: 500000 }, quantity: 2 },
        { product: { id: "2", name: "Quần tây", price: 400000 }, quantity: 1 }
    ],
    note: "Giao sau 18h"
};
printOrder(order);
