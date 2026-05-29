import { motion } from 'motion/react';
import { Linkedin } from 'lucide-react';
import kaiImage from '../../imports/CEO-new.jpg';
import garyImage from '../../imports/image.png';
import jingImage from '../../imports/image-1.png';
import pitchImage from '../../imports/image-4.png';
import portwellLogo from '../../imports/advisor-portwell.png';
import trustedSolutionsLogo from '../../imports/advisor-trusted-solutions.svg';
import hengyingLogo from '../../imports/advisor-hengying.png';
import huangAdvisorImage from '../../imports/advisor-huang-wen-chin.png';
import linAdvisorImage from '../../imports/advisor-lin-chia-wei.png';
import leeAdvisorImage from '../../imports/advisor-lee-cheng-fang.png';
import type { LocalizedProps } from '../i18n';
import { VirtualizedGrid } from './VirtualizedGrid';

const linkedInUrls = [
  'https://www.linkedin.com/in/%E6%A5%B7%E7%BF%94-%E9%BB%83kai/',
  'https://www.linkedin.com/in/%E5%86%A0%E6%AF%85-%E8%94%A1-a63885335/',
  'https://www.linkedin.com/in/%E7%92%9F%E5%84%80-%E8%97%8D-071095276/'
];

export function Team({ language }: LocalizedProps) {
  const copy = {
    en: {
      title: 'Leadership Team',
      subtitle: 'A compact founding team building practical AI infrastructure.',
      advisorTitle: 'Advisors',
      advisorSubtitle: 'Strategic advisors supporting corporate governance, investment, and commercialization.',
      connect: 'LinkedIn',
      demoCaption: 'Kai presenting at NTU Demo Day 2025',
      members: [
        {
          name: 'Kai Huang',
          role: 'Founder & CEO',
          bio: 'Product strategy, business development, and AI platform direction.'
        },
        {
          name: 'Gary Tsai',
          role: 'Chief Architect & Co-Founder',
          bio: 'System architecture, infrastructure planning, and scalable platform design.'
        },
        {
          name: 'Jing Lan',
          role: 'CTO & Co-Founder',
          bio: 'AI application engineering, technical execution, and product delivery.'
        }
      ],
      advisors: [
        {
          name: 'Wen-Chin Huang',
          role: 'Former Director / Supervisor, Portwell Inc.'
        },
        {
          name: 'Chia-Wei Lin',
          role: 'Director & Executive Vice President, Trusted Solutions Co., Ltd.'
        },
        {
          name: 'Cheng-Fang Lee',
          role: 'General Manager, Heng Ying Investment Co., Ltd.'
        }
      ]
    },
    zh: {
      title: '\u6838\u5fc3\u5718\u968a',
      subtitle: '\u4ee5\u7cbe\u5be6\u5718\u968a\u63a8\u9032 AI \u57fa\u790e\u8a2d\u65bd\u3001\u7522\u54c1\u8a2d\u8a08\u8207\u5546\u696d\u843d\u5730\u3002',
      advisorTitle: '\u9867\u554f\u5718\u968a',
      advisorSubtitle: '\u4ee5\u7522\u696d\u7d93\u9a57\u3001\u6295\u8cc7\u8996\u89d2\u8207\u5546\u696d\u8cc7\u6e90\u652f\u6301\u516c\u53f8\u767c\u5c55\u3002',
      connect: 'LinkedIn',
      demoCaption: '\u9ec3\u6977\u7fd4 Kai \u65bc 2025 \u53f0\u5927 Demo Day \u7c21\u5831',
      members: [
        {
          name: '\u9ec3\u6977\u7fd4 Kai',
          role: 'Founder & CEO',
          bio: '\u8ca0\u8cac\u7522\u54c1\u7b56\u7565\u3001\u5546\u696d\u62d3\u5c55\u8207 AI \u5e73\u53f0\u767c\u5c55\u65b9\u5411\u3002'
        },
        {
          name: '\u8521\u51a0\u6bc5 Gary',
          role: 'Chief Architect & Co-Founder',
          bio: '\u8ca0\u8cac\u7cfb\u7d71\u67b6\u69cb\u3001\u57fa\u790e\u8a2d\u65bd\u898f\u5283\u8207\u5e73\u53f0\u64f4\u5c55\u8a2d\u8a08\u3002'
        },
        {
          name: '\u862d\u749f\u5100 Jing',
          role: 'CTO & Co-Founder',
          bio: '\u8ca0\u8cac AI \u61c9\u7528\u5de5\u7a0b\u3001\u6280\u8853\u57f7\u884c\u8207\u7522\u54c1\u4ea4\u4ed8\u3002'
        }
      ],
      advisors: [
        {
          name: '\u9ec3\u6587\u9032',
          role: '\u524d\u745e\u50b3\u79d1\u6280\u80a1\u4efd\u6709\u9650\u516c\u53f8\u8463\u76e3'
        },
        {
          name: '\u6797\u4f73\u7def',
          role: '\u5146\u5229\u8c50\u80a1\u4efd\u6709\u9650\u516c\u53f8\u8463\u4e8b\u517c\u57f7\u884c\u526f\u7e3d'
        },
        {
          name: '\u674e\u653f\u82b3',
          role: '\u6052\u76c8\u6295\u8cc7\u80a1\u4efd\u6709\u9650\u516c\u53f8\u7e3d\u7d93\u7406'
        }
      ]
    }
  }[language];

  const images = [kaiImage, garyImage, jingImage];
  const advisorLogos = [portwellLogo, trustedSolutionsLogo, hengyingLogo];
  const advisorImages = [huangAdvisorImage, linAdvisorImage, leeAdvisorImage];
  const team = copy.members.map((member, index) => ({
    ...member,
    image: images[index],
    linkedInUrl: linkedInUrls[index]
  }));
  const advisors = copy.advisors.map((advisor, index) => ({
    ...advisor,
    logo: advisorLogos[index],
    image: advisorImages[index]
  }));

  return (
    <section id="team" className="relative py-24 md:py-32 bg-[#F7F4EE]">
      <div className="max-w-[1180px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-[#171717] tracking-tight mb-4">
            {copy.title}
          </h2>
          <p className="text-base md:text-lg text-[#5F6470] max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        <VirtualizedGrid
          items={team}
          minItemWidth={300}
          rowHeight={390}
          gap={28}
          className="mb-12"
          gridClassName="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-7"
          itemKey={(member) => member.name}
          renderItem={({ item: member, index }) => (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              whileHover={{ y: -5 }}
              className="h-full rounded-2xl border border-black/10 bg-white/75 px-6 py-7 text-center shadow-[0_18px_60px_rgba(35,31,26,0.08)] backdrop-blur"
            >
              <div className="mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full border border-black/10 bg-[#E9E5DC] shadow-inner md:h-32 md:w-32">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>

              <h3 className="text-xl font-semibold text-[#171717] tracking-tight">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#6E7480]">
                {member.role}
              </p>
              <p className="mx-auto mt-4 max-w-[280px] text-sm leading-relaxed text-[#5F6470]">
                {member.bio}
              </p>

              <motion.a
                href={member.linkedInUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#171717] transition-colors hover:bg-[#171717] hover:text-white"
              >
                <Linkedin size={15} />
                <span>{copy.connect}</span>
              </motion.a>
            </motion.div>
          )}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 rounded-2xl border border-black/10 bg-white/55 p-6 md:p-8 shadow-[0_14px_45px_rgba(35,31,26,0.06)]"
        >
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#171717]">
                {copy.advisorTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5F6470]">
                {copy.advisorSubtitle}
              </p>
            </div>
          </div>

          <VirtualizedGrid
            items={advisors}
            minItemWidth={300}
            rowHeight={220}
            gap={12}
            gridClassName="grid grid-cols-1 gap-3 md:grid-cols-3"
            itemKey={(advisor) => advisor.name}
            renderItem={({ item: advisor, index }) => (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="h-full rounded-xl border border-black/10 bg-[#F7F4EE]/80 p-4"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-black/10 bg-white">
                    <img
                      src={advisor.image}
                      alt={advisor.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex h-14 min-w-[150px] items-center justify-center rounded-lg border border-black/5 bg-[#EFEAE1] px-4 shadow-inner shadow-white/60">
                    <img
                      src={advisor.logo}
                      alt={advisor.name}
                      className="max-h-9 max-w-[128px] object-contain mix-blend-multiply opacity-90"
                    />
                  </div>
                </div>
                <h4 className="text-base font-semibold text-[#171717]">
                  {advisor.name}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#5F6470]">
                  {advisor.role}
                </p>
              </motion.div>
            )}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_18px_60px_rgba(35,31,26,0.08)]"
        >
          <div className="aspect-[21/9] overflow-hidden">
            <img
              src={pitchImage}
              alt={copy.demoCaption}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/65 to-transparent p-6">
            <p className="text-base md:text-lg font-medium text-white">
              {copy.demoCaption}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
