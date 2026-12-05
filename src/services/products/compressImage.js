// ضغط الصور في المتصفح قبل رفعها: صور الهواتف تصل إلى عدة ميغابايتات،
// وهي السبب الفعلي لانتهاء مهلة الرفع على الإنترنت البطيء.
const MAX_DIMENSION = 1280;
const QUALITY = 0.8;

// الصور الصغيرة أصلاً لا تستحق إعادة الترميز
const SKIP_BELOW_BYTES = 300 * 1024;

const loadImage = (file) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("تعذر قراءة الصورة"));
    };

    image.src = objectUrl;
  });

const canvasToBlob = (canvas, type, quality) =>
  new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });

const renameWithExtension = (name, mimeType) => {
  const extension = mimeType === "image/webp" ? "webp" : "jpg";
  const base = String(name || "image").replace(/\.[^.]+$/, "");

  return `${base}.${extension}`;
};

let webpSupport = null;

const supportsWebp = () => {
  if (webpSupport !== null) return webpSupport;

  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;

  webpSupport = probe.toDataURL("image/webp").startsWith("data:image/webp");

  return webpSupport;
};

export const compressImageFile = async (file) => {
  // الضغط تحسين لا شرط: أي تعذّر يعيد الملف الأصلي كما هو
  if (typeof document === "undefined" || typeof URL === "undefined") return file;
  if (!(file instanceof File)) return file;
  if (!String(file.type).startsWith("image/")) return file;

  // GIF قد يكون متحركاً، والضغط يفقد الحركة
  if (file.type === "image/gif") return file;

  try {
    const image = await loadImage(file);

    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;

    if (!width || !height) return file;

    const largestSide = Math.max(width, height);
    const scale = largestSide > MAX_DIMENSION ? MAX_DIMENSION / largestSide : 1;

    // لا تصغير مطلوب وحجمها معقول: نتركها
    if (scale === 1 && file.size <= SKIP_BELOW_BYTES) return file;

    const targetWidth = Math.max(1, Math.round(width * scale));
    const targetHeight = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const context = canvas.getContext("2d");

    if (!context) return file;

    // نبقي صيغة المصدر كما هي قدر الإمكان:
    // JPEG يبقى JPEG (وهو صيغة صور الهواتف، أي الحالة الثقيلة فعلاً)،
    // وPNG يصبح WebP للحفاظ على الشفافية مع حجم أصغر،
    // وإن لم يكن WebP مدعوماً نملأ بالأبيض قبل JPEG
    // حتى لا تصبح المناطق الشفافة سوداء.
    const keepsAlpha = file.type === "image/png" || file.type === "image/webp";

    const outputType =
      keepsAlpha && supportsWebp() ? "image/webp" : "image/jpeg";

    if (outputType === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, targetWidth, targetHeight);
    }

    context.drawImage(image, 0, 0, targetWidth, targetHeight);

    const blob = await canvasToBlob(canvas, outputType, QUALITY);

    if (!blob) return file;

    // لا نرسل ملفاً أكبر من الأصل
    if (blob.size >= file.size) return file;

    return new File([blob], renameWithExtension(file.name, outputType), {
      type: outputType,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
};

export const compressImageFiles = (files = []) =>
  Promise.all(files.map((file) => compressImageFile(file)));
