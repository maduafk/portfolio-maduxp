import { createContext, useContext, useEffect, useLayoutEffect, useRef } from 'react';

// press(tecla) aperta uma tecla do celular; setHandler registra quem responde por ela.
export const PhoneContext = createContext(null);

export function usePhone() {
  return useContext(PhoneContext);
}

// A tela ativa recebe as teclas. Retornar true diz que a tecla foi usada;
// senão o celular aplica o padrão (tecla direita ou seta esquerda voltam).
export function usePhoneKeys(handler) {
  const { setHandler } = usePhone();
  const latest = useRef(handler);

  useLayoutEffect(() => {
    latest.current = handler;
  });

  useEffect(() => {
    setHandler((key) => latest.current(key));
    return () => setHandler(null);
  }, [setHandler]);
}

export function openLink(href) {
  if (href.startsWith('http')) {
    window.open(href, '_blank', 'noopener,noreferrer');
  } else {
    window.location.href = href;
  }
}
