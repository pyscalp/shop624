import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import * as LucideIcons from 'lucide-react';
import { SERVICES_DATA, PRICING_PLANS } from '../utils/constants';

/**
 * @param {object} props
 */
const Services = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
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
            Layanan Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Temukan berbagai pilihan donat dan layanan spesial dari OdioBom.
          </motion.p>
        </div>
      </section>

      {/* Service Cards */}
      <motion.section
        className="py-16 px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-text mb-12">Varian Donat Kami</h2>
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
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        className="py-16 bg-background-dark text-white px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Pilihan Paket</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan, index) => (
              <motion.div
                key={index}
                className="bg-white text-text p-8 rounded-lg shadow-lg flex flex-col items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={itemVariants}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-2xl font-bold text-primary mb-4">{plan.name}</h3>
                <p className="text-4xl font-extrabold mb-4">{plan.price}</p>
                <p className="text-text-light mb-6">{plan.description}</p>
                <ul className="text-left space-y-2 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-text-light">
                      <LucideIcons.Check className="w-5 h-5 text-secondary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="primary" size="md" className="w-full">
                  Pilih Paket Ini
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="py-16 px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-text mb-12">Mengapa Memilih OdioBom?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={itemVariants}
              transition={{ delay: 0 }}
            >
              <LucideIcons.Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Donat Fresh Setiap Hari</h3>
              <p className="text-text-light">Dibuat pagi hari dengan bahan-bahan pilihan untuk kesegaran maksimal.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={itemVariants}
              transition={{ delay: 0.1 }}
            >
              <LucideIcons.Package className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Kemasan Menarik</h3>
              <p className="text-text-light">Cocok untuk hadiah atau dinikmati bersama orang terkasih.</p>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={itemVariants}
              transition={{ delay: 0.2 }}
            >
              <LucideIcons.Truck className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Pengiriman Cepat</h3>
              <p className="text-text-light">Donat Anda akan tiba dengan aman dan tepat waktu.</p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Services;