interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  discount?: number;
}

const listProduct: Product[] = [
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

function getFinalPrice(product: Product): number {
  return product.discount ? product.price * (1 - product.discount / 100) : product.price;
}

function printProductInfo(product: Product): void {
  const finalPrice = getFinalPrice(product);
  console.log(`Tên: ${product.name}`);
  console.log(`Giá gốc: ${product.price.toLocaleString()} VND`);
  console.log(`Giá cuối: ${finalPrice.toLocaleString()} VND`);
  console.log(`Danh mục: ${product.category.name}`);
  if (product.discount) {
    console.log(`Giảm giá: ${product.discount}%`);
  }
  console.log("---");
}

function printProductsInfo(products: Product[]): void {
  products.forEach(product => printProductInfo(product));
}

// Ví dụ sử dụng
printProductsInfo(listProduct);