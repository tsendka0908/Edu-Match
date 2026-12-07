export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main className="demo-shell">
      <iframe
        className="demo-frame"
        src={`${basePath}/demo/index.html`}
        title="EduMatch demo"
      />
    </main>
  );
}
