import { motion } from 'motion/react';
import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import logo from '../../imports/bell-tech-logo-dark.png';
import type { LocalizedProps } from '../i18n';

const companyLinkedInUrl =
  'https://www.linkedin.com/company/%E8%B2%9D%E7%88%BE%E7%A7%91%E6%8A%80%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8belltech/';

export function Footer({ language }: LocalizedProps) {
  const copy = {
    en: {
      description: 'Building AI infrastructure for the next generation of software development.',
      columns: [
        {
          title: 'Products',
          links: [
            { label: 'EATQ', href: 'https://eatq.com.tw' },
            { label: 'BELL-D AI', href: 'https://bell-d.ai' },
            { label: 'Platform', href: '#products' }
          ]
        },
        {
          title: 'Company',
          links: [
            { label: 'About', href: '#about' },
            { label: 'Team', href: '#team' },
            { label: 'Careers', href: '#contact' },
            { label: 'Blog', href: companyLinkedInUrl }
          ]
        },
        {
          title: 'Resources',
          links: [
            { label: 'Documentation', href: 'https://bell-d.ai' },
            { label: 'Support', href: 'mailto:info@bell-tech.com' },
            { label: 'Status', href: '#status' }
          ]
        }
      ],
      addressLabel: 'Address',
      address: '8F, No. 106, Sec. 1, Zhonghua Rd., Wanhua Dist., Taipei City 108, Taiwan',
      utilityLinks: [
        { label: 'Privacy', href: '#privacy' },
        { label: 'Terms', href: '#terms' }
      ]
    },
    zh: {
      description: '\u6253\u9020\u9762\u5411\u4e0b\u4e00\u4e16\u4ee3\u8edf\u9ad4\u958b\u767c\u6d41\u7a0b\u7684 AI \u57fa\u790e\u8a2d\u65bd\u3002',
      columns: [
        {
          title: '\u7522\u54c1',
          links: [
            { label: 'EATQ', href: 'https://eatq.com.tw' },
            { label: 'BELL-D AI', href: 'https://bell-d.ai' },
            { label: '\u5e73\u53f0', href: '#products' }
          ]
        },
        {
          title: '\u516c\u53f8',
          links: [
            { label: '\u95dc\u65bc\u6211\u5011', href: '#about' },
            { label: '\u5718\u968a', href: '#team' },
            { label: '\u8077\u6daf', href: '#contact' },
            { label: '\u90e8\u843d\u683c', href: companyLinkedInUrl }
          ]
        },
        {
          title: '\u8cc7\u6e90',
          links: [
            { label: '\u6587\u4ef6', href: 'https://bell-d.ai' },
            { label: '\u652f\u63f4', href: 'mailto:info@bell-tech.com' },
            { label: '\u72c0\u614b', href: '#status' }
          ]
        }
      ],
      addressLabel: '\u5730\u5740',
      address: '\u53f0\u5317\u5e02108\u4e2d\u83ef\u8def\u4e00\u6bb5106\u865f8\u6a13',
      utilityLinks: [
        { label: '\u96b1\u79c1\u6b0a', href: '#privacy' },
        { label: '\u670d\u52d9\u689d\u6b3e', href: '#terms' }
      ]
    }
  }[language];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/bell__tech?igsh=MWY3enEyaHA3bTQ5Mw==' },
    { icon: MessageCircle, label: 'Threads', href: 'https://www.threads.com/@bell__tech?igshid=NTc4MTIwNjQ2YQ==' },
    { icon: Linkedin, label: 'LinkedIn', href: companyLinkedInUrl },
    { icon: Mail, label: 'Email', href: 'mailto:info@bell-tech.com' }
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#EFE9DE] to-[#E5DDD0] border-t border-black/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <img src={logo} alt="Bell Tech" className="h-11 w-11 rounded-lg object-cover" />
              <span className="text-xl font-semibold tracking-tight text-[#171717]">Bell Tech</span>
            </div>
            <p className="text-[#5F6470] leading-relaxed max-w-md">
              {copy.description}
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white/70 border border-black/10 flex items-center justify-center hover:bg-white transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={18} className="text-[#171717]" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {copy.columns.map((column, index) => (
              <motion.div
                key={column.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="space-y-4"
              >
                <h4 className="text-sm font-semibold text-[#171717] uppercase tracking-wider">
                  {column.title}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="text-sm text-[#5F6470] hover:text-[#171717] transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-black/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="space-y-1 text-center md:text-left">
              <p className="text-sm text-[#5F6470]">
                &copy; 2026 Bell Tech. All rights reserved.
              </p>
              <p className="text-sm text-[#5F6470]">
                {copy.addressLabel}: {copy.address}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {copy.utilityLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="text-sm text-[#5F6470] hover:text-[#171717] transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
