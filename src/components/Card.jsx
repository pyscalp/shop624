import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {string} [props.icon] - Lucide icon name as string
 * @param {string} [props.imageSrc]
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
const Card = ({ title, description, icon, imageSrc, className = '', children }) => {
  const IconComponent = icon ? LucideIcons[icon] : null;

  return (
    <motion.div
      className={`bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center ${className}`}
      whileHover={{ translateY: -5 }}
      transition={{ duration: 0.3 }}
    >
      {imageSrc && (
        <img src={imageSrc} alt={title} className="w-24 h-24 object-cover rounded-full mb-4" loading="lazy" />
      )}
      {IconComponent && (
        <IconComponent className="w-12 h-12 text-primary mb-4" />
      )}
      <h3 className="text-xl font-semibold text-text mb-2">{title}</h3>
      <p className="text-text-light text-base">{description}</p>
      {children}
    </motion.div>
  );
};

export default Card;