# توصيف مشروع Dorak Admin

## 1. نظرة عامة

**Dorak Admin** واجهة ويب إدارية عربية لإدارة منصة دورك. تتيح الواجهة متابعة إحصائيات المنصة والطلبات، وإدارة التصنيفات والمنتجات/الباقات والمستخدمين. هذا المستودع يحتوي تطبيق الواجهة الأمامية فقط؛ يتصل بواجهة API خارجية ولا يحتوي على كود الخادم أو قاعدة البيانات.

التطبيق مبني باستخدام React وVite، ويستخدم React Router للمسارات، وTanStack Query لجلب البيانات وتحديثها، وZustand لحالة المصادقة، وAxios للاتصال بالخادم. الواجهة باتجاه RTL، وتستخدم Tailwind CSS 4 ونظام ألوان وخطوط خاصاً بالعلامة.

## 2. التقنيات والمكتبات

| المكتبة/الأداة | الاستخدام |
| --- | --- |
| React وReact DOM | بناء واجهة التطبيق وتشغيلها في المتصفح. |
| Vite و`@vitejs/plugin-react` | خادم التطوير، وتجميع نسخة الإنتاج، وتحديث HMR. |
| `@tailwindcss/vite` وTailwind CSS 4 | تنسيق الواجهة عبر أصناف Tailwind وتعريف إعدادات المظهر في CSS. |
| `react-router-dom` | تعريف صفحات التطبيق والتنقل بينها وحماية المسارات. |
| `@tanstack/react-query` | إدارة استعلامات ومتحولات API، والتخزين المؤقت وإعادة الجلب بعد التغييرات. |
| Axios | إعداد عميل HTTP مركزي، وإضافة التوكن وتجديده ومعالجة أخطاء المصادقة. |
| Zustand و`zustand/middleware` | تخزين بيانات المصادقة في حالة مشتركة مع حفظ refresh token في `sessionStorage`. |
| `lucide-react` | أيقونات الواجهة. |
| ESLint وملحقاته | فحص JavaScript/JSX وقواعد React Hooks وReact Refresh. |

إصدارات الاعتماديات الدقيقة موثقة في `package-lock.json`. المشروع JavaScript/JSX وليس TypeScript، ولا يحتوي `package.json` على أمر اختبار مُعرّف.

## 3. التشغيل والبناء

يتطلب المشروع Node.js وnpm. بعد استنساخ المستودع:

```bash
npm install
npm run dev
```

الأوامر المعرفة في `package.json`:

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل خادم تطوير Vite. |
| `npm run build` | إنشاء نسخة الإنتاج داخل `dist`. |
| `npm run preview` | معاينة نسخة الإنتاج المجمّعة محلياً. |
| `npm run lint` | تشغيل ESLint على المشروع. |

للاتصال بالخادم، يقرأ عميل Axios المتغير `VITE_API_BASE_URL`، ويستخدم `/api/v1` كقيمة افتراضية. يمرر إعداد Vite أثناء التطوير الطلبات ذات البادئ `/api` و`/uploads` إلى خادم الـAPI المحدد في `vite.config.js`. ملفات `.env` المحلية مستثناة من Git؛ لا تضع أسراراً أو قيماً خاصة في التوثيق أو المستودع.

## 4. هيكلية التطبيق

```text
.
├── public/                 ملفات ثابتة تُخدم كما هي
├── src/
│   ├── app/                 إعداد المسارات والتخطيط العام
│   ├── assets/              الصور والخطوط
│   ├── components/         مكونات مشتركة وعناصر واجهة
│   ├── data/                إعداد عناصر التنقل
│   ├── features/            الصفحات ومكونات كل مجال
│   ├── hooks/               ربط الصفحات بالخدمات وReact Query
│   ├── services/            طلبات API وتحويل بياناتها
│   ├── App.jsx              تهيئة استعادة جلسة المصادقة
│   ├── index.css            إعداد Tailwind ونظام التصميم والأنماط العامة
│   └── main.jsx             نقطة دخول React ومزوّد React Query
├── index.html               قالب HTML الأساسي
├── package.json             الاعتماديات والأوامر
├── package-lock.json        نسخ الاعتماديات المقفلة
├── vite.config.js           إضافات Vite ووسيط API أثناء التطوير
└── eslint.config.js         إعداد ESLint
```

### مسار البيانات المعتاد

