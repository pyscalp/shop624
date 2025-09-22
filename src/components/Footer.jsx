import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, SOCIAL_LINKS } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

/**
 * @param {object} props
 */
const Footer = () => {
  return (
    <footer className="bg-background-dark text-white py-10 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="text-3xl font-display text-primary-light mb-4">
            OdioBom
          </Link>
          <p className="text-sm text-stone-300 mb-4 max-w-xs">
            Donat lezat yang dibuat dengan cinta dan bahan-bahan terbaik. Manjakan diri Anda dengan kebahagiaan manis!
          </p>
          <div className="flex space-x-4">
            {SOCIAL_LINKS.map((link, index) => {
              const IconComponent = LucideIcons[link.icon];
              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 hover:text-primary transition-colors duration-300"
                  aria-label={link.name}
                >
                  {IconComponent && <IconComponent className="w-6 h-6" />}
                </a>
              );
            })}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="text-xl font-semibold text-white mb-4">Navigasi</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.path}
                  className="text-stone-300 hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="text-xl font-semibold text-white mb-4">Hubungi Kami</h4>
          <ul className="space-y-2 text-stone-300">
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.MapPin className="w-5 h-5 mr-2 text-primary" />
              Jl. Donat Manis No. 123, Kota Bahagia
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.Phone className="w-5 h-5 mr-2 text-primary" />
              (021) 123-4567
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.Mail className="w-5 h-5 mr-2 text-primary" />
              info@odiobom.com
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.Clock className="w-5 h-5 mr-2 text-primary" />
              Setiap Hari: 08:00 - 21:00
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-700 mt-10 pt-6 text-center text-sm text-stone-400">
        &copy; {new Date().getFullYear()} OdioBom. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;