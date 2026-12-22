# แอพทริปปักกิ่ง 14–18 ม.ค. 2570 (เวอร์ชันติดตั้งลงเครื่อง)

## วิธีเอาขึ้น GitHub Pages
1. เข้า github.com → ปุ่ม **New repository** → ตั้งชื่อ เช่น `beijing-trip` → เลือก **Public** → Create
2. ในหน้า repo กด **Add file → Upload files** → ลากไฟล์และโฟลเดอร์ทั้งหมดในโฟลเดอร์นี้ (index.html, sw.js, manifest.webmanifest, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, reminders.ics, trip.ics, โฟลเดอร์ img, icons, vendor) → **Commit changes**
3. ไปที่ **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main** / **(root)** → Save
4. รอ 1–2 นาที จะได้ลิงก์ `https://<ชื่อผู้ใช้>.github.io/beijing-trip/`

## ติดตั้งลงมือถือ
- iPhone: เปิดลิงก์ใน **Safari** → ปุ่มแชร์ → **เพิ่มไปยังหน้าจอโฮม**
- Android: เปิดใน **Chrome** → เมนู ⋮ → **ติดตั้งแอพ / เพิ่มไปยังหน้าจอหลัก**
- เปิดแอพจากไอคอน 1 ครั้งตอนมีเน็ต แอพจะเก็บไฟล์ไว้ในเครื่อง หลังจากนั้นใช้ได้แม้ออฟไลน์

## อัปเดตแอพภายหลัง
เมื่อได้ไฟล์ zip ใหม่ ให้แตกไฟล์แล้วอัปโหลดทับของเดิมทั้งหมด (Add file → Upload files) เลขเวอร์ชันใน `sw.js` เปลี่ยนให้แล้วในไฟล์ใหม่ทุกครั้ง จากนั้นรอ 1–2 นาที แล้วปิด-เปิดแอพบนมือถือตอนมีเน็ต

หมายเหตุ: ถ้าใช้ซิมจีน github.io อาจเข้าไม่ได้ ควรติดตั้งให้เสร็จก่อนบิน หรือใช้ eSIM/โรมมิ่งไทย

