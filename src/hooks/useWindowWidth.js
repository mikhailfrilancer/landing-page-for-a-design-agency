import { useState, useEffect } from 'react';

/**
 * Хук для отслеживания ширины окна.
 * Позволяет оптимизировать рендеринг тяжелых компонентов на мобилках.
 */
export const useWindowWidth = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    
    window.addEventListener('resize', handleResize);
    
    // Обязательно чистим за собой слушатель, чтобы не было утечек памяти
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
};