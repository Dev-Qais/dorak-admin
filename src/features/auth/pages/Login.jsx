import { useState } from "react";
import { Mail, LockKeyhole } from "lucide-react";

import { Badge, Button, Input, SectionHeading } from "../../../components/ui";
import Brand from "../../../components/brand/Logo";
import useAdminLogin from "../../../hooks/auth/useAdminLogin";

function Login() {
  const [inputForm, setInputForm] = useState({
    identifier: "",
    password: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});

  const loginMutation = useAdminLogin();

  const isLoading = loginMutation.isPending;

  function handleChange(event) {
    const { name, value } = event.target;

    setInputForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    if (loginMutation.isError) {
      loginMutation.reset();
    }
  }

  function validateForm() {
    const errors = {};
    const identifier = inputForm.identifier.trim();
    const password = inputForm.password;

    if (!identifier) {
      errors.identifier = "يرجى إدخال البريد الإلكتروني أو رقم الهاتف.";
    } else {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);

      const isPhone =
        /^\+?[\d\s()-]+$/.test(identifier) &&
        identifier.replace(/\D/g, "").length >= 7 &&
        identifier.replace(/\D/g, "").length <= 15;

      if (!isEmail && !isPhone) {
        errors.identifier = "يرجى إدخال بريد إلكتروني أو رقم هاتف صحيح.";
      }
    }

    if (!password.trim()) {
      errors.password = "يرجى إدخال كلمة المرور.";
    }

    setFieldErrors(errors);

    return Object.keys(errors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    loginMutation.reset();

    if (!validateForm()) return;

    loginMutation.mutate({
      identifier: inputForm.identifier.trim(),
      password: inputForm.password,
    });
  }

  const serverError = loginMutation.error?.response?.data;

  const serverFieldErrors = serverError?.details?.reduce((errors, detail) => {
    const field =
      detail.field === "email" || detail.field === "phone"
        ? "identifier"
        : detail.field;

    errors[field] = detail.messages?.join(" ") || "قيمة غير صالحة.";

    return errors;
  }, {});

  const displayedErrors = {
    ...fieldErrors,
    ...serverFieldErrors,
  };

  const hasServerFieldErrors =
    serverFieldErrors && Object.keys(serverFieldErrors).length > 0;

  const displayedFormError = hasServerFieldErrors
    ? ""
    : serverError?.message ||
      (loginMutation.isError
        ? "تعذر الاتصال بالخادم، يرجى المحاولة مرة أخرى."
        : "");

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
            label="البريد الإلكتروني أو رقم الهاتف"
            name="identifier"
            type="text"
            placeholder="أدخل إيميلك أو رقم هاتفك"
            icon={Mail}
            value={inputForm.identifier}
            onChange={handleChange}
            error={displayedErrors.identifier}
            disabled={isLoading}
            autoComplete="username"
          />

          <Input
            label="كلمة المرور"
            name="password"
            type="password"
            placeholder="أدخل كلمة المرور"
            icon={LockKeyhole}
            value={inputForm.password}
            onChange={handleChange}
            error={displayedErrors.password}
            disabled={isLoading}
            autoComplete="current-password"
          />

          {/* General Error */}
          {displayedFormError && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
            >
              {displayedFormError}
            </p>
          )}

          <Button
            type="submit"
            fullWidth
            size="lg"
            className="rounded-full"
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? "جارٍ تسجيل الدخول..." : "دخول إلى لوحة التحكم"}
          </Button>
        </form>
      </section>
    </main>
  );
}

export default Login;