1. تستدعي الصفحة hook مناسباً من `src/hooks`.
2. يعرّف الـhook مفتاح الاستعلام أو mutation في TanStack Query.
3. يستدعي hook دالة خدمة من `src/services`.
4. ترسل الخدمة الطلب عبر `axiosInstance` وتعيد البيانات أو تحولها إلى شكل تستخدمه الواجهة.
5. بعد نجاح عمليات الإنشاء أو التعديل أو الحذف، تُبطل hooks الاستعلامات ذات الصلة كي تُجلب البيانات مجدداً.

## 5. المسارات والصفحات

| المسار | الصفحة | الوصول |
| --- | --- | --- |
| `/login` | تسجيل دخول المشرف | للزائر؛ المستخدم المسجل يُحوّل إلى لوحة الإدارة. |
| `/dashboard` | الإحصائيات والطلبات | محمي بتسجيل الدخول. |
| `/categories` | إدارة التصنيفات | محمي بتسجيل الدخول. |
| `/products` | إدارة المنتجات والباقات | محمي بتسجيل الدخول. |
| `/orders` | حالة الطلبات | محمي بتسجيل الدخول. |
| `/users` | إدارة المستخدمين | محمي بتسجيل الدخول. |

المسارات غير المعروفة تُحوّل إلى `/dashboard`. يستخدم `DashboardLayout` الشريط الجانبي والشريط العلوي ويعرض الصفحة الفرعية داخل `Outlet`.

## 6. المصادقة والاتصال

- `App.jsx` يحاول استعادة الجلسة مرة واحدة عبر `/auth/refresh` إذا وُجد refresh token.
- `authStore.js` يحتفظ بالمستخدم والتوكنات وحالة التهيئة؛ التخزين الدائم مقتصر على refresh token داخل `sessionStorage` تحت المفتاح `dorak-website-auth`.
- طلب تسجيل الدخول يرسل بيانات الاعتماد إلى `/admin/auth/login`.
- `ProtectedRoute` يمنع الوصول إلى صفحات الإدارة قبل اكتمال التهيئة أو عند غياب المصادقة، و`GuestRoute` يمنع المستخدم المسجل من البقاء في صفحة الدخول.
- `axiosInstance.js` يضيف access token إلى ترويسة Authorization. عند انتهاء صلاحيته يحاول تجديده مع مشاركة طلب التجديد المتزامن، ثم يعيد الطلب الأصلي. عند فشل التجديد يمسح الجلسة ويوجه المستخدم إلى `/login`.
- إعداد React Query الافتراضي يعيد محاولة الاستعلام مرة واحدة، ولا يعيد جلبه عند التركيز على النافذة؛ mutations لا يعاد تنفيذها تلقائياً.

## 7. الوظائف ونقاط API المستخدمة

جميع المسارات أدناه نسبية إلى `VITE_API_BASE_URL`، ويعتمد شكل الاستجابة الفعلي على الخادم:

| المجال | نقاط API المستخدمة |
| --- | --- |
| المصادقة | `POST /admin/auth/login`، و`POST /auth/refresh`. |
| التصنيفات | `GET /admin/categories`، و`POST /admin/categories`، و`PATCH /admin/categories/:id`، و`DELETE /admin/categories/:id`. |
| المنتجات | `GET /categories`، و`GET /admin/products`، و`GET /admin/products/:id`، و`POST /admin/products`، و`PATCH /admin/products/:id`، و`DELETE /admin/products/:id`، و`POST /admin/uploads/images`. |
| لوحة المعلومات | `GET /admin/stats`، و`GET /admin/orders`. |
| حالة الطلبات | `GET /admin/orders` مع `status` و`kind` و`governorate` و`q` و`from` و`to` و`page` و`limit`، و`GET /admin/orders/:id`، و`PATCH /admin/orders/:id/status`. |
| طلبات الفعاليات والجهات | `GET /admin/event-requests`. |
| المستخدمون | `GET /admin/users`، و`DELETE /admin/users/:id`، و`GET /admin/users/:id/history`. |
| البحث الشامل | ينفذ بحثاً متوازياً ضمن التصنيفات والمنتجات والمستخدمين والطلبات عبر نقاط الإدارة أعلاه مع `q` و`page` و`limit`. |

### ملخص وظائف الصفحات

