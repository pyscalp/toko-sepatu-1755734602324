import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import TeamCard from '../components/TeamCard';
import { Building, Heart, Globe, Users } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      image: 'https://via.placeholder.com/150/60a5fa/ffffff?text=CEO', // Placeholder image
      name: 'Budi Setiawan',
      role: 'CEO & Founder',
    },
    {
      image: 'https://via.placeholder.com/150/93c5fd/ffffff?text=CMO', // Placeholder image
      name: 'Dewi Lestari',
      role: 'Chief Marketing Officer',
    },
    {
      image: 'https://via.placeholder.com/150/bfdbfe/ffffff?text=CTO', // Placeholder image
      name: 'Rudi Hartono',
      role: 'Chief Technology Officer',
    },
    {
      image: 'https://via.placeholder.com/150/dbeafe/ffffff?text=Lead+Designer', // Placeholder image
      name: 'Siti Aminah',
      role: 'Lead Designer',
    },
  ];

  const values = [
    {
      icon: <Heart size={48} />,
      title: 'Kualitas Terbaik',
      description: 'Kami berkomitmen menyediakan sepatu dengan material premium dan pengerjaan detail.',
    },
    {
      icon: <Users size={48} />,
      title: 'Kepuasan Pelanggan',
      description: 'Prioritas utama kami adalah pengalaman belanja yang menyenangkan dan memuaskan.',
    },
    {
      icon: <Globe size={48} />,
      title: 'Inovasi Berkelanjutan',
      description: 'Terus berinovasi dalam desain dan teknologi untuk sepatu masa depan.',
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-secondary-50 py-16">
      <div className="container mx-auto px-4">
        {/* Company Story */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Tentang Kami"
            title="Kisah di Balik Toko Sepatu"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://via.placeholder.com/600x400/3b82f6/ffffff?text=Our+Story"
                alt="Our Story"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-secondary-800 mb-4">
                Dari Mimpi Menjadi Kenyataan
              </h3>
              <p className="text-secondary-700 mb-4">
                Toko Sepatu didirikan pada tahun 2010 dengan visi sederhana: menyediakan sepatu berkualitas tinggi yang tidak hanya nyaman dipakai, tetapi juga mencerminkan gaya dan kepribadian pemakainya. Berawal dari toko kecil, kini kami telah berkembang menjadi destinasi utama bagi para pencinta sepatu di seluruh negeri.
              </p>
              <p className="text-secondary-700">
                Kami percaya bahwa setiap langkah adalah sebuah perjalanan, dan sepatu yang tepat adalah teman terbaik dalam perjalanan itu. Dengan dedikasi terhadap kualitas, desain inovatif, dan pelayanan pelanggan yang luar biasa, kami berkomitmen untuk terus menjadi pilihan pertama Anda.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Our Values */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Nilai Kami"
            title="Prinsip yang Kami Pegang Teguh"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="text-primary-600 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-800 mb-2">{value.title}</h3>
                <p className="text-secondary-600">{value.description}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Tim Kami"
            title="Bertemu dengan Para Ahli di Balik Layar"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard
                key={index}
                image={member.image}
                name={member.name}
                role={member.role}
              />
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;