# OOP Lab 03: Sales Analytics

## 📌 สรุปการเรียนรู้วันนี้

วันนี้ได้เรียนรู้การเขียนโปรแกรมด้วย **TypeScript** โดยเน้นการจัดการข้อมูลสินค้าและยอดขายด้วย Array Methods ได้แก่ `filter()`, `map()` และ `reduce()` รวมถึงการเขียน Unit Testing ด้วย Vitest

## 🎯 วัตถุประสงค์การเรียนรู้

1. เรียนรู้การสร้างโปรเจกต์และติดตั้งเครื่องมือ TypeScript
2. เรียนรู้การประกาศ Interface เพื่อกำหนดรูปแบบข้อมูล
3. ฝึกใช้ `filter()` เพื่อคัดกรองข้อมูล
4. ฝึกใช้ `map()` เพื่อแปลงข้อมูลให้อยู่ในรูปแบบที่ต้องการ
5. ฝึกใช้ `reduce()` เพื่อคำนวณยอดรวม
6. เรียนรู้การคำนวณภาษีมูลค่าเพิ่ม (VAT)
7. ฝึกเขียน Unit Testing ด้วย Vitest
8. เรียนรู้แนวคิด Immutability หรือการไม่เปลี่ยนแปลงข้อมูลต้นฉบับ

## 🛠️ เครื่องมือที่ใช้

- Node.js
- npm
- TypeScript
- tsx
- Vitest
- Visual Studio Code

## 📚 เนื้อหาที่เรียน

### 1. Interface

เรียนรู้การใช้ Interface เพื่อกำหนดโครงสร้างข้อมูลสินค้า โดยมีคุณสมบัติดังนี้

```typescript
interface ProductSale {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}
```

### 2. Array.filter()

ใช้สำหรับคัดกรองข้อมูลตามเงื่อนไข เช่น เลือกเฉพาะสินค้าหมวด IT ที่มียอดขายมากกว่า 1,000 บาท

```typescript
sales.filter(
  item =>
    item.category === "IT" &&
    item.price * item.quantity > 1000
);
```

### 3. Array.map()

ใช้สำหรับแปลงข้อมูลสินค้าให้อยู่ในรูปแบบข้อความรายงาน

```typescript
sales.map(
  item =>
    `${item.name} (${item.quantity} ชิ้น): ${item.price * item.quantity} บาท`
);
```

### 4. Array.reduce()

ใช้สำหรับรวมยอดขายทั้งหมด โดยนำราคาสินค้าคูณจำนวนสินค้าแล้วสะสมเป็นยอดรวม

```typescript
const subtotal = sales.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);
```

### 5. การคำนวณ VAT

เรียนรู้การคำนวณภาษีมูลค่าเพิ่ม 7% โดยใช้สูตร

- Subtotal = ยอดรวมก่อนภาษี
- VAT = Subtotal × 0.07
- Grand Total = Subtotal + VAT

ตัวอย่างผลลัพธ์:

| รายการ | จำนวนเงิน |
|---|---:|
| Subtotal | 12,000 บาท |
| VAT 7% | 840 บาท |
| Grand Total | 12,840 บาท |

### 6. Unit Testing ด้วย Vitest

เรียนรู้การทดสอบการทำงานของโปรแกรม เพื่อให้มั่นใจว่าฟังก์ชันทำงานได้ถูกต้อง

กรณีทดสอบทั้งหมด 5 กรณี ได้แก่

1. ทดสอบการกรองสินค้าหมวด IT ที่มียอดขายสูง
2. ทดสอบการจัดรูปแบบรายงานยอดขาย
3. ทดสอบการคำนวณยอดรวมและ VAT
4. ทดสอบการกำหนดอัตรา VAT เอง
5. ทดสอบ Immutability ว่าข้อมูลต้นฉบับไม่ถูกแก้ไข

## 📂 โครงสร้างโปรเจกต์

```text
oop-lab-03/
│
├── node_modules/
├── salesAnalytics.ts
├── salesAnalytics.test.ts
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 วิธีติดตั้งและใช้งาน

### 1. สร้างโปรเจกต์

```bash
mkdir oop-lab-03
cd oop-lab-03
npm init -y
```

### 2. ติดตั้งเครื่องมือ

```bash
npm install -D typescript tsx vitest
```

### 3. รันโปรแกรม

```bash
npx tsx salesAnalytics.ts
```

### 4. ทดสอบโปรแกรม

```bash
npx vitest run
```

## ✅ ผลการเรียนรู้ที่ได้รับ

จากการทำ Lab ในวันนี้ ทำให้เข้าใจการจัดการข้อมูลด้วย Array Methods มากขึ้น สามารถเลือกใช้ Method ให้เหมาะสมกับงานได้ ได้แก่

- `filter()` สำหรับเลือกข้อมูลตามเงื่อนไข
- `map()` สำหรับแปลงข้อมูล
- `reduce()` สำหรับคำนวณและรวมข้อมูล

นอกจากนี้ยังได้เรียนรู้การใช้ TypeScript Interface เพื่อกำหนดรูปแบบข้อมูล และการใช้ Vitest เพื่อทดสอบความถูกต้องของโปรแกรม รวมถึงการรักษาข้อมูลต้นฉบับไม่ให้ถูกแก้ไขโดยไม่จำเป็น

## 💡 สิ่งที่ได้เรียนรู้

การเขียนโปรแกรมไม่ได้มีเพียงการทำให้โปรแกรมทำงานได้เท่านั้น แต่ยังต้องคำนึงถึงความถูกต้องของข้อมูล การจัดการโค้ดให้อ่านง่าย และการทดสอบโปรแกรม เพื่อให้สามารถพัฒนาและบำรุงรักษาได้ในอนาคต

---

**รายวิชา:** Object-Oriented Programming (OOP)  
**หัวข้อ:** Sales Analytics with TypeScript  
**Lab:** 03
