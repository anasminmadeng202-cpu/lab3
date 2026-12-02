interface ProductSale {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

// ข้อมูลจำลองสินค้า 8 รายการ
const salesData: ProductSale[] = [
  { id: 1, name: "Laptop", category: "IT", price: 2000, quantity: 2 },
  { id: 2, name: "Mouse", category: "IT", price: 500, quantity: 1 },
  { id: 3, name: "Keyboard", category: "IT", price: 800, quantity: 2 },
  { id: 4, name: "Monitor", category: "IT", price: 3000, quantity: 2 },
  { id: 5, name: "Chair", category: "Furniture", price: 1500, quantity: 1 },
  { id: 6, name: "Desk", category: "Furniture", price: 2000, quantity: 1 },
  { id: 7, name: "Notebook", category: "Stationery", price: 100, quantity: 5 },
  { id: 8, name: "Printer", category: "IT", price: 1000, quantity: 1 }
];

// ตัวอย่างการใช้ filter()
function getHighValueITSales(
  sales: ProductSale[],
  minTotal = 1000
): ProductSale[] {
  return sales.filter(
    item =>
      item.category === "IT" &&
      item.price * item.quantity > minTotal
  );
}

// TODO 1: ใช้ map()
function formatSalesReport(sales: ProductSale[]): string[] {
  return sales.map(
    item =>
      `${item.name} (${item.quantity} ชิ้น): ${item.price * item.quantity} บาท`
  );
}

// TODO 2: ใช้ reduce()
function calculateTotalWithVat(
  sales: ProductSale[],
  vatRate = 0.07
): {
  subtotal: number;
  vat: number;
  grandTotal: number;
} {
  const subtotal = Number(
    sales.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ).toFixed(2)
  );

  const vat = Number((subtotal * vatRate).toFixed(2));

  const grandTotal = Number((subtotal + vat).toFixed(2));

  return { subtotal, vat, grandTotal };
}

// แสดงผลลัพธ์
console.log("=== Sales Report ===");
console.log(formatSalesReport(salesData));

console.log("\n=== High Value IT Sales ===");
console.log(getHighValueITSales(salesData));

console.log("\n=== Total with VAT ===");
console.log(calculateTotalWithVat(salesData));