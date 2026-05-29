import { motion } from 'motion/react';
import pos1Logo from '../../imports/partner-pos1.png';
import eatqNtuLogo from '../../imports/partner-eatq-ntu.png';
import ministryLogo from '../../imports/partner-ministry-education.png';
import ntuiicLogo from '../../imports/partner-ntuiic.png';
import mitwellLogo from '../../imports/partner-mitwell.png';
import yihmingLogo from '../../imports/partner-yihming.png';
import longRiverLogo from '../../imports/partner-long-river.svg';
import trustedSolutionsLogo from '../../imports/advisor-trusted-solutions.svg';
import type { LocalizedProps } from '../i18n';
import { VirtualizedGrid } from './VirtualizedGrid';

export function Partners({ language }: LocalizedProps) {
  const copy = {
    en: {
      title: 'Partners',
      subtitle: 'Collaborating with organizations across education, incubation, technology, and commerce.',
      listTitle: 'Current Collaboration Network',
      partners: [
        { name: 'POS1 Technology Co., Ltd.', logo: pos1Logo },
        { name: 'EatQ NTU', logo: eatqNtuLogo },
        { name: 'Ministry of Education', logo: ministryLogo },
        { name: 'NTU Innovation Incubation Center', logo: ntuiicLogo },
        { name: 'MiTWell / Rayli Intelligent Works Co., Ltd.', logo: mitwellLogo },
        { name: 'Yi Ming Trading', logo: yihmingLogo },
        { name: 'Trusted Solutions Co., Ltd.', logo: trustedSolutionsLogo },
        { name: 'Long River International Patent & Trademark Law Office', logo: longRiverLogo }
      ]
    },
    zh: {
      title: '\u5408\u4f5c\u5925\u4f34',
      subtitle: '\u8207\u6559\u80b2\u3001\u80b2\u6210\u3001\u79d1\u6280\u8207\u5546\u52d9\u9818\u57df\u7684\u7d44\u7e54\u5171\u540c\u63a8\u9032\u7522\u54c1\u843d\u5730\u3002',
      listTitle: '\u76ee\u524d\u5408\u4f5c\u7db2\u7d61',
      partners: [
        { name: '\u666e\u4e16\u73a9\u79d1\u6280\u80a1\u4efd\u6709\u9650\u516c\u53f8', logo: pos1Logo },
        { name: '\u5403\u8ca8\u53f0\u5927', logo: eatqNtuLogo },
        { name: '\u6559\u80b2\u90e8', logo: ministryLogo },
        { name: '\u570b\u7acb\u81fa\u7063\u5927\u5b78\u5275\u65b0\u80b2\u6210\u4e2d\u5fc3', logo: ntuiicLogo },
        { name: 'MiTWell / \u745e\u5229\u667a\u5de5\u80a1\u4efd\u6709\u9650\u516c\u53f8', logo: mitwellLogo },
        { name: '\u76ca\u660e\u8cbf\u6613', logo: yihmingLogo },
        { name: '\u5146\u5229\u8c50\u80a1\u4efd\u6709\u9650\u516c\u53f8', logo: trustedSolutionsLogo },
        { name: '\u9577\u6c5f\u570b\u969b\u5c08\u5229\u5546\u6a19\u4e8b\u52d9\u6240', logo: longRiverLogo }
      ]
    }
  }[language];

  const marqueePartners = [...copy.partners, ...copy.partners];

  return (
    <section id="partners" className="relative py-24 md:py-32 bg-[#F7F4EE] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-[#171717] tracking-tight mb-6">
            {copy.title}
          </h2>
          <p className="text-lg text-[#5F6470] max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-2xl bg-white/75 border border-black/10 backdrop-blur-xl overflow-hidden shadow-[0_18px_60px_rgba(35,31,26,0.08)]"
        >
          <div className="relative py-10 md:py-14">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

            <div className="partners-marquee flex w-max gap-6 md:gap-8">
              {marqueePartners.map((partner, index) => (
                <div
                  key={`${partner.name}-${index}`}
                  className="flex h-28 w-56 md:h-32 md:w-64 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white px-6 shadow-[0_16px_50px_rgba(35,31,26,0.08)]"
                  aria-label={partner.name}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-20 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10"
        >
          <h3 className="text-xl font-semibold text-[#171717] mb-5 tracking-tight">
            {copy.listTitle}
          </h3>
          <VirtualizedGrid
            items={copy.partners}
            minItemWidth={300}
            rowHeight={72}
            gap={12}
            gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            itemKey={(partner) => partner.name}
            renderItem={({ item: partner, index }) => (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex h-full items-center gap-3 rounded-xl border border-black/10 bg-white/70 px-4 py-3"
              >
                <div className="h-2 w-2 rounded-full bg-[#171717]" />
                <span className="text-sm md:text-base text-[#5F6470]">
                  {partner.name}
                </span>
              </motion.div>
            )}
          />
        </motion.div>
      </div>
    </section>
  );
}
