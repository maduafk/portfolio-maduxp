import { useEffect, useState } from 'react';

const PHONE_SHORT_SIDE = 540;

// ?celular na URL força o modo celular, para testar no computador.
function forcedPhone() {
  return new URLSearchParams(window.location.search).has('celular');
}

function readLayout() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const shortSide = Math.min(width, height);
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const touch = navigator.maxTouchPoints > 0;
  return {
    handheld: forcedPhone() || ((coarse || touch) && shortSide <= PHONE_SHORT_SIDE),
    portrait: height > width,
  };
}

export default function useHandheld() {
  const [layout, setLayout] = useState(readLayout);

  useEffect(() => {
    const update = () => {
      const next = readLayout();
      setLayout((prev) =>
        prev.handheld === next.handheld && prev.portrait === next.portrait ? prev : next
      );
    };
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return layout;
}
