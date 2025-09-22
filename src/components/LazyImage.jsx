import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.src
 * @param {string} props.alt
 * @param {string} [props.className='']
 * @param {object} [props.variants] - Framer Motion variants
 * @param {string} [props.initial='hidden'] - Framer Motion initial state
 * @param {string} [props.whileInView='visible'] - Framer Motion whileInView state
 * @param {object} [props.viewport={ once: true, amount: 0.5 }] - Framer Motion viewport options
 */
const LazyImage = ({
  src,
  alt,
  className = '',
  variants,
  initial = 'hidden',
  whileInView = 'visible',
  viewport = { once: true, amount: 0.5 },
}) => {
  const defaultVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      variants={variants || defaultVariants}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
    />
  );
};

export default LazyImage;