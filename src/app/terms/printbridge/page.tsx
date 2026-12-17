// src/app/terms/printbridge/page.tsx
// Terms of Service for the PrintBridge Android app. Linked from its privacy
// policy and from the Google Play Console (App content → Trader status and Terms
// of Service).
//
// PrintBridge prints receipts, bills and cards that the user designs, so besides
// the usual licence and liability terms these cover what the app is not (a
// certified fiscal or tax device), who is responsible for the printed figures,
// and printer compatibility. Change them together with the privacy policy.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  FileText, Smartphone, Receipt, Calculator, Printer, QrCode, Megaphone, Ban,
  Copyright, Wrench, TriangleAlert, Scale, Power, Gavel, RefreshCw, Mail,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { purple } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = purple

const url = `${SITE.url}/terms/printbridge`
const APP = 'PrintBridge'
const PACKAGE = 'com.ecs.printbridge'
const CONTACT = 'contact@salmansaleem.dev'
const EFFECTIVE = 'December 17, 2026'

export const metadata: Metadata = {
  title: `${APP} Terms of Service`,
  description: `Terms of Service for ${APP}, the ESC/POS Bluetooth and Wi-Fi thermal receipt printing app for Android: your licence, your responsibility for the receipts and bills you print, printer compatibility, QR codes and barcodes, advertising, acceptable use, and the limits of our liability.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Terms of Service`,
    description: `The rules for using ${APP}: a free app for designing and printing receipts, bills, cards and labels on thermal printers.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function PrintBridgeTermsPage() {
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
            Applies to {APP} (<code className="font-mono">{PACKAGE}</code>) on Google Play.
          </>
        }
        summary={
          <>
            {APP} is a free app for designing and printing receipts, bills, order slips,
            cards and labels on ESC/POS thermal printers. You may use it for yourself or
            for your business. What you print is yours, and so is the responsibility for
            it: check prices, totals and taxes, and use the app honestly. It is not a
            certified tax or fiscal device. It works with most ESC/POS printers but cannot
            promise to work with every one. The app is provided as it is, without
            guarantees. Your legal rights as a consumer are not reduced by anything here.
          </>
        }
        caption={`${APP} · Universal ESC/POS Print Service`}
      >
        <Section icon={FileText} title="1. Agreement to these terms">
          <p>
            These Terms of Service are an agreement between you and {SITE.legalName}
            {' '}(&ldquo;we&rdquo;, &ldquo;us&rdquo;), the developer of {APP}. By installing or
            using the app you agree to them. If you use the app for a business, you agree to
            them on behalf of that business as well. If you do not agree, please do not use
            the app.
          </p>
          <p>
            Your use of the app is also subject to the{' '}
            <A href="/privacy/printbridge">{APP} Privacy Policy</A>, and your download from
            Google Play is subject to Google Play&rsquo;s own terms.
          </p>
        </Section>

        <Section icon={Smartphone} title="2. The app and your licence">
          <p>
            {APP} lets you design receipts, bills, order slips, price tags, cards and labels;
            save them as templates with your items and prices; put a bill together and
            print it; print photos, QR codes and barcodes; and keep a history of what you
            printed. It prints over Bluetooth or over your local network, and works without
            an account. Everything you create is kept on your device.
          </p>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable licence to
            install and use the app on Android devices you own or control, including for
            your own business. The app is licensed to you, not sold.
          </p>
        </Section>

        <Section icon={Receipt} title="3. Your content and your responsibility">
          <ul className={LIST}>
            <Term label="What you print is yours">
              the business details, logo, items, prices, text, pictures and codes you put
              into the app belong to you or to whoever gave you the right to use them. We
              claim no rights in them and never receive them.
            </Term>
            <Term label="You are responsible for it">
              you are responsible for what you print and for how you use it, including that
              you have the right to use any name, logo, picture or trademark you add.
            </Term>
            <Term label="Customer information">
              if you type information about other people into a receipt or bill, such as a
              customer&rsquo;s name or phone number, you are responsible for handling it as
              the law where you work requires.
            </Term>
            <Term label="Keep your own records">
              templates, bills and print history are stored only on your device and are lost
              if you uninstall the app or clear its data. We cannot restore them. Do not rely
              on the app as your only record of sales.
            </Term>
          </ul>
        </Section>

        <Section icon={Calculator} title="4. Prices, totals, taxes and receipts">
          <ul className={LIST}>
            <Term label="Check the figures">
              the app adds up the items, quantities, discounts and taxes you enter, and
              rounds them to the currency you choose. Before you hand a bill to a customer,
              check that the prices, tax rates and totals are right. You are responsible for
              the amounts you charge.
            </Term>
            <Term label="Not a fiscal or tax device">
              {APP} is not a certified cash register, fiscal printer, electronic invoicing
              system or tax-reporting tool, and does not send anything to any tax authority.
              Some countries have rules about what a receipt or invoice must show, or require
              approved equipment for it. It is up to you to find out and follow the rules that
              apply to your business.
            </Term>
            <Term label="Currency">
              the currency symbol and rounding are for printing only. The app does not convert
              between currencies or handle payments.
            </Term>
          </ul>
        </Section>

        <Section icon={Printer} title="5. Printers and printing">
          <ul className={LIST}>
            <Term label="Compatibility">
              the app speaks the ESC/POS command language used by most thermal receipt
              printers, on 58&nbsp;mm and 80&nbsp;mm paper. Printers differ, and we cannot
              promise that every feature, such as paper cutting, logos, pictures, QR codes or
              particular characters, works on every model.
            </Term>
            <Term label="Connections">
              a Bluetooth printer usually serves one phone at a time, and Bluetooth and Wi-Fi
              connections can drop. Check that a job has printed before relying on it.
            </Term>
            <Term label="Your equipment">
              you are responsible for your printer, its paper and its settings. We are not
              responsible for the printer itself, for paper used, or for a printer that is
              damaged or set up wrongly.
            </Term>
          </ul>
        </Section>

        <Section icon={QrCode} title="6. QR codes, barcodes and Wi-Fi cards">
          <ul className={LIST}>
            <Term label="Test before you rely on them">
              the app draws QR codes and barcodes from what you type. Whether a printed code
              scans depends on the printer, the paper and the scanner. Use{' '}
              <B>Settings → Test QR &amp; Barcode</B> and scan a code yourself before you put
              it on products or signs.
            </Term>
            <Term label="Product barcodes">
              a barcode number used for retail products must be one you are entitled to use,
              for example one issued to your business by GS1. The app does not issue or check
              barcode numbers.
            </Term>
            <Term label="Wi-Fi cards">
              a Wi-Fi card prints your network&rsquo;s name and password and a QR code that
              joins the network. Anyone who holds or photographs the card can join. Print one
              only for a network you manage, and give it only to people you want on it.
            </Term>
          </ul>
        </Section>

        <Section icon={Megaphone} title="7. Advertising">
          <p>
            {APP} is free because it shows ads, served by <B>Google AdMob</B>: a banner on the
            Home and Designer screens, an occasional full-screen ad after a successful print,
            and an optional reward video you can watch for a 15-minute break from ads. Ads
            never interrupt a job while it is printing. Reward videos depend on Google, your
            connection and your privacy choices, and may not always be available.
          </p>
          <p>
            We do not control the content of those ads and are not responsible for the
            products, services or websites they promote. Anything you do with an advertiser is
            between you and that advertiser. How ads use data, and how to change your choices,
            is explained in the <A href="/privacy/printbridge">Privacy Policy</A>.
          </p>
        </Section>

        <Section icon={Ban} title="8. Acceptable use">
          <p>You agree not to use the app to:</p>
          <ul className={LIST}>
            <li>
              make false or misleading receipts, bills, invoices, tickets, vouchers or labels,
              such as a receipt for a sale that did not happen or a price tag that misstates a
              price;
            </li>
            <li>
              pretend to be another business or person, or use a name, logo or trademark you
              have no right to use;
            </li>
            <li>avoid taxes, deceive customers, or commit any other fraud;</li>
            <li>
              print QR codes or barcodes that lead people to harmful, deceptive or illegal
              content;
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
        </Section>

        <Section icon={Copyright} title="9. Intellectual property">
          <p>
            The app, including its design, code, starter templates, icon and text, belongs to
            us or our licensors and is protected by copyright and other laws. You may use the
            starter templates, and anything you make from them, for your own receipts and
            business. These terms give you no other rights in the app beyond the licence in
            section&nbsp;2. Android, Google Play and Google are trademarks of Google LLC. Other
            names, such as printer brands, belong to their owners.
          </p>
        </Section>

        <Section icon={Wrench} title="10. Updates and availability">
          <p>
            We may update the app to fix problems, add or remove features, or keep it working
            with new versions of Android and new printers. We are not obliged to provide any
            particular update, and an update may be needed for the app to keep working on your
            device. We may stop offering or supporting the app at any time. Printing does not
            depend on any server of ours, so a copy you have installed keeps printing for as
            long as your device and printer support it.
          </p>
        </Section>

        <Section icon={TriangleAlert} title="11. No warranty">
          <p>
            {APP} is provided <B>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</B>, free
            of charge. To the fullest extent the law allows, we make no promises that it will
            be error-free or uninterrupted, that it is fit for a particular purpose, that it
            works with a particular printer, that its calculations meet the rules of your
            country, or that your templates, bills or history will never be lost.
          </p>
        </Section>

        <Section icon={Scale} title="12. Limitation of liability">
          <p>
            To the fullest extent the law allows, we are not liable for any indirect,
            incidental or consequential loss arising from your use of the app, including lost
            sales, lost profit, wrong charges, fines, lost data, wasted paper, or a printer
            that fails or is damaged. Because the app is free, our total liability to you for
            any claim relating to it is limited to the amount you paid us for it, if any.
          </p>
          <p>
            <B>Nothing in these terms limits or excludes any right you have under consumer
            protection law that cannot lawfully be limited or excluded</B>, or our liability
            where the law does not allow it to be limited.
          </p>
        </Section>

        <Section icon={Power} title="13. Ending these terms">
          <p>
            You can end this agreement at any time by uninstalling the app. Your licence ends
            automatically if you break these terms, in which case you must stop using the app
            and remove it from your devices. Sections&nbsp;3, 4, 9, 11, 12 and 14 continue to
            apply after the agreement ends.
          </p>
        </Section>

        <Section icon={Gavel} title="14. Governing law">
          <p>
            These terms are governed by the laws of {SITE.location.country}. If you are a
            consumer, you also keep the protection of any mandatory laws of the country where
            you live, and you may bring a claim in the courts of that country where the law
            gives you that right.
          </p>
        </Section>

        <Section icon={RefreshCw} title="15. Changes to these terms">
          <p>
            We may revise these terms from time to time. The updated version will be published
            at this URL with a new &ldquo;last updated&rdquo; date. Continued use of the app
            after an update means you accept the revised terms.
          </p>
        </Section>

        <Section icon={Mail} title="16. Contact">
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
