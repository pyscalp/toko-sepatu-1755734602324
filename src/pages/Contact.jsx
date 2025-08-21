import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form data submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-secondary-50 py-16">
      <div className="container mx-auto px-4">
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <SectionHeader
            subtitle="Hubungi Kami"
            title="Kami Siap Membantu Anda"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-secondary-900 mb-6">Kirim Pesan kepada Kami</h3>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { required: 'Nama lengkap wajib diisi' })}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-500' : 'border-secondary-300'}`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', {
                      required: 'Email wajib diisi',
                      pattern: {
                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                        message: 'Format email tidak valid'
                      }
                    })}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-500' : 'border-secondary-300'}`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-secondary-700 mb-1">Subjek</label>
                  <input
                    type="text"
                    id="subject"
                    {...register('subject', { required: 'Subjek wajib diisi' })}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.subject ? 'border-red-500' : 'border-secondary-300'}`}
                  />
                  {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-1">Pesan</label>
                  <textarea
                    id="message"
                    rows="5"
                    {...register('message', { required: 'Pesan wajib diisi' })}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.message ? 'border-red-500' : 'border-secondary-300'}`}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                </div>
                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Kirim Pesan
                </Button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-secondary-900 mb-6">Informasi Kontak</h3>
                <ul className="space-y-4 text-secondary-700">
                  <li className="flex items-start gap-3">
                    <MapPin size={24} className="text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Alamat Kami:</p>
                      <p>Jl. Kaki Lima No. 123, Blok A, Jakarta Pusat, 10110</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={24} className="text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Telepon:</p>
                      <p>(021) 123-4567</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail size={24} className="text-primary-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold">Email:</p>
                      <p>info@tokosepatu.com</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-8">
                  <h4 className="text-xl font-bold text-secondary-900 mb-4">Ikuti Kami</h4>
                  <div className="flex space-x-5">
                    <a href="#" aria-label="Facebook" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
                      <Facebook size={32} />
                    </a>
                    <a href="#" aria-label="Instagram" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
                      <Instagram size={32} />
                    </a>
                    <a href="#" aria-label="Twitter" className="text-secondary-600 hover:text-primary-600 transition-colors duration-200">
                      <Twitter size={32} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white p-4 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">Lokasi Kami</h3>
                <div className="aspect-w-16 aspect-h-9 w-full rounded-md overflow-hidden">
                  {/* Placeholder for Google Maps Embed */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.300660601974!2d106.8229983147699!3d-6.22209999549645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e49b1a2b1f%3A0x1e6a7b1c2d3e4f5a!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Our Location on Map"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Contact;