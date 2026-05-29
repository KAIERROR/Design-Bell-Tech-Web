import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import logo from '../../imports/bell-tech-logo-dark.png';
import type { Language } from '../i18n';

type NavbarProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: language === 'en' ? 'Home' : '首頁', href: '#home' },
    { label: language === 'en' ? 'Products' : '產品', href: '#products' },
    { label: language === 'en' ? 'Partners' : '合作夥伴', href: '#partners' },
    { label: language === 'en' ? 'About' : '能力', href: '#about' },
    { label: language === 'en' ? 'Team' : '團隊', href: '#team' },
    { label: language === 'en' ? 'Contact' : '聯絡', href: '#contact' }
  ];

  const toggleLanguage = () => {
    onLanguageChange(language === 'en' ? 'zh' : 'en');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F7F4EE]/85 backdrop-blur-xl border-b border-black/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <motion.a
            href="#home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <img src={logo} alt="Bell Tech" className="h-10 w-10 rounded-lg object-cover" />
            <span className="text-xl font-semibold tracking-tight text-[#171717]">Bell Tech</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="text-sm text-[#5F6470] hover:text-[#171717] transition-colors duration-200"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={toggleLanguage}
              className="text-sm text-[#5F6470] hover:text-[#171717] transition-colors duration-200 px-3 py-1 border border-black/10 rounded-full bg-white/50"
            >
              {language === 'en' ? '中文' : 'EN'}
            </motion.button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#171717]"
            aria-label={language === 'en' ? 'Toggle navigation menu' : '切換導覽選單'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#F7F4EE]/95 backdrop-blur-xl border-b border-black/10"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#5F6470] hover:text-[#171717] transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className="text-sm text-[#5F6470] hover:text-[#171717] transition-colors duration-200 px-3 py-1 border border-black/10 rounded-full bg-white/50 w-fit"
            >
              {language === 'en' ? '中文' : 'EN'}
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
