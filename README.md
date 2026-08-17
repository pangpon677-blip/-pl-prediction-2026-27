# Premier League Prediction 2026/27

โปรเจกต์ Fan Prediction แยก User / Admin และเตรียมโครงสร้างสำหรับ Google Sheets

## ทดลองทันที
- เปิด `index.html`
- User: `predict.html`
- Admin: `admin.html`
- Demo Admin: username `admin`, password `PL2026`

ข้อมูล Demo จะถูกเก็บใน localStorage ของเบราว์เซอร์

## เชื่อม Google Sheets ฟรี
1. สร้าง Google Sheet ใหม่
2. Extensions > Apps Script
3. วางโค้ดจาก `Code.gs`
4. Deploy > New deployment > Web app
5. ตั้ง Execute as: Me
6. ตั้ง Who has access ตามตัวเลือกบัญชีของคุณ
7. นำ Web App URL มาใส่ใน `APPS_SCRIPT_URL` ใน `app.js`

> สำหรับการใช้งานจริง ไม่ควรใช้ password แบบฝังใน JavaScript เพราะผู้ใช้สามารถเปิดดู source ได้ ควรใช้ระบบ authentication ฝั่ง server/Google OAuth หากต้องการความปลอดภัยจริง

## GitHub Pages
อัปโหลดไฟล์ทั้งหมดขึ้น repository แล้วเปิด Settings > Pages > Deploy from branch
