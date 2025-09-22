import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import * as LucideIcons from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/constants';

/**
 * @param {object} props
 */
const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-background text-text overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary-light to-secondary-light text-white text-center px-4">
        <div className="container mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hubungi Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Kami senang mendengar dari Anda!
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.section
          className="bg-white p-8 rounded-lg shadow-lg"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-text mb-6">Kirim Pesan</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Nama Lengkap"
              name="name"
              placeholder="Nama Anda"
              register={register('name', { required: 'Nama lengkap wajib diisi' })}
              error={errors.name}
            />
            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="email@contoh.com"
              register={register('email', {
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: 'Format email tidak valid',
                },
              })}
              error={errors.email}
            />
            <Input
              label="Subjek"
              name="subject"
              placeholder="Subjek pesan Anda"
              register={register('subject', { required: 'Subjek wajib diisi' })}
              error={errors.subject}
            />
            <Textarea
              label="Pesan Anda"
              name="message"
              placeholder="Tulis pesan Anda di sini..."
              rows={5}
              register={register('message', { required: 'Pesan wajib diisi' })}
              error={errors.message}
            />
            <Button type="submit" variant="primary" size="md" disabled={isSubmitting} className="w-full mt-4">
              {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
            </Button>
          </form>
        </motion.section>

        {/* Contact Info & Map */}
        <div className="flex flex-col gap-12">
          <motion.section
            className="bg-white p-8 rounded-lg shadow-lg"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-text mb-6">Informasi Kontak</h2>
            <ul className="space-y-4 text-text-light">
              <li className="flex items-start">
                <LucideIcons.MapPin className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-text">Alamat:</p>
                  <p>Jl. Donat Manis No. 123, Kecamatan Lezat, Kota Bahagia, 12345</p>
                </div>
              </li>
              <li className="flex items-start">
                <LucideIcons.Phone className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-text">Telepon:</p>
                  <p>(021) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start">
                <LucideIcons.Mail className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-text">Email:</p>
                  <p>info@odiobom.com</p>
                </div>
              </li>
              <li className="flex items-start">
                <LucideIcons.Clock className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-text">Jam Operasional:</p>
                  <p>Senin - Minggu: 08:00 - 21:00</p>
                </div>
              </li>
            </ul>

            <h3 className="text-2xl font-bold text-text mt-8 mb-4">Ikuti Kami</h3>
            <div className="flex space-x-6">
              {SOCIAL_LINKS.map((link, index) => {
                const IconComponent = LucideIcons[link.icon];
                return (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-light hover:text-primary transition-colors duration-300"
                    aria-label={link.name}
                  >
                    {IconComponent && <IconComponent className="w-8 h-8" />}
                  </a>
                );
              })}
            </div>
          </motion.section>

          <motion.section
            className="bg-white p-8 rounded-lg shadow-lg"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-text mb-6">Lokasi Kami</h2>
            <div className="aspect-w-16 aspect-h-9 w-full h-64 bg-stone-200 rounded-lg overflow-hidden">
              {/* Placeholder for Google Maps iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.388879685942!2d106.8271966147699!3d-6.20876399550308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2c2c2c2c2%3A0x2e69f5d2c2c2c2c2!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Toko OdioBom"
              ></iframe>
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
};

export default Contact;