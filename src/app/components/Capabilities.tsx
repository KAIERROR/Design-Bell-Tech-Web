import { motion } from 'motion/react';
import { Cpu, Globe, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { LocalizedProps } from '../i18n';

type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type CapabilitiesCopy = {
  title: string;
  subtitle: string;
  capabilities: Capability[];
};

const copyByLanguage: Record<LocalizedProps['language'], CapabilitiesCopy> = {
  en: {
    title: 'Our Capabilities',
    subtitle: 'We build infrastructure for the future of software development',
    capabilities: [
      {
        icon: Cpu,
        title: 'AI Application Development',
        description:
          'Building next-generation AI-powered applications with cutting-edge technology and user-centric design.'
      },
      {
        icon: Globe,
        title: 'Digital Platform Architecture',
        description:
          'Scalable infrastructure and platform solutions designed for modern web and mobile ecosystems.'
      },
      {
        icon: Shield,
        title: 'AI Security Review Systems',
        description:
          'Intelligent automated security analysis and deployment validation for the vibe coding era.'
      }
    ]
  },
  zh: {
    title: '核心能力',
    subtitle: '我們建構面向未來軟體開發流程的實用 AI 基礎設施。',
    capabilities: [
      {
        icon: Cpu,
        title: 'AI 應用開發',
        description:
          '以產品目標與使用者體驗為核心，打造可落地、可擴展的 AI 應用服務。'
      },
      {
        icon: Globe,
        title: '數位平台架構',
        description:
          '規劃現代網頁與行動服務所需的平台架構，支援 MVP 驗證與後續規模化。'
      },
      {
        icon: Shield,
        title: 'AI 安全審查系統',
        description:
          '建立自動化安全分析與部署驗證流程，降低 AI 應用上線前的技術風險。'
      }
    ]
  }
};

export function Capabilities({ language }: LocalizedProps) {
  const copy = copyByLanguage[language];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#F7F4EE]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-[#171717] tracking-tight mb-6">
            {copy.title}
          </h2>
          <p className="text-lg text-[#5F6470] max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {copy.capabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative p-8 lg:p-10 rounded-2xl bg-white/75 border border-black/10 backdrop-blur-xl overflow-hidden shadow-[0_18px_60px_rgba(35,31,26,0.08)]">
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-[#E9E1D2]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#F1ECE3] border border-black/10 flex items-center justify-center mb-6 group-hover:bg-white transition-all duration-300">
                    <capability.icon className="w-7 h-7 text-[#171717]" />
                  </div>

                  <h3 className="text-2xl font-semibold text-[#171717] mb-4 tracking-tight">
                    {capability.title}
                  </h3>

                  <p className="text-[#5F6470] leading-relaxed">
                    {capability.description}
                  </p>
                </div>

                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#D8C6A3]/30 rounded-full blur-3xl transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
