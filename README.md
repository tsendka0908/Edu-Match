# EduMatch

EduMatch-ийн demo-г Next.js + React-ийн app бүтэц рүү оруулж, Supabase-тай
холбох үндсэн тохиргоог бэлдсэн.

## Шаардлага

- Node.js 18.18.0 эсвэл түүнээс дээш
- npm
- Supabase project (өгөгдлийн сантай ажиллах үед)

## Эхлүүлэх

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local` файлд Supabase project-ийн URL болон anon key-г оруулна. `service_role`
key-г frontend-д эсвэл `NEXT_PUBLIC_` нэртэй хувьсагчид хэзээ ч бүү хий.

Хөгжүүлэлтийн сервер `http://localhost:3000` хаяг дээр ажиллана. Серверийн
төлөв болон Supabase тохиргоог `http://localhost:3000/api/health` хаягаар шалгаж
болно. Supabase тохируулаагүй үед demo ажиллах боловч API төлөвт
`"supabase": "not_configured"` гэж харагдана.

## Бүтцийн зураглал

```text
public/demo/             Одоогийн HTML/CSS/JS demo, эх загвараар нь хадгалсан
src/app/                 Next.js App Router, React нүүр хуудас ба API
src/app/api/health/       Серверийн health endpoint
src/lib/supabase/         Supabase сервер клиент
```

Production build шалгах:

```bash
npm run typecheck
npm run build
npm run start
```
