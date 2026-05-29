import { motion } from 'motion/react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import type { LocalizedProps } from '../i18n';

export function DevStatus({ language }: LocalizedProps) {
  const copy = {
    en: {
      title: 'Development Status',
      subtitle: 'Building the future, one milestone at a time',
      updated: 'Updated: May 2026',
      items: [
        { product: 'EATQ', status: 'Pilot Testing' },
        { product: 'BELL-D AI', status: 'In Preparation' },
        { product: 'Bell Platform Systems', status: 'Internal Development' }
      ]
    },
    zh: {
      title: '\u958b\u767c\u72c0\u614b',
      subtitle: '\u4ee5\u968e\u6bb5\u6027\u91cc\u7a0b\u7891\u63a8\u9032\u7522\u54c1\u843d\u5730\u8207\u5e73\u53f0\u5efa\u8a2d\u3002',
      updated: '\u66f4\u65b0\u6642\u9593\uff1a2026 \u5e74 5 \u6708',
      items: [
        { product: 'EATQ', status: '\u8a66\u9ede\u6e2c\u8a66' },
        { product: 'BELL-D AI', status: '\u7c4c\u5099\u4e2d' },
        { product: 'Bell Platform Systems', status: '\u5167\u90e8\u958b\u767c\u4e2d' }
      ]
    }
  }[language];

  const timeline = [
    {
      product: copy.items[0].product,
      status: copy.items[0].status,
      progress: 85,
      icon: CheckCircle2,
      color: 'text-green-500',
      bgColor: 'bg-green-500/20'
    },
    {
      product: copy.items[1].product,
      status: copy.items[1].status,
      progress: 60,
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/20'
    },
    {
      product: copy.items[2].product,
      status: copy.items[2].status,
      progress: 35,
      icon: Circle,
      color: 'text-[#5F6470]',
      bgColor: 'bg-black/5'
    }
  ];

  return (
    <section id="status" className="relative py-24 md:py-32 bg-gradient-to-b from-[#EFE9DE] to-[#F7F4EE]">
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

        <div className="max-w-4xl mx-auto space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.product}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              <div className="p-8 rounded-2xl bg-white/75 border border-black/10 backdrop-blur-xl shadow-[0_18px_60px_rgba(35,31,26,0.08)]">
                <div className="flex items-start gap-6">
                  <div className={`w-12 h-12 rounded-xl ${item.bgColor} border border-black/10 flex items-center justify-center flex-shrink-0`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <h3 className="text-2xl font-semibold text-[#171717] mb-1 tracking-tight">
                          {item.product}
                        </h3>
                        <p className="text-sm text-[#5F6470]">
                          {item.status}
                        </p>
                      </div>
                      <div className={`px-4 py-1.5 rounded-full text-sm font-medium ${item.bgColor} ${item.color}`}>
                        {item.progress}%
                      </div>
                    </div>

                    <div className="relative h-2 bg-black/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                        className={`absolute inset-y-0 left-0 ${item.bgColor} rounded-full`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-[#5F6470]">
            {copy.updated}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
