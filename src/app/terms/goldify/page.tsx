// src/app/terms/goldify/page.tsx
// Terms of Service for the Goldify Pro Android app ("Goldify: Gold Rate &
// Converter" on Google Play). Given to the Google Play Console as the Terms of
// Service URL (App content → Trader status and Terms of Service).
//
// Goldify shows live gold, silver and market prices and does gold arithmetic, so
// besides the usual licence and liability terms these say plainly that rates are
// indicative and nothing in the app is financial advice. The privacy policy for
// the app lives on goldify.pro (see PRIVACY_URL); keep the two consistent.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  FileText, Smartphone, LineChart, Calculator, UserRound, Store, BellRing, Megaphone,
  Ban, Copyright, Wrench, TriangleAlert, Scale, Power, Gavel, RefreshCw, Mail,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { amber } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = amber

const url = `${SITE.url}/terms/goldify`
const APP = 'Goldify Pro'
const STORE_NAME = 'Goldify: Gold Rate & Converter'
const PACKAGE = 'com.goldify.pro'
const CONTACT = 'gold@goldify.pro'
const PRIVACY_URL = 'https://goldify.pro/goldify-pro-app-privacy'
const EFFECTIVE = 'December 17, 2026'

export const metadata: Metadata = {
  title: `${APP} Terms of Service`,
  description: `Terms of Service for ${APP} (${STORE_NAME}), the gold rate, converter and jewellery shop app for Android: your licence, your account, indicative prices and no financial advice, calculators, shop records, price alerts, advertising, and the limits of our liability.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Terms of Service`,
    description: `The rules for using ${APP}: a free app for live gold rates, gold calculators and jewellery shop records.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function GoldifyTermsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${url}/#webpage`,
          url,
          name: `${APP} — Terms of Service`,
          description: `Terms of Service for the ${APP} Android application.`,
          inLanguage: SITE.language,
          isPartOf: { '@id': `${SITE.url}/#website` },
          datePublished: '2026-12-17',
          dateModified: '2026-12-17',
          publisher: { '@id': `${SITE.url}/#person` },
        }}
      />

      <LegalPage
        app={APP}
        document="Terms of Service"
        effective={EFFECTIVE}
        appliesTo={
          <>
            Applies to {APP}, listed on Google Play as &ldquo;{STORE_NAME}&rdquo; (
            <code className="font-mono">{PACKAGE}</code>).
          </>
        }
        summary={
          <>
            {APP} is a free app for live gold, silver and market prices, gold converters
            and calculators, price alerts, a personal gold portfolio and jewellery shop
            records. The prices it shows are for information only: they come from outside
            data sources, can be delayed or wrong, and may differ from what a jeweller or
            dealer near you charges. Nothing in the app is financial or investment advice,
            so check before you buy, sell or price anything. You are responsible for your
            account and for the records you keep in it. The app is provided as it is,
            without guarantees. Your legal rights as a consumer are not reduced by anything
            here.
          </>
        }
        caption={`${APP} · Gold Rate & Converter`}
      >
        <Section icon={FileText} title="1. Agreement to these terms">
          <p>
            These Terms of Service are an agreement between you and {SITE.legalName}
            {' '}(&ldquo;we&rdquo;, &ldquo;us&rdquo;), the developer of {APP}. By installing or
            using the app you agree to them. If you use the app for a business, such as a
            jewellery shop, you agree to them on behalf of that business as well. If you do
            not agree, please do not use the app.
          </p>
          <p>
            Your use of the app is also subject to the{' '}
            <A href={PRIVACY_URL}>{APP} Privacy Policy</A>, and your download from Google
            Play is subject to Google Play&rsquo;s own terms.
          </p>
        </Section>

        <Section icon={Smartphone} title="2. The app and your licence">
          <p>
            {APP} shows live gold and silver rates for more than 100 countries, historical
            charts, and a markets watchlist of metals and cryptocurrencies. It converts
            between weight units such as grams, tola, ounces, masha and ratti, and includes
            karat, purity and money-to-gold calculators. With an account you can also set
            price alerts, keep a personal record of the gold you own, and manage jewellery
            shop records such as sales, customers and balances.
          </p>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable licence to
            install and use the app on Android devices you own or control, including for
            your own business. The app is licensed to you, not sold.
          </p>
        </Section>

        <Section icon={LineChart} title="3. Prices are for information only">
          <ul className={LIST}>
            <Term label="Indicative rates">
              gold, silver, metal and cryptocurrency prices, exchange rates and charts come
              from third-party data sources. They may be delayed, incomplete or wrong, and
              may be unavailable at times.
            </Term>
            <Term label="Local prices differ">
              the rates shown are worked out from international prices and exchange rates.
              The price a jeweller, bank or dealer actually charges you can differ because of
              making charges, premiums, taxes, purity and local market conditions.
            </Term>
            <Term label="Not financial advice">
              nothing in {APP}, including its rates, charts, insights, articles and guides,
              is financial, investment, tax or legal advice, or a recommendation to buy or
              sell anything. Decisions you make about buying, selling, pricing or investing
              are your own. Confirm the price with your dealer and take professional advice
              where you need it.
            </Term>
            <Term label="We do not trade">
              {APP} does not buy, sell, hold or deliver gold or any other asset, and does not
              handle payments.
            </Term>
          </ul>
        </Section>

        <Section icon={Calculator} title="4. Converters and calculators">
          <p>
            The converters and calculators work out results from the figures you enter and
            from standard conversion factors. Traditional units such as tola, masha and ratti
            are not defined the same way everywhere, so a result may not match the
            convention used in your area. Results are estimates. Check them before you rely
            on them to price, buy or sell gold or jewellery.
          </p>
        </Section>

        <Section icon={UserRound} title="5. Your account">
          <ul className={LIST}>
            <Term label="When you need one">
              rates, converters and calculators work without an account. Price alerts, your
              gold portfolio and shop records need you to sign in with an email address and
              password or with Google.
            </Term>
            <Term label="Keep it accurate and secure">
              give accurate details, keep your password to yourself, and tell us at{' '}
              <A href={`mailto:${CONTACT}`}>{CONTACT}</A> if you think someone else has used
              your account. You are responsible for what is done through your account.
            </Term>
            <Term label="Age">
              {APP} is for people aged 13 and over. If you are under the age of majority
              where you live, use the app only with the permission of a parent or guardian.
            </Term>
            <Term label="Deleting your account">
              you can ask us to delete your account and the data stored with it at any time
              by emailing <A href={`mailto:${CONTACT}`}>{CONTACT}</A> with the subject
              &ldquo;Delete my account&rdquo;, as the Privacy Policy explains.
            </Term>
          </ul>
        </Section>

        <Section icon={Store} title="6. Shop records and your content">
          <ul className={LIST}>
            <Term label="Your records are yours">
              the shop details, logo, sales, customers, balances, portfolio entries and other
              information you enter belong to you. We store them on our servers only so the
              app can show them to you and sync them across your devices.
            </Term>
            <Term label="You are responsible for them">
              check that the figures you record are right, and that you have the right to use
              any name or logo you add.
            </Term>
            <Term label="Customer information">
              if you record information about other people, such as a customer&rsquo;s name,
              phone number or balance, you are responsible for having a good reason to keep
              it and for handling it as the law where you work requires.
            </Term>
            <Term label="Keep your own copy">
              we take reasonable care of stored data but cannot promise it will never be lost.
              {' '}{APP} is not an accounting system or a certified tax or invoicing tool, so
              keep your own records of anything that matters to your business.
            </Term>
          </ul>
        </Section>

        <Section icon={BellRing} title="7. Price alerts">
          <p>
            A price alert emails you when a rate crosses the level you set. Our server checks
            alerts regularly against the same rates the app shows, but an alert can arrive
            late, or not at all, because of delays in the price data, our servers or email
            delivery. An alert fires once and is then switched off until you turn it on again.
            Do not rely on alerts alone for time-sensitive decisions.
          </p>
        </Section>

        <Section icon={Megaphone} title="8. Advertising">
          <p>
            {APP} is free because it shows ads, served by <B>Google AdMob</B>: banner and
            native ads within screens, and occasional full-screen ads, for example when you
            open the app or after you save a sale. You can choose to watch a reward video for
            30 minutes without ads. Reward videos depend on Google, your connection and your
            privacy choices, and may not always be available. Ads are not shown while you are
            offline.
          </p>
          <p>
            We do not control the content of those ads and are not responsible for the
            products, services or websites they promote. Anything you do with an advertiser is
            between you and that advertiser. How ads use data, and how to change your choices,
            is explained in the <A href={PRIVACY_URL}>Privacy Policy</A>.
          </p>
        </Section>

        <Section icon={Ban} title="9. Acceptable use">
          <p>You agree not to use the app to:</p>
          <ul className={LIST}>
            <li>
              record false sales, balances or customer details in order to deceive customers,
              suppliers, partners or any authority;
            </li>
            <li>
              present the app&rsquo;s rates as an official or guaranteed price, or as a
              quote from us, to mislead anyone;
            </li>
            <li>
              pretend to be another business or person, or use a name or logo you have no
              right to use;
            </li>
            <li>
              access another person&rsquo;s account, or try to get into our servers or data
              in any way the app does not offer;
            </li>
            <li>
              scrape, copy or resell the app&rsquo;s price data, or put unreasonable load on
              our servers, including by automated requests;
            </li>
            <li>
              copy, resell, rent, sublicense or redistribute the app, or reverse engineer,
              decompile or modify it, except where the law gives you that right regardless of
              these terms;
            </li>
            <li>
              interfere with the advertising in the app, including by using automated means to
              request, view or click ads;
            </li>
            <li>do anything else that breaks the law.</li>
          </ul>
          <p>
            We may suspend or close an account that is used in breach of these terms.
          </p>
        </Section>

        <Section icon={Copyright} title="10. Intellectual property">
          <p>
            The app, including its design, code, icon, articles, guides and text, belongs to
            us or our licensors and is protected by copyright and other laws. Price data
            belongs to its providers. These terms give you no rights in the app beyond the
            licence in section&nbsp;2. Android, Google Play and Google are trademarks of Google
            LLC. Other names and marks belong to their owners.
          </p>
        </Section>

        <Section icon={Wrench} title="11. Updates and availability">
          <p>
            We may update the app to fix problems, add or remove features, or keep it working
            with new versions of Android. We are not obliged to provide any particular update,
            and an update may be needed for the app to keep working on your device. Live
            rates, alerts, accounts and shop records depend on our servers and our data
            providers, and may be unavailable at times. We may change, suspend or stop the
            app or any of its features at any time. If we stop the service, we will try to
            give you reasonable notice so you can copy your records.
          </p>
        </Section>

        <Section icon={TriangleAlert} title="12. No warranty">
          <p>
            {APP} is provided <B>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</B>, free
            of charge. To the fullest extent the law allows, we make no promises that it will
            be error-free or uninterrupted, that its prices, charts or calculations are
            accurate, complete or up to date, that it is fit for a particular purpose, that
            alerts will arrive on time, or that your data will never be lost.
          </p>
        </Section>

        <Section icon={Scale} title="13. Limitation of liability">
          <p>
            To the fullest extent the law allows, we are not liable for any indirect,
            incidental or consequential loss arising from your use of the app, including
            trading or investment losses, a price you paid or charged, lost sales, lost profit,
            lost data, or an alert that arrived late or not at all. Because the app is free,
            our total liability to you for any claim relating to it is limited to the amount
            you paid us for it, if any.
          </p>
          <p>
            <B>Nothing in these terms limits or excludes any right you have under consumer
            protection law that cannot lawfully be limited or excluded</B>, or our liability
            where the law does not allow it to be limited.
          </p>
        </Section>

        <Section icon={Power} title="14. Ending these terms">
          <p>
            You can end this agreement at any time by uninstalling the app and, if you have an
            account, asking us to delete it. Your licence ends automatically if you break these
            terms, in which case you must stop using the app and remove it from your devices.
            Sections&nbsp;3, 4, 6, 10, 12, 13 and 15 continue to apply after the agreement
            ends.
          </p>
        </Section>

        <Section icon={Gavel} title="15. Governing law">
          <p>
            These terms are governed by the laws of {SITE.location.country}. If you are a
            consumer, you also keep the protection of any mandatory laws of the country where
            you live, and you may bring a claim in the courts of that country where the law
            gives you that right.
          </p>
        </Section>

        <Section icon={RefreshCw} title="16. Changes to these terms">
          <p>
            We may revise these terms from time to time. The updated version will be published
            at this URL with a new &ldquo;last updated&rdquo; date. Continued use of the app
            after an update means you accept the revised terms.
          </p>
        </Section>

        <Section icon={Mail} title="17. Contact">
          <p>
            Questions about these terms or about {APP}:{' '}
            <A href={`mailto:${CONTACT}`}>{CONTACT}</A>
          </p>
          <p>
            Developer: {SITE.legalName} · {SITE.location.city}, {SITE.location.region},{' '}
            {SITE.location.country} · <A href={SITE.url}>salmansaleem.dev</A>
          </p>
        </Section>
      </LegalPage>
    </>
  )
}
