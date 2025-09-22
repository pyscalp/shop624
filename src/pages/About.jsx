import React from 'react';
import { motion } from 'framer-motion';
import LazyImage from '../components/LazyImage';
import * as LucideIcons from 'lucide-react';

/**
 * @param {object} props
 */
const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const teamMembers = [
    { name: 'Chef Budi', role: 'Pendiri & Head Chef', image: '/images/team-member-1.svg' },
    { name: 'Marketing Lia', role: 'Manajer Pemasaran', image: '/images/team-member-2.svg' },
    { name: 'Customer Service Rina', role: 'Manajer Operasional', image: '/images/team-member-3.svg' },
  ];

  const values = [
    { icon: 'Heart', title: 'Cinta & Passion', description: 'Setiap donat dibuat dengan hati dan semangat.' },
    { icon: 'Check', title: 'Kualitas Terbaik', description: 'Hanya bahan-bahan segar dan premium yang kami gunakan.' },
    { icon: 'Users', title: 'Kebahagiaan Pelanggan', description: 'Senyum Anda adalah prioritas utama kami.' },
    { icon: 'Globe', title: 'Inovasi Rasa', description: 'Terus berkreasi dengan varian rasa baru yang unik.' },
  ];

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
            Tentang OdioBom
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Kisah di balik setiap gigitan manis.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <motion.section
        className="py-16 px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-text mb-4">Kisah Kami</h2>
            <p className="text-text-light leading-relaxed mb-4">
              OdioBom dimulai dari mimpi sederhana seorang pecinta donat untuk berbagi kebahagiaan melalui kreasi manis. Berawal dari dapur rumahan kecil di tahun 2018, kami bereksperimen dengan berbagai resep, mencari kombinasi sempurna antara tekstur lembut, rasa autentik, dan topping inovatif.
            </p>
            <p className="text-text-light leading-relaxed">
              Dengan dedikasi dan dukungan pelanggan setia, OdioBom tumbuh menjadi toko donat yang dikenal akan kualitas dan keunikan rasanya. Setiap donat yang kami sajikan adalah hasil dari passion, ketelitian, dan komitmen kami untuk memberikan pengalaman terbaik bagi Anda.
            </p>
          </div>
          <div className="md:w-1/2">
            <LazyImage
              src="/images/donut-hero.svg"
              alt="Kisah OdioBom"
              className="w-full h-auto rounded-lg shadow-lg"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: 'easeOut' } },
              }}
            />
          </div>
        </div>
      </motion.section>

      {/* Our Values */}
      <motion.section
        className="py-16 bg-background-dark text-white px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Nilai-Nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = LucideIcons[value.icon];
              return (
                <motion.div
                  key={index}
                  className="flex flex-col items-center p-6 bg-stone-800 rounded-lg shadow-md"
                  variants={itemVariants}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {IconComponent && <IconComponent className="w-12 h-12 text-primary mb-4" />}
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-stone-300">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Our Mission */}
      <motion.section
        className="py-16 px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-text mb-4">Misi Kami</h2>
          <p className="text-lg text-text-light leading-relaxed">
            Misi kami adalah menjadi toko donat pilihan utama yang tidak hanya menyajikan produk berkualitas tinggi, tetapi juga menciptakan momen kebahagiaan dan senyuman di setiap gigitan. Kami berkomitmen untuk terus berinovasi, menjaga standar kualitas, dan memberikan pelayanan terbaik kepada setiap pelanggan.
          </p>
        </div>
      </motion.section>

      {/* Our Team */}
      <motion.section
        className="py-16 bg-background px-4"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-text mb-12">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center"
                variants={itemVariants}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1 }}
              >
                <LazyImage
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-primary-light"
                />
                <h3 className="text-xl font-semibold text-text mb-2">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;