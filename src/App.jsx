import "./App.css";

function App() {
  return (
    <>
      <section
        id="center"
        className="bg-[var(--bg-admin)] min-h-screen flex flex-col items-center justify-center"
      >
        <h1 className="text-[var(--text-primary)] text-3xl font-bold">
          مرحبا بكم في <span className="font-brand">DORAK Admin</span>
        </h1>
        <p className="text-[var(--text-muted)]">
          هذا هو لوحة التحكم الخاصة بك لإدارة تطبيق{" "}
          <span className="font-brand">DORAK</span>. يمكنك استخدام هذه الواجهة
          لإدارة المستخدمين، المحتوى، والإعدادات الأخرى للتطبيق.
        </p>
      </section>
    </>
  );
}

export default App;
