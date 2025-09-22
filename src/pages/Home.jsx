import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import AnimatedText from '../components/AnimatedText';
import Card from '../components/Card';
import LazyImage from '../components/LazyImage';
import { SERVICES_DATA, TESTIMONIALS_DATA } from '../utils/constants';

/**
 * @param {object} props
 */
const Home = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-gradient-to-br from-primary-light to-secondary-light px-4">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/donut-hero.svg')" }}></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <AnimatedText
            text="Manjakan Lidah Anda dengan Kelezatan Donat OdioBom!"
            className="text-4xl md:text-6xl font-display text-white mb-6 leading-tight"
            delay={0.1}
          />
          <motion.p
            className="text-lg md:text-xl text-white mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            Setiap gigitan adalah perjalanan rasa yang tak terlupakan. Donat premium, dibuat dengan bahan terbaik dan cinta.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <Link to="/services">
              <Button variant="primary" size="lg">
                Lihat Menu Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <motion.section
        className="py-16 bg-background"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-text mb-4">Pilihan Donat Kami</h2>
          <p className="text-lg text-text-light mb-12 max-w-2xl mx-auto">
            Dari klasik hingga premium, kami punya donat untuk setiap selera.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <Card
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                className="hover:shadow-xl"
              />
            ))}
          </div>
          <div className="mt-12">
            <Link to="/services">
              <Button variant="outline" size="md">
                Lihat Semua Layanan
              </Button>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        className="py-16 bg-secondary-light text-white"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Apa Kata Mereka?</h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto">
            Dengar langsung dari pelanggan setia kami yang jatuh cinta pada donat OdioBom.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white text-text p-6 rounded-lg shadow-lg flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <LazyImage
                  src={`/images/team-member-${(index % 3) + 1}.svg`} // Reusing team member SVGs for generic avatars
                  alt={testimonial.author}
                  className="w-20 h-20 rounded-full mb-4 object-cover"
                />
                <p className="italic text-lg mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-sm text-text-light">{testimonial.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Call to Action Section */}
      <motion.section
        className="py-16 bg-primary text-white text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Siap Mencicipi Donat Terbaik?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Kunjungi toko kami atau pesan online sekarang untuk pengalaman rasa yang tak terlupakan!
          </p>
          <Link to="/contact">
            <Button variant="secondary" size="lg">
              Pesan Sekarang
            </Button>
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;