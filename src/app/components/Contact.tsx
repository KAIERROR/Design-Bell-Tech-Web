import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import type { LocalizedProps } from '../i18n';

export function Contact({ language }: LocalizedProps) {
  const copy = {
    en: {
      title: 'Building the Next Generation of AI Infrastructure.',
      subtitle: 'We are actively looking for strategic partners, developers, investors, and ecosystem collaborators.',
      partnership: 'Partnership Inquiry',
      subject: 'Partnership Inquiry'
    },
    zh: {
      title: '一起打造下一世代 AI 基礎設施',
      subtitle: '我們正在尋找策略夥伴、開發者、投資人與生態系合作夥伴',
      partnership: '合作洽詢',
      subject: '合作洽詢'
    }
  }[language];

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#F7F4EE]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -inset-20 bg-[#D8C6A3]/25 rounded-full blur-3xl"
            />
            <h2 className="relative text-3xl md:text-5xl lg:text-6xl font-bold text-[#171717] tracking-tight max-w-4xl">
              {copy.title}
            </h2>
          </div>

          <p className="text-lg md:text-xl text-[#5F6470] max-w-3xl mx-auto leading-relaxed">
            {copy.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <motion.a
              href="mailto:info@bell-tech.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#171717] text-white rounded-full font-medium hover:bg-black transition-all duration-200 flex items-center gap-2 group"
            >
              <Mail size={20} />
              info@bell-tech.com
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href={`mailto:info@bell-tech.com?subject=${encodeURIComponent(copy.subject)}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-black/15 text-[#171717] rounded-full font-medium hover:bg-white/70 transition-all duration-200 backdrop-blur-sm"
            >
              {copy.partnership}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
