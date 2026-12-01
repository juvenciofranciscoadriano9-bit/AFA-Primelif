import { useEffect, useState } from 'react';

/**
 * Estado persistido no localStorage (carrinho e favoritos sobrevivem a recarregar a página).
 * const [value, setValue] = useLocalStorage(key, initialValue, validate?)
 *
 * - setValue aceita valor ou função (prev => novo), como o useState.
 *   (A versão que estava dentro do App.jsx usava o valor "antigo" da renderização anterior,
 *    por isso duas alterações seguidas no mesmo instante podiam perder uma delas.)
 * - `validate(valor)` é opcional: se o que estiver guardado for inválido/corrompido, usa initialValue.
 */
export function useLocalStorage(key, initialValue, validate) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored === null) return initialValue;
      const parsed = JSON.parse(stored);
      return validate && !validate(parsed) ? initialValue : parsed;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Sem localStorage (modo privado, cheio...) a loja continua a funcionar em memória.
    }
  }, [key, value]);

  return [value, setValue];
}
