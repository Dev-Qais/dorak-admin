import { useState } from "react";
import { Mail, LockKeyhole } from "lucide-react";

import { Badge, Button, Input, SectionHeading } from "../../../components/ui";
import Brand from "../../../components/brand/Logo";

function Login() {
  const [inputForm, setInputForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  function handleChange(setter) {
    return (event) => {
      const { name, value } = event.target;
      setter((prev) => ({ ...prev, [name]: value }));

      if (error) {
        setError("");
      }
    };
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!inputForm.email.trim() || !inputForm.password.trim()) {
      setError("يرجى إدخال البريد الإلكتروني وكلمة المرور.");
      return;
    }

    setError("");

    // Backend authentication will be connected later.
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-admin px-4 py-8">
      <section className="w-full max-w-[440px] rounded-3xl bg-surface p-6 shadow-card sm:p-10">
        {/* Brand */}
        <header className="flex flex-col items-center gap-3">
          <Brand size="md" isView />

          <Badge variant="primary" size="sm">
            لوحة الإدارة
          </Badge>
        </header>

        {/* Heading */}
        <div className="mb-7 mt-7">
          <SectionHeading
            title="تسجيل دخول الأدمن"
            description="مخصص لمشرفي المنصة فقط"
            size="lg"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="البريد الإلكتروني"
            name="email"
            type="email"
            placeholder="admin@dorak.sy"
            icon={Mail}
            value={inputForm.email}
            onChange={handleChange(setInputForm)}
          />

          <Input
            label="كلمة المرور"
            name="password"
            type="password"
            placeholder="أدخل كلمة المرور"
            icon={LockKeyhole}
            value={inputForm.password}
            onChange={handleChange(setInputForm)}
          />

          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth size="lg" className="rounded-full">
            دخول إلى لوحة التحكم
          </Button>
        </form>
      </section>
    </main>
  );
}

export default Login;
