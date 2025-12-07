import React from 'react';

/**
 * Renders a Material Symbol icon with optional size and fill styles.
 * @param {string} icon - The name of the material symbol (e.g., 'add_circle').
 * @param {string} [size=''] - Tailwind class for size (e.g., 'text-2xl').
 * @param {boolean} [fill=false] - Whether the icon should be filled (FILL=1).
 * @param {boolean} [bold=false] - Whether the icon should be bold (wght=600).
 */
const MaterialSymbol = ({ icon, size = 'text-2xl', fill = false, bold = false }) => {
  const style = {
    fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${bold ? 600 : 400}, 'GRAD' 0, 'opsz' 24`,
  };

  return (
    <span
      className={`material-symbols-outlined ${size}`}
      style={style}
    >
      {icon}
    </span>
  );
};

export default MaterialSymbol;