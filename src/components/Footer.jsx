import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-secondary-200 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Us */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Toko Sepatu</h3>
          <p className="text-sm">
            Langkah Anda, Gaya Kami. Menghadirkan koleksi sepatu terbaik untuk setiap momen dalam hidup Anda.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Tautan Cepat</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-primary-400 transition-colors duration-200">Beranda</Link></li>
            <li><Link to="/about" className="hover:text-primary-400 transition-colors duration-200">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-primary-400 transition-colors duration-200">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-primary-400 transition-colors duration-200">Galeri</Link></li>
            <li><Link to="/contact" className="hover:text-primary-400 transition-colors duration-200">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={18} className="text-primary-400" />
              Jl. Kaki Lima No. 123, Jakarta
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-primary-400" />
              (021) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-primary-400" />
              info@tokosepatu.com
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Ikuti Kami</h3>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
              <Facebook size={24} />
            </a>
            <a href="#" aria-label="Instagram" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
              <Instagram size={24} />
            </a>
            <a href="#" aria-label="Twitter" className="text-secondary-400 hover:text-primary-400 transition-colors duration-200">
              <Twitter size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-700 mt-8 pt-8 text-center text-sm text-secondary-400">
        &copy; {new Date().getFullYear()} Toko Sepatu. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;