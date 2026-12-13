import React from 'react';
import { Header } from '../components/Header.tsx';
import { Footer } from '../components/Footer.tsx';
import { Seo } from '../components/Seo.tsx';
import { buildWebPageSchema, buildBreadcrumbSchema, buildFaqSchema } from '../utils/seoSchema.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useToolSeo } from '../tools/shared/useToolSeo.ts';
import RelatedTools from '../tools/shared/RelatedTools.tsx';
import { RouteLink } from '../components/PageLink.tsx';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import DnsChecker from '../tools/dns-checker/components/DnsChecker.tsx';
import Guide, { faqItems } from '../tools/dns-checker/components/Guide.tsx';
import { toolStrings } from '../tools/dns-checker/i18n/index.ts';

const PATH = '/dns-checker';

/**
 * /dns-checker - lazy-loaded (App.tsx), so its code reaches only the
 * visitors of this page. The check runs on our server (server/dns/), which
 * asks public DNS servers and the domain's own name servers; nothing stored.
 */
export const DnsCheckerPage: React.FC = () => {
  const { t, currentLang, currentLangInfo } = useLanguage();

  const words = toolStrings(currentLang);
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  // Admin -> Tools SEO & FAQ, else the built-in words.
  const seo = useToolSeo('dns-checker', { title: words.title, description: words.subtitle, faq: faqItems(words) });
  const title = seo.title;

  return (
    <div className="min-h-screen bg-[#f6f0f4] dark:bg-[#0e0a17] text-[#2e2440] dark:text-[#f4eefb] flex flex-col transition-colors duration-200">
      <Seo
        title={title}
        description={seo.description}
        path={PATH}
        image={seo.image}
        noindex={seo.noindex}
        jsonLd={[
          buildWebPageSchema(title, seo.description, origin + PATH),
          buildBreadcrumbSchema([
            { name: t.header?.home || 'Home', url: origin + '/' },
            { name: words.title, url: origin + PATH },
          ]),
          buildFaqSchema(seo.faq),
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: words.title,
            description: seo.description,
            url: origin + PATH,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Any (web browser)',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
        ]}
      />
      <Header />

      <main className="flex-1 w-full py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 text-center mb-8 sm:mb-10">
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="text-[#341d5b] dark:bg-gradient-to-r dark:to-[#e6799f] bg-clip-text dark:text-transparent dark:from-[#d1b9f7] dark:via-[#a78bda] dark:to-[#e6799f]">
              {words.title}
            </span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">{words.subtitle}</p>
        </div>
        <DnsChecker t={words} lang={currentLang} />
        {/* Next step for VPN users: the DNS Leak Test (its words come from the home tile). */}
        <div className="mx-auto mt-5 w-full max-w-5xl px-4">
          <RouteLink
            route="dns-leak-test"
            className="group flex items-center gap-3 rounded-2xl border border-[#e9dcf7] bg-white/70 p-4 transition hover:border-[#a78bda] dark:border-[#2c2142] dark:bg-[#17112a]"
          >
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#6d46b8] dark:text-[#d1b9f7]" aria-hidden="true" />
            <span className="min-w-0 flex-1 text-sm">
              <span className="font-bold text-slate-900 dark:text-white">{t.toolsHub?.dnsLeakTitle}</span>
              <span className="block text-slate-600 dark:text-slate-400">{t.toolsHub?.dnsLeakDesc}</span>
            </span>
            <ArrowRight className={`h-4 w-4 shrink-0 text-[#6d46b8] dark:text-[#d1b9f7] ${currentLangInfo?.dir === 'rtl' ? 'rotate-180' : ''}`} aria-hidden="true" />
          </RouteLink>
        </div>
        <Guide t={words} faq={seo.faq} />
        <RelatedTools current="dns-checker" title={words.moreTools} />
      </main>

      <Footer />
    </div>
  );
};
