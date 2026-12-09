# EduMatch

EduMatch-ийн demo-г Next.js + React-ийн app бүтэц рүү оруулж, Supabase-тай
холбох үндсэн тохиргоог бэлдсэн. Өөрийгөө таних тест нь сонирхол, чадвар,
ажлын хэв маяг, үнэт зүйлсийг хамарсан 16 асуулттай.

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

Хөгжүүлэлтийн сервер `http://localhost:3000` хаяг дээр ажиллана. Build үед
үүсэх health мэдээллийг `http://localhost:3000/api/health.json` хаягаар шалгаж
болно. Supabase тохируулаагүй үед demo ажиллах боловч health мэдээлэлд
`"supabase": "not_configured"` гэж харагдана.

## Бүтцийн зураглал

```text
public/demo/             Одоогийн HTML/CSS/JS demo, эх загвараар нь хадгалсан
src/app/                 Next.js App Router, React нүүр хуудас ба API
src/app/api/health.json/  Build үед үүсэх статик health мэдээлэл
src/lib/supabase/         Supabase сервер клиент
```

Production build шалгах:

```bash
npm run typecheck
npm run build
```

## GitHub Pages

`main` branch руу push хийхэд `.github/workflows/deploy-pages.yml` workflow
Next.js-ийг static export болгон build хийгээд GitHub Pages-д автоматаар
нийтэлнэ. `NEXT_PUBLIC_BASE_PATH=/Edu-Match` нь project Pages URL-д шаардлагатай.

GitHub repository-ийн **Settings → Pages → Build and deployment → Source** дээр
**GitHub Actions**-ийг сонгосон эсэхийг шалгана. Амжилттай deploy болсны дараа
сайт `https://tsendka0908.github.io/Edu-Match/` хаяг дээр нээгдэнэ.

GitHub Pages нь static hosting тул Next.js-ийн динамик server/API runtime ажиллахгүй.
`/api/health.json` нь build үед гардаг static JSON; Supabase-ийн сервер үйлдэлд
тусдаа Node.js runtime/server deployment шаардлагатай.
