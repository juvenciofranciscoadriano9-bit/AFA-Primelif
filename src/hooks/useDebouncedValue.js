import { useEffect, useState } from 'react';

/* Devolve `value` só depois de parar de mudar durante `delay` ms (usado na pesquisa de produtos). */
export function useDebouncedValue(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
