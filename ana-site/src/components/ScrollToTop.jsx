import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Garante que ao navegar para uma nova página (ex: Home -> AJURCC),
// a rolagem comece do topo em vez de manter a posição da página anterior.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
