import { useEffect, useState } from "react";

// تأخير قيمة البحث قبل إرسالها للباك إند (نفس أسلوب useSearchSuggestions)
function useDebouncedValue(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebouncedValue;