- **لوحة المعلومات:** تعرض بطاقات إحصاءات آتية من الخادم، وقسماً بعلامتي تبويب لطلبات الإيجار/الشراء وطلبات الفعاليات/B2B. تدعم القوائم الترقيم والفلترة بالمحافظة.
- **حالة الطلبات:** تعرض كل طلبات الإيجار والشراء مع فلاتر الحالة والنوع والمحافظة والبحث والفترة الزمنية، ونافذة تفاصيل الطلب، ونافذة تغيير الحالة التي لا تسمح إلا بالانتقالات المصرح بها في منطق العمل حسب نوع الطلب، وتنبّه إلى أثر الحالة على المخزون.
- **التصنيفات:** تعرض التصنيفات مع ترقيم الصفحات، وتدعم الإضافة والتعديل والحذف. تظهر معالجة خاصة لمحاولة حذف تصنيف مستخدم من منتجات.
- **المنتجات:** تعرض قائمة مرقمة مع التصفية حسب النوع (الكل، باقات، ألعاب استراتيجية)، وتدعم الإضافة والتعديل والحذف. تجلب تفاصيل المنتج الكاملة عند فتح التعديل.
- **نماذج المنتجات:** تتيح منتج لعبة استراتيجية أو باقة من ثلاث ألعاب بالضبط. تستقبل صور المنتج حتى أربع صور، وصورة واحدة لكل لعبة ضمن الباقة، وترفع الملفات الجديدة قبل إرسال جسم المنتج.
- **المستخدمون:** تعرض المستخدمين مع فلتر المحافظة والترقيم، وتتيح فتح سجل الإيجار/الشراء وحذف الحساب.
- **البحث:** يقدم اقتراحات من أربع مجموعات بعد تأخير قصير أثناء الكتابة، ويتيح الانتقال إلى الصفحة المرتبطة بالنتيجة.

## 8. دليل الملفات

### ملفات الجذر والإعداد

| الملف | الدور |
| --- | --- |
| `package.json` | اسم المشروع وإصداره واعتماديات التشغيل والتطوير وأوامر npm. |
| `package-lock.json` | تثبيت شجرة الاعتماديات وإصداراتها الدقيقة لتكرار التثبيت. |
| `vite.config.js` | يفعّل إضافتي React وTailwind لـVite ويهيئ وسيط `/api` و`/uploads` أثناء التطوير. |
| `eslint.config.js` | قواعد ESLint لملفات JS/JSX، React Hooks وReact Refresh، مع تجاهل `dist`. |
| `index.html` | قالب الصفحة، تعريف viewport و`#root` ونقطة تحميل `src/main.jsx` وعنوان المستند. |
| `.gitignore` | يستثني الاعتماديات والنواتج والسجلات وملفات البيئة وملفات المحررات المحلية. |
| `README.md` | ملف قالب Vite/React الافتراضي؛ لا يقدم حالياً وصفاً خاصاً بتطبيق الإدارة. |
| `.env.development` و`.env.production` | إعدادات بيئة محلية موجودة في نسخة العمل؛ ملفات البيئة مستثناة من Git، لذلك لا تُنسخ قيمها إلى التوثيق. اسم متغير الواجهة الذي تقرؤه الشيفرة هو `VITE_API_BASE_URL`. |

### نقطة الدخول والتطبيق والتنسيق

| الملف | الدور |
| --- | --- |
| `src/main.jsx` | ينشئ React root، ويهيئ `QueryClient` بإعدادات إعادة المحاولة، ثم يركب `App` ومزوّد React Query ويستورد CSS العام. |
| `src/App.jsx` | ينفذ استعادة جلسة المصادقة من refresh token عند بدء التطبيق، ثم يعرض `RouterProvider`. |
| `src/App.css` | أنماط قالب Vite الأولية؛ ليس ملف نظام التصميم الأساسي للتطبيق. |
| `src/index.css` | يستورد Tailwind، ويعرف ألوان العلامة وخطوطها وسمات Tailwind، واتجاه RTL والأنماط العامة. |
| `src/app/router/index.jsx` | يعرف صفحات الدخول والإدارة، ويطبق مكونات حماية المسارات، ويوجه المسارات غير المعروفة إلى لوحة الإدارة. |
| `src/app/layouts/DashboardLayout.jsx` | يجمع Sidebar وTopbar ومحتوى الصفحة الفرعية، ويدير فتح قائمة الهاتف وإغلاقها. |
| `src/data/navigation.js` | قائمة عناصر التنقل الإدارية، والمسارات والأيقونات المقابلة لها. |

