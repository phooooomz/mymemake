# memake — Minimal Dark Bio Link

เว็บ Bio Link ส่วนตัว ดีไซน์ Minimal Modern Dark พร้อม Admin Dashboard พร้อม Deploy บน Vercel

## ฟีเจอร์

- หน้าสาธารณะ: โปรไฟล์, ลิงก์โซเชียล, เกี่ยวกับฉัน, โปรเจกต์เด่น, ติดต่อ, ฟุตเทอร์
- Floating Bottom Tabbar พร้อม Scroll Spy และ Safe Area
- Admin Dashboard: ล็อกอิน, แดชบอร์ด, จัดการโปรไฟล์, ลิงก์, โปรเจกต์, ตั้งค่า
- การยืนยันตัวตนฝั่งเซิร์ฟเวอร์, รหัสผ่านแฮช, เซสชัน, เส้นทางแอดมินที่ป้องกัน
- Analytics: จำนวนผู้เข้าชม, จำนวนคลิก, ลิงก์ที่คลิกมากที่สุด
- Drag-and-drop เรียงลำดับลิงก์, Featured Link, เปิด/ปิดการแสดงผล
- SEO: Metadata แบบไดนามิก, Open Graph, Twitter Cards, Sitemap, Robots.txt
- รองรับมือถือ, แท็บเล็ต, เดสก์ท็อป (Mobile First)

## สแต็กเทคโนโลยี

- Next.js 15 (App Router), TypeScript, Tailwind CSS
- Prisma ORM, PostgreSQL (Neon / Vercel Postgres)
- Lucide Icons, Kanit Font (Google Fonts)
- Zod + React Hook Form, bcryptjs

## โครงสร้างโปรเจกต์

```
app/                    App Router (หน้าสาธารณะ + แอดมิน + API Route)
  page.tsx              หน้าแรก (Bio Link)
  about/, projects/, socials/, contact/
  admin/
    login/, dashboard/, profile/, links/, projects/, settings/
    layout.tsx
  api/
    auth/login, auth/logout, auth/session
    csrf, links, links/[id], links/reorder
    projects, projects/[id]
    analytics/page-view, click/[id]
  layout.tsx, middleware.ts
components/             UI คอมโพเนนต์ (ui, layout, profile, admin)
lib/                    db, auth, validation, rateLimit, csrf, analytics
prisma/
  schema.prisma         โมเดลฐานข้อมูล (users, sessions, profiles, links, projects, ...)
public/                 ภาพและไอคอน
.env.example            ตัวแปรสภาพแวดล้อมตัวอย่าง
```

## การติดตั้ง ( sviluppo )

```bash
# โคลนรีโพ
git clone https://github.com/phooooomz/mymemake.git
cd mymemake

# ติดตั้งแพ็กเกจ
npm install

# คัดลอกไฟล์ตัวแปรสภาพแวดล้อม
cp .env.example .env
# ตั้งค่า DATABASE_URL และ SESSION_SECRET ใน .env

# สร้างฐานข้อมูล (ต้องมี PostgreSQL แล้ว)
npx prisma db push

# รันเซิร์ฟเวอร์พัฒนา
npm run dev
```

เปิด http://localhost:3000 สำหรับหน้าสาธารณะ และ http://localhost:3000/admin/login สำหรับแอดมิน

## สร้างบัญชีแอดมินครั้งแรก

สร้างผู้ใช้ในฐานข้อมูลผ่าน Prisma Studio หรือสคริปต์:

```bash
npx prisma studio
```

หรือใช้ `npx tsx` กับสคริปต์ที่แฮชรหัสผ่านด้วย bcrypt แล้วสร้างเรคคอร์ดในตาราง `users` ร่วมกับ `profile`

## Environment Variables

ตัวแปรที่ต้องตั้งใน Vercel (หรือ `.env` ในเครื่อง):

| ตัวแปร | คำอธิบาย | ตัวอย่าง |
|---------|-----------|----------|
| `DATABASE_URL` | สตริงเชื่อมต่อ PostgreSQL | `postgresql://...?sslmode=require` |
| `SESSION_SECRET` | คีย์ลับสำหรับเซสชัน | สตริงสุ่มยาว ๆ |
| `NEXT_PUBLIC_SITE_URL` | URL ของเว็บไซต์ | `https://phooooomz.vercel.app` |

ห้ามเก็บรหัสผ่านแอดมินในฟรอนต์เอนด์หรือ LocalStorage รหัสผ่านถูกแฮชและเก็บในฐานข้อมูลเท่านั้น

## สร้างฐานข้อมูล

แนะนำ Neon PostgreSQL หรือ Vercel Postgres:

1. สร้างโปรเจกต์ฐานข้อมูลบน Neon / Vercel Postgres
2. คัดลอก `DATABASE_URL` มาใส่ใน `.env` และ Environment Variables ของ Vercel
3. รัน `npx prisma db push` เพื่อสร้างตารางทั้งหมดตาม `schema.prisma`
4. ข้อมูลคงอยู่หลังจาก Deploy ใหม่เพราะเก็บในฐานข้อมูลภายนอก ไม่ใช่ไฟล์ในเครื่อง

## Deploy บน Vercel

1. Push โค้ดขึ้น GitHub repo `phooooomz/mymemake`
2. เข้า Vercel → Add New Project → เลือกรีโพ `phooooomz/mymemake`
3. ตั้งค่า Environment Variables ตามตารางข้างต้น
4. Deploy จากนั้นตั้งโดเมนเป็น `phooooomz` ตามที่ต้องการ
5. Vercel จะรัน `npm run build` และ `npm run start` อัตโนมัติ

ตรวจสอบว่า:
- ฐานข้อมูลเชื่อมต่อจาก Production ได้ (อนุญาต IP ของ Vercel หรือใช้การเชื่อมต่อแบบเข้ารหัส)
- ไม่มีการเขียนข้อมูลถาวรลงไฟล์ในเครื่อง (โปรเจกต์นี้ใช้ฐานข้อมูลภายนอกเท่านั้น)

## คำสั่งที่มีประโยชน์

```bash
npm run build      ทดสอบ production build
npm run lint       ตรวจสอบ ESLint
npx tsc --noEmit   ตรวจสอบ TypeScript
npx prisma db push ซิงค์สคีมากับฐานข้อมูล
npx prisma studio  เปิดดูข้อมูลในฐานข้อมูล
```

## ข้อจำกัดที่ทราบ

- การสร้างบัญชีแอดมินครั้งแรกยังต้องทำผ่านฐานข้อมูลโดยตรง (Prisma Studio หรือสคริปต์) เพราะยังไม่มีหน้าสมัครสมาชิกแอดมิน
- Analytics เก็บจำนวนครั้งแบบรวม ไม่แยกรายบุคคล (ไม่มีระบบ unique visitor ขั้นสูง)
- อัปโหลดภาพ Avatar และโปรเจกต์ยังใช้เป็น URL ภายนอกเท่านั้น ยังไม่รองรับอัปโหลดไฟล์

## ลิขสิทธิ์

สร้างสำหรับโปรเจกต์ mymemake
