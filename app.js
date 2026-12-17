//----------- P1: ข้อมูลอุปกรณ์------------
const equipments = [
    {id:1, name: "กล้อง Cannon EOS E50 ", category : "กล้อง" ,status:"available"},
    {id:2, name: "ขาตั้งกล้อง", category: " กล้อง",status:"borrowed"},
    {id:3, name: "โปรเจกเตอร์ Epson",catgory :"นำเสนอ",status:"available"},
    {id:4,name: "ไมโครโฟนร้สาย",category:"เสียง",status:"availabla"},
    {id:5,name: "Arduuino Uno Kit",category:"อิเล็กทรอนิกส์",status:"borrwed"},
    {id:6,name: "โน้ตบุ๊ก",category:"คอมพิวเตอร์",status:"availabla"},
];

console.table(equipments);