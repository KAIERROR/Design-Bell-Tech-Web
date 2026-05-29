import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import type { LocalizedProps } from '../i18n';

export function Hero({ language }: LocalizedProps) {
  const copy = {
    en: {
      title: 'Building AI Infrastructure for the Next Generation.',
      description: 'Bell Tech develops AI applications, digital platforms, and intelligent security systems for the future of software creation.',
      products: 'Explore Products',
      contact: 'Contact Us'
    },
    zh: {
      title: '打造下一世代的 AI 基礎設施',
      description: '貝爾科技專注於 AI 應用、數位平台與智慧安全審查系統，協助新世代軟體創作者更安全、更有效率地完成產品',
      products: '探索產品',
      contact: '聯絡我們'
    }
  }[language];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F4EE] via-[#FFFFFF] to-[#EFE9DE]" />

        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(35, 31, 26, 0.12)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D8C6A3]/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#B7C8D8]/25 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-8"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#171717] tracking-tight leading-[1.1] max-w-5xl mx-auto">
            {copy.title}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-[#5F6470] max-w-3xl mx-auto leading-relaxed"
          >
            {copy.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#171717] text-white rounded-full font-medium hover:bg-black transition-all duration-200 flex items-center gap-2 group"
            >
              {copy.products}
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-black/15 text-[#171717] rounded-full font-medium hover:bg-white/70 transition-all duration-200 backdrop-blur-sm"
            >
              {copy.contact}
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-black/20 rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-black/45 rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
