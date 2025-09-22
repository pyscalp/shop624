import React from 'react';

/**
 * @param {object} props
 * @param {string} props.label
 * @param {string} props.name
 * @param {string} [props.placeholder='']
 * @param {object} props.register - React Hook Form register object
 * @param {object} [props.error] - React Hook Form error object for this field
 * @param {string} [props.className='']
 * @param {number} [props.rows=4]
 */
const Textarea = ({ label, name, placeholder = '', register, error, className = '', rows = 4 }) => {
  return (
    <div className={`mb-4 ${className}`}>
      <label htmlFor={name} className="block text-text text-sm font-medium mb-2">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        rows={rows}
        {...register}
        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light transition-all duration-200 ${
          error ? 'border-red-500' : 'border-stone-300'
        }`}
      ></textarea>
      {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
  );
};

export default Textarea;