### مكونات العلامة والواجهة المشتركة

| الملف | الدور |
| --- | --- |
| `src/components/brand/Logo.jsx` | يرسم شعار Dorak بصيغة SVG مضمّنة، ويتيح أحجاماً متعددة وإظهار اسم العلامة. |
| `src/components/shared/Sidebar.jsx` | شريط التنقل؛ يتعامل مع العرض الجانبي للهاتف، وEscape، وقفل التمرير، وتسجيل الخروج. |
| `src/components/shared/Topbar.jsx` | الشريط العلوي؛ يعرض البحث العام ونتائجه وأزرار فتح القائمة والبحث على الهاتف. |
| `src/components/shared/ConfirmDeleteModal.jsx` | نافذة مشتركة لتأكيد الحذف مع عنوان ورسالة وأزرار تأكيد وإلغاء. |
| `src/components/ui/index.js` | نقطة تصدير موحدة لعناصر الواجهة المشتركة. |
| `src/components/ui/Badge.jsx` | شارة بع variants وأحجام متعددة لعرض الحالة أو التصنيف. |
| `src/components/ui/Button.jsx` | زر مشترك بأنواع وأحجام وحالات disabled/loading وعرض كامل اختياري. |
| `src/components/ui/Input.jsx` | حقل إدخال مع label ورسائل خطأ/مساعدة وأيقونة اختيارية وإظهار كلمة المرور. |
| `src/components/ui/Modal.jsx` | نافذة حوار باستخدام React portal، مع أحجام وإغلاق اختياري عبر الخلفية وEscape. |
| `src/components/ui/Pagination.jsx` | أزرار تنقل عامة بين صفحات مع اختصار الصفحات البعيدة. |
| `src/components/ui/SectionHeading.jsx` | عنوان قسم مع وصف وخيارات محاذاة وحجم. |
| `src/components/ui/Select.jsx` | قائمة اختيار مشتركة مع label وخيارات وحالة خطأ ومساعدة. |

### المصادقة

| الملف | الدور |
| --- | --- |
| `src/features/auth/components/GuestRoute.jsx` | يعرض حالة التحقق، ويحول المستخدم المسجل إلى لوحة الإدارة، وإلا يعرض صفحة الزائر. |
| `src/features/auth/components/ProtectedRoute.jsx` | يعرض حالة التحقق، ويحول غير المسجل إلى الدخول، وإلا يسمح بعرض الصفحة المحمية. |
| `src/features/auth/pages/Login.jsx` | نموذج دخول المشرف؛ يتحقق من البريد/الهاتف وكلمة المرور، ويعرض أخطاء التحقق والخادم. |
| `src/features/auth/store/authStore.js` | حالة المصادقة باستخدام Zustand؛ يتضمن login/updateTokens/setUser/logout واستمرار refresh token فقط. |

### التصنيفات

| الملف | الدور |
| --- | --- |
| `src/features/categories/pages/Categories.jsx` | صفحة إدارة التصنيفات؛ جلب قائمة مرقمة والتحكم بنوافذ الإنشاء/التعديل والحذف ومعالجة الأخطاء. |
| `src/features/categories/components/CategoriesTable.jsx` | جدول التصنيفات، تنسيق تاريخ الإنشاء، أزرار الإجراءات وترقيم الصفحات. |
| `src/features/categories/components/CategoryFormModal.jsx` | نموذج إنشاء/تعديل التصنيف والتحقق من الاسم وعرض أخطاء الاسم/المعرّف القادمة من API. |
| `src/features/categories/data/categoriesData.js` | بيانات تصنيفات ثابتة تجريبية؛ الصفحة الحالية تجلب بياناتها من API. |

### لوحة المعلومات والطلبات

| الملف | الدور |
| --- | --- |
| `src/features/dashboard/pages/Dashboard.jsx` | صفحة الإحصاءات؛ تجلب الإحصاءات، وتعرض حالات التحميل والخطأ وإعادة المحاولة، ثم قسم الطلبات. |
| `src/features/dashboard/components/StatsCard.jsx` | بطاقة إحصائية مفردة مع عنوان وقيمة وأيقونة ووصف اختياري. |
| `src/features/dashboard/components/OrdersSection.jsx` | التبديل بين طلبات الإيجار/الشراء وطلبات الفعاليات/B2B، واختيار المحافظة. |
| `src/features/dashboard/components/orders/RentalPurchaseOrders.jsx` | جدول طلبات الإيجار والشراء، ترجمة النوع والحالة، عرض الإجمالي والترقيم. |
| `src/features/dashboard/components/orders/B2BOrders.jsx` | جدول طلبات الفعاليات والجهات، ترجمة النوع والحالة، والترقيم. |
| `src/features/dashboard/components/orders/OrdersPagination.jsx` | ترقيم خاص بقوائم الطلبات يعرض ملخص عدد العناصر وأزرار السابق/التالي والصفحات. |
| `src/features/dashboard/data/dashboardData.js` | قيم إحصائية ثابتة تجريبية؛ صفحة لوحة المعلومات تستخدم بيانات الخادم. |

