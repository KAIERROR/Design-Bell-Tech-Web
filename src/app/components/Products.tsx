import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, FileText, Instagram, MessageCircle, Smartphone } from 'lucide-react';
import eatqLogo from '../../imports/EATQ_LOGO.jpg';
import type { LocalizedProps } from '../i18n';

export function Products({ language }: LocalizedProps) {
  const copy = {
    en: {
      title: 'Our Products',
      subtitle: 'Innovative solutions shaping the future of technology',
      featuresLabel: 'Key Features',
      socialLabel: 'Social',
      officialProductWebsite: 'Official product website',
      officialSiteInPreparation: 'Official site in preparation',
      products: [
        {
          description: 'Sustainable food discovery and surplus food distribution platform.',
          features: ['ESG-focused', 'QR code workflow', 'Food surplus matching', 'Map-based discovery'],
          status: 'MVP / Pilot Testing',
          buttons: ['Learn More', 'Visit Website', 'App Store']
        },
        {
          description: 'AI-native deployment and security review infrastructure for the Vibe Coding era.',
          features: ['AI app distribution', 'Automated security review', 'Model testing', 'Developer ecosystem'],
          status: 'In Preparation',
          buttons: ['Official Website', 'Developer Docs']
        }
      ]
    },
    zh: {
      title: '\u7522\u54c1\u670d\u52d9',
      subtitle: '\u4ee5\u53ef\u843d\u5730\u7684\u5275\u65b0\u65b9\u6848\uff0c\u63a8\u52d5\u672a\u4f86\u79d1\u6280\u61c9\u7528',
      featuresLabel: '\u6838\u5fc3\u529f\u80fd',
      socialLabel: '\u793e\u7fa4',
      officialProductWebsite: '\u5b98\u65b9\u7522\u54c1\u7db2\u7ad9',
      officialSiteInPreparation: '\u5b98\u65b9\u7db2\u7ad9\u7c4c\u5099\u4e2d',
      products: [
        {
          description: '\u6c38\u7e8c\u98f2\u98df\u63a2\u7d22\u8207\u5269\u98df\u5a92\u5408\u5e73\u53f0\uff0c\u5354\u52a9\u4f7f\u7528\u8005\u767c\u73fe\u9644\u8fd1\u9910\u98f2\u8cc7\u6e90\u4e26\u964d\u4f4e\u98df\u7269\u6d6a\u8cbb\u3002',
          features: ['ESG \u5c0e\u5411', 'QR Code \u6d41\u7a0b', '\u5269\u98df\u5a92\u5408', '\u5730\u5716\u5f0f\u63a2\u7d22'],
          status: 'MVP / \u8a66\u9ede\u6e2c\u8a66',
          buttons: ['\u4e86\u89e3\u66f4\u591a', '\u524d\u5f80\u7db2\u7ad9', 'App Store']
        },
        {
          description: '\u9762\u5411 Vibe Coding \u6642\u4ee3\u7684 AI \u539f\u751f\u90e8\u7f72\u8207\u5b89\u5168\u5be9\u67e5\u57fa\u790e\u8a2d\u65bd\u3002',
          features: ['AI \u61c9\u7528\u767c\u4f48', '\u81ea\u52d5\u5316\u5b89\u5168\u5be9\u67e5', '\u6a21\u578b\u6e2c\u8a66', '\u958b\u767c\u8005\u751f\u614b\u7cfb'],
          status: '\u7c4c\u5099\u4e2d',
          buttons: ['\u5b98\u65b9\u7db2\u7ad9', '\u958b\u767c\u6587\u4ef6']
        }
      ]
    }
  }[language];

  const products = [
    {
      name: 'EATQ',
      logo: eatqLogo,
      description: copy.products[0].description,
      features: copy.products[0].features,
      status: copy.products[0].status,
      statusColor: 'from-green-500/20 to-emerald-500/20 border-green-500/30',
      buttons: [
        { label: copy.products[0].buttons[0], icon: ArrowRight, href: 'https://eatq.com.tw' },
        { label: copy.products[0].buttons[1], icon: ExternalLink, href: 'https://eatq.com.tw' },
        { label: copy.products[0].buttons[2], icon: Smartphone, href: 'https://apps.apple.com/tw/app/eatq/id6755626515' }
      ],
      socialLinks: [
        { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/eatq.tw?igsh=bGdieTI3aHYzd2U1' },
        { label: 'Threads', icon: MessageCircle, href: 'https://www.threads.com/@eatq.tw?igshid=NTc4MTIwNjQ2YQ==' }
      ]
    },
    {
      name: 'BELL-D AI',
      logo: null,
      description: copy.products[1].description,
      features: copy.products[1].features,
      status: copy.products[1].status,
      statusColor: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
      buttons: [
        { label: copy.products[1].buttons[0], icon: ExternalLink, href: 'https://bell-d.ai' },
        { label: copy.products[1].buttons[1], icon: FileText, href: 'https://bell-d.ai' }
      ],
      socialLinks: [
        { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/belld.ai?igsh=MTBmcWJidml3enJrdQ==' },
        { label: 'Threads', icon: MessageCircle, href: 'https://www.threads.com/@belld.ai?igshid=NTc4MTIwNjQ2YQ==' }
      ]
    }
  ];

  return (
    <section id="products" className="relative py-24 md:py-32 bg-gradient-to-b from-[#F7F4EE] to-[#EFE9DE]">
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

        <div className="space-y-12 lg:space-y-20">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative p-8 lg:p-12 rounded-2xl bg-white/75 border border-black/10 backdrop-blur-xl overflow-hidden shadow-[0_18px_60px_rgba(35,31,26,0.08)]">
                <div className="absolute top-6 right-6">
                  <div className={`px-4 py-2 rounded-full text-xs font-medium bg-gradient-to-r ${product.statusColor} border backdrop-blur-sm text-[#171717]`}>
                    {product.status}
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold text-[#171717] mb-4 tracking-tight">
                        {product.name}
                      </h3>
                      <p className="text-lg text-[#5F6470] leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-[#171717] uppercase tracking-wider">
                        {copy.featuresLabel}
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {product.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-sm text-[#5F6470]"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-[#6E7480]" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-4">
                      {product.buttons.map((button, i) => (
                        <motion.a
                          key={button.label}
                          href={button.href}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${
                            i === 0
                              ? 'bg-[#171717] text-white hover:bg-black'
                              : 'border border-black/15 text-[#171717] hover:bg-white'
                          }`}
                        >
                          {button.label}
                          <button.icon size={16} />
                        </motion.a>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <span className="text-sm font-medium text-[#6E7480]">{copy.socialLabel}</span>
                      {product.socialLinks.map((social) => (
                        <motion.a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.08, y: -1 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/70 text-[#171717] transition-colors hover:bg-white"
                          aria-label={`${product.name} ${social.label}`}
                        >
                          <social.icon size={16} />
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#F7F4EE] to-white border border-black/10 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center space-y-4 p-8">
                        {product.logo ? (
                          <img
                            src={product.logo}
                            alt={`${product.name} logo`}
                            className="max-h-24 max-w-[260px] rounded-xl bg-white p-4 object-contain"
                          />
                        ) : (
                          <div className="w-20 h-20 mx-auto rounded-2xl bg-white border border-black/10 flex items-center justify-center">
                            <div className="text-3xl font-bold text-[#171717]">
                              {product.name.charAt(0)}
                            </div>
                          </div>
                        )}
                        <p className="text-sm text-[#5F6470]">
                          {product.name === 'BELL-D AI' ? copy.officialSiteInPreparation : copy.officialProductWebsite}
                        </p>
                      </div>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-[#D8C6A3]/30 to-transparent rounded-full blur-3xl" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