### حالة الطلبات

| الملف | الدور |
| --- | --- |
| `src/features/orders/pages/OrdersPage.jsx` | صفحة حالة الطلبات؛ تدير الفلاتر والترقيم والبحث المؤجل، وتفتح نافذتي التفاصيل وتغيير الحالة. |
| `src/features/orders/components/OrdersFilters.jsx` | فلاتر الحالة والنوع والمحافظة والبحث والفترة الزمنية مع زر إعادة التعيين. |
| `src/features/orders/components/OrdersTable.jsx` | جدول الطلبات مع ترجمة الحالة والنوع والمحافظة والتاريخ والإجمالي، وأزرار التفاصيل وتغيير الحالة، وتعطيل التغيير في الحالات النهائية. |
| `src/features/orders/components/OrderDetailsModal.jsx` | نافذة تفاصيل الطلب: بيانات العميل والعنوان وأجور التوصيل والإجمالي وعناصر الطلب، مع حالات التحميل والخطأ. |
| `src/features/orders/components/OrderStatusModal.jsx` | نافذة تغيير الحالة: تعرض مسار الطلب حسب نوعه، والانتقالات المسموحة فقط، وأثر الحالة على المخزون وتنبيه الحالات النهائية. |
| `src/features/orders/data/ordersData.js` | حالات الطلب السبع وتسمياتها وألوانها، وخرائط الانتقالات المسموحة لمسار الإيجار والشراء، وقواعد أثر الحالة على المخزون، ومنسقات السعر والتاريخ. |

### المنتجات والباقات

| الملف | الدور |
| --- | --- |
| `src/features/products/pages/ProductsPage.jsx` | صفحة المنتجات؛ التصفية والترقيم وتحميل التفاصيل عند التعديل، وربط mutations ونوافذ الحفظ والحذف. |
| `src/features/products/components/ProductsTable.jsx` | جدول المنتجات والباقات مع التصنيف والأسعار والمخزون وأزرار الإجراءات والترقيم. |
| `src/features/products/components/AddProductModal.jsx` | يهيئ حالة نموذج الإنشاء/التعديل، ويتحقق من الحقول، ويجهز payload اللعبة أو الباقة ويرسله إلى الصفحة. |
| `src/features/products/components/StrategyGameForm.jsx` | حقول اللعبة الاستراتيجية، وإدارة حتى أربع صور وتعيين الغلاف، وبيانات اللعب والفيديو والدليل والجرد. |
| `src/features/products/components/BundleForm.jsx` | نموذج الباقة وثلاث ألعاب داخلية، مع صورة واحدة لكل لعبة وسعرها وبيانات الفيديو والدليل والجرد. |
| `src/features/products/data/productErrors.js` | تسجيل استجابة الباك إند كاملة، واستخراج أدق رسالة خطأ، وقراءة مسارات الصور الناقصة من خطأ image_not_found ومطابقتها باسم الملف. |
| `src/features/products/data/productsData.js` | بيانات منتجات وباقات ثابتة تجريبية وتعريفات أسماء التصنيفات؛ القائمة الحالية تستخدم API. |

### المستخدمون

| الملف | الدور |
| --- | --- |
| `src/features/users/pages/UsersPage.jsx` | صفحة المستخدمين؛ فلتر المحافظة، جلب القائمة وإدارة سجل المستخدم وتأكيد الحذف. |
| `src/features/users/components/UsersTable.jsx` | جدول المستخدمين وإحصاءات الإيجار/الشراء وأزرار السجل والحذف والترقيم. |
| `src/features/users/components/UserHistoryModal.jsx` | نافذة سجل معاملات مستخدم مع حالات التحميل والخطأ والفراغ وعرض نوع العملية والسعر والتاريخ. |
| `src/features/users/data/usersData.js` | خيارات المحافظات المتاحة في فلتر صفحة المستخدمين، بما فيها خيار محافظات قادمة معطل. |

### Hooks

| الملف | الدور |
| --- | --- |
| `src/hooks/auth/useAdminLogin.js` | mutation لتسجيل الدخول، ويحفظ البيانات في auth store عند النجاح. |
| `src/hooks/categories/useCategories.js` | استعلام قائمة التصنيفات بمفتاح يتضمن معايير الصفحة والبحث. |
| `src/hooks/categories/useCreateCategory.js` | mutation إنشاء تصنيف وإبطال استعلامات التصنيفات بعد النجاح. |
| `src/hooks/categories/useUpdateCategory.js` | mutation تعديل تصنيف وإبطال استعلامات التصنيفات بعد النجاح. |
| `src/hooks/categories/useDeleteCategory.js` | mutation حذف تصنيف وإبطال استعلامات التصنيفات بعد النجاح. |
| `src/hooks/products/useProducts.js` | يحتوي استعلامات قائمة المنتجات وقائمة التصنيفات. |
| `src/hooks/products/useGetProduct.js` | استعلام تفاصيل المنتج، مفعّل عند توفر معرّف. |
| `src/hooks/products/useSetProduct.js` | mutation إنشاء منتج وإبطال قائمة المنتجات بعد النجاح. |
| `src/hooks/products/useUpdateProduct.js` | mutation تعديل المنتج وإبطال القائمة وتفاصيل المنتج بعد النجاح. |
| `src/hooks/products/useDeleteProduct.js` | mutation حذف منتج وإبطال قائمة المنتجات بعد النجاح. |
| `src/hooks/useDashboardStats.js` | استعلام إحصاءات لوحة المعلومات. |
| `src/hooks/orders/useOrders.js` | استعلام طلبات الإيجار والشراء مع دعم تعطيل الاستعلام اختيارياً. |
| `src/hooks/orders/useOrder.js` | استعلام تفاصيل طلب واحد، مفعّل عند توفر معرّف. |
| `src/hooks/orders/useUpdateOrderStatus.js` | mutation تحديث حالة الطلب وإبطال قائمة الطلبات وتفاصيل الطلب وإحصاءات لوحة المعلومات بعد النجاح. |
| `src/hooks/useDebouncedValue.js` | تأخير قيمة البحث قبل استخدامها في الاستعلامات. |
| `src/hooks/useEventRequests.js` | استعلام طلبات الفعاليات والجهات مع دعم تعطيل الاستعلام اختيارياً. |
| `src/hooks/useSearchSuggestions.js` | يدير البحث المؤجل، وحالة التحميل والنتائج والأخطاء، ويتجاهل نتائج الاستعلامات القديمة. |
| `src/hooks/users/useUsers.js` | استعلام قائمة المستخدمين وفق المرشحات. |
| `src/hooks/users/useDeleteUser.js` | mutation حذف مستخدم وإبطال قائمة المستخدمين بعد النجاح. |
| `src/hooks/users/useUserHistory.js` | استعلام سجل المستخدم، مفعّل فقط عند وجود معرّف. |

### خدمات API

| الملف | الدور |
| --- | --- |
| `src/services/api/axiosInstance.js` | إنشاء عميل Axios مع base URL وtimeout افتراضي 15 ثانية، وثابت LONG_REQUEST_TIMEOUT (60 ثانية) لرفع الصور وحفظ المنتجات، وإضافة access token وتجديده عند انتهاء الصلاحية ومعالجة الخروج عند فشل المصادقة. |
| `src/services/api/searchService.js` | تنفيذ بحث متوازٍ للتصنيفات والمنتجات والمستخدمين والطلبات، وإرجاع نتائج مستقلة مع أسماء المجموعات التي تعذر تحميلها. |
| `src/services/auth/loginService.js` | إرسال بيانات دخول المشرف إلى نقطة API وإرجاع الاستجابة. |
| `src/services/categories/categoriesService.js` | خدمات جلب التصنيفات مع مرشحات الصفحة/البحث وإنشاء التصنيف وتعديله وحذفه. |
| `src/services/dashboardService.js` | جلب إحصاءات الإدارة من `/admin/stats`. |
| `src/services/ordersService.js` | جلب طلبات الإدارة مع تنظيف معاملات الفلترة، وجلب تفاصيل طلب واحد، وتحديث حالة الطلب. |
| `src/services/eventRequestsService.js` | جلب طلبات الفعاليات والجهات مع معاملات الاستعلام. |
| `src/services/products/productsService.js` | توحيد شكل بيانات المنتج بين API والواجهة، وتجهيز جسم الإنشاء/التعديل ورفع الصور، وجلب التصنيفات وقائمة المنتجات المرشحة. |
| `src/services/products/getProduct.js` | جلب تفاصيل منتج واحد وتطبيع أغلفة الاستجابة ثم تحويل المنتج إلى نموذج الواجهة. |
| `src/services/products/setProduct.js` | تجهيز payload وإرسال طلب إنشاء منتج ثم تحويل الاستجابة إلى نموذج الواجهة. |
| `src/services/products/updateProduct.js` | تجهيز payload وإرسال تعديل جزئي لمنتج ثم تحويل الاستجابة إلى نموذج الواجهة. |
| `src/services/products/deleteProduct.js` | حذف منتج باستخدام معرّفه. |
| `src/services/products/compressImage.js` | ضغط الصور في المتصفح قبل الرفع: تصغير ما يتجاوز 1280 بكسل وإعادة ترميزه بجودة 0.8، مع إبقاء JPEG كما هو وتحويل PNG إلى WebP حفظاً للشفافية، وإرجاع الملف الأصلي عند أي تعذّر. |
| `src/services/products/uploadProductImages.js` | رفع ملفات الصور بصيغة multipart وإرجاع روابط الملفات التي يعيدها الخادم. |
| `src/services/users/usersService.js` | جلب المستخدمين مع الترقيم والبحث وتحويل أسماء المحافظات وتوحيد حقل الاسم. |
| `src/services/users/deleteUser.js` | حذف حساب مستخدم باستخدام معرّفه. |
| `src/services/users/getUserHistory.js` | جلب سجل مستخدم وتطبيع أسماء الحالات وأنواع العمليات والتواريخ والمجاميع. |

### الملفات الثابتة والخطوط

| الملف | الدور |
| --- | --- |
| `public/favicon.svg` | ملف SVG ثابت معرف كأيقونة في قالب HTML. |
| `public/icons.svg` | ملف SVG sprite يحتوي رموزاً اجتماعية وتوثيقية عامة. |
| `src/assets/hero.png` | صورة ثابتة ضمن أصول المشروع. |
| `src/assets/react.svg` | شعار React من قالب البداية. |
| `src/assets/vite.svg` | شعار Vite من قالب البداية. |
| `src/assets/fonts/BalooBhaijaan-Regular.ttf` | ملف الخط المستخدم لحقول الإدخال في CSS العام. |
| `src/assets/fonts/dg-ghayaty.ttf` | الوزن العادي لخط DG Ghayaty المستخدم كنمط عام وخط العلامة. |
| `src/assets/fonts/dg-ghayaty-bold.ttf` | الوزن العريض لخط DG Ghayaty. |
| `src/assets/fonts/dg-ghayaty-thin.ttf` | الوزن الخفيف لخط DG Ghayaty. |
| `src/assets/fonts/free_font.txt` | ملاحظة مصدر وترخيص/استخدام الخط بحسب الملف المرفق. |
| `src/assets/fonts/link.url` | اختصار Windows لرابط صفحة خط DG Ghayaty. |

## 9. ملاحظات تطوير وصيانة

- طبقة الواجهة هي مصدر التوثيق هنا؛ أسماء الحقول واستجابات API مفترضة من طريقة استهلاك الواجهة، ويجب مطابقتها مع عقد الخادم عند تغييره.
- ملفات البيانات تحت `features/*/data` عينات ثابتة، وليست المخزن المستخدم في صفحات الإدارة الحالية التي تستدعي الخدمات.
- عند إضافة صفحة جديدة، اربطها في `src/app/router/index.jsx` وأضف رابطها إلى `src/data/navigation.js` إذا كانت صفحة إدارية.
- ضع استدعاءات HTTP وتحويل بيانات الاستجابة في `src/services`، واجعل إدارة cache والإبطال في hooks المناسبة.
- لا تودع ملفات البيئة أو أسرار الاتصال. يمكن مشاركة أسماء المتغيرات المطلوبة فقط، لا قيمها.
- `README.md` ما زال قالب Vite الافتراضي؛ هذا الملف هو الوصف الخاص ببنية التطبيق وسلوكه.
