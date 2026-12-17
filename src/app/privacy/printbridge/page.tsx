// src/app/privacy/printbridge/page.tsx
// Privacy policy for the PrintBridge Android app. Required by Google Play
// (Data safety + App content) and by AdMob, and linked from the app's
// Settings → Privacy policy row and from the UMP consent form.
//
// Uses the shared legal building blocks in purple, like its terms of service
// (/terms/printbridge). Change the two together.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  Smartphone, Image as ImageIcon, KeyRound, Megaphone, ShieldCheck,
  Share2, Trash2, Lock, Baby, Scale, RefreshCw, Mail,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { purple } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = purple

const url = `${SITE.url}/privacy/printbridge`
const APP = 'PrintBridge'
const PACKAGE = 'com.ecs.printbridge'
const CONTACT = 'contact@salmansaleem.dev'
const EFFECTIVE = 'August 28, 2026'
const UPDATED = 'December 17, 2026'

export const metadata: Metadata = {
  title: `${APP} Privacy Policy`,
  description: `Privacy policy for ${APP}, the ESC/POS Bluetooth and Wi-Fi thermal receipt printing app. What the app keeps on your device (business details, templates, items and prices, print history), the photos and permissions it uses, how Google AdMob advertising works, and how to change your ad choices.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Privacy Policy`,
    description: `How ${APP} handles your data: everything stays on your device, and ads are served by Google AdMob under your consent.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function PrintBridgePrivacyPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${url}/#webpage`,
              url,
              name: `${APP} — Privacy Policy`,
              description: `Privacy policy for the ${APP} Android application.`,
              inLanguage: SITE.language,
              isPartOf: { '@id': `${SITE.url}/#website` },
              about: { '@id': `${url}/#app` },
              datePublished: '2026-08-28',
              dateModified: '2026-12-17',
              publisher: { '@id': `${SITE.url}/#person` },
            },
            {
              '@type': 'SoftwareApplication',
              '@id': `${url}/#app`,
              name: APP,
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Android',
              author: { '@id': `${SITE.url}/#person` },
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
          ],
        }}
      />

      <LegalPage
        app={APP}
        document="Privacy Policy"
        effective={EFFECTIVE}
        updated={UPDATED}
        appliesTo={
          <>
            Applies to {APP} (<code className="font-mono">{PACKAGE}</code>) on Google Play.
          </>
        }
        summary={
          <>
            {APP} has no accounts, no analytics and no servers. Your business details,
            logo, templates, items and prices, bills, Wi-Fi cards, print history and
            printer settings never leave your device, except as print jobs sent straight
            to your own printer. The app is free and shows ads through Google AdMob. That
            is the only third party involved, and you control whether those ads are
            personalised.
          </>
        }
        caption={`${APP} · Universal ESC/POS Print Service`}
      >
        <Section icon={Smartphone} title="1. Information stored on your device">
          <p>
            Everything you create in {APP} is written to the app&rsquo;s private storage on
            your phone or tablet and stays there. Specifically:
          </p>
          <ul className={LIST}>
            <Term label="Business details">
              the business name, address, phone number and footer note you enter, and the
              logo picture you choose, which are printed on your receipts.
            </Term>
            <Term label="Designs and saved templates">
              the layout of each receipt, bill, order slip, card or label you design, and
              the template you save it as.
            </Term>
            <Term label="Items, prices and bills">
              the items and prices you save with a bill template, the bill you are putting
              together, its discount and tax settings, the next bill number, and the
              currency you choose.
            </Term>
            <Term label="Wi-Fi cards">
              if you make a Wi-Fi card, the network name and password you type, so the card
              can print them and the QR code that joins the network.
            </Term>
            <Term label="Print history">
              for each job: its title, the time, the name of the printer and the content
              printed, kept in a local database so you can view or reprint it.
            </Term>
            <Term label="Printers">
              the name and Bluetooth address of the printers you connect, or the network
              address and port of a Wi-Fi or Ethernet printer, so the app can reconnect.
            </Term>
            <Term label="App settings">
              theme, paper width (58&nbsp;mm / 80&nbsp;mm), auto-cut, currency, your
              advertising consent status, and the time an ad-free break you earned ends.
            </Term>
          </ul>
          <p>
            Receipts and bills may hold information about your customers or your sales,
            if you type it in. That information is yours. It stays on your device and is
            sent only to the printer you choose. We operate no backend and hold no copy of
            any of it, which also means we cannot retrieve or restore it for you.
          </p>
        </Section>

        <Section icon={ImageIcon} title="2. Photos and shared content">
          <ul className={LIST}>
            <Term label="Pictures you choose">
              <B>Print Photo</B> and the business logo open Android&rsquo;s photo picker.
              The app receives only the picture you select, converts it to black and white
              for the printer on your device, and keeps a copy only when you set it as your
              logo. It cannot see your other photos.
            </Term>
            <Term label="Sharing to PrintBridge">
              when you share text or pictures to {APP} from another app, the app receives
              what you shared so you can print it. It receives nothing from other apps
              unless you share it.
            </Term>
          </ul>
          <p>Pictures and shared content are never uploaded anywhere.</p>
        </Section>

        <Section icon={KeyRound} title="3. Permissions the app requests">
          <ul className={LIST}>
            <Term label="Nearby devices (Bluetooth scan and connect)">
              on Android 12 and newer, to find nearby thermal printers and send print jobs
              to the one you select.
            </Term>
            <Term label="Location (Android 11 and older only)">
              older versions of Android require Location permission for <em>any</em>{' '}
              Bluetooth device search, as a rule of the system. {APP} does not read, store
              or transmit your location, and does not ask for this permission on Android 12
              and newer.
            </Term>
            <Term label="Photos and storage (Android 12 and older only)">
              on older versions of Android, showing the photo picker may need storage
              access. It is used only to open the picture you choose.
            </Term>
            <Term label="Internet and network access">
              to print to Wi-Fi or Ethernet printers on your local network (TCP port 9100)
              and to load ads.
            </Term>
          </ul>
          <p>
            The app does not use your camera or microphone, and does not access your
            contacts, calendar, call logs, SMS or files.
          </p>
        </Section>

        <Section icon={Megaphone} title="4. Advertising (Google AdMob)">
          <p>
            {APP} is free and supported by advertising served through <B>Google AdMob</B>.
            Ads appear as a banner on the Home and Designer screens; as an occasional
            full-screen ad after a successful print, at most once every three prints and
            never twice within 90 seconds; and as an optional reward video you can choose
            to watch for a 15-minute break from ads. No ad appears while a job is printing.
          </p>
          <p>
            To serve and measure those ads, Google and its advertising partners may collect
            and process:
          </p>
          <ul className={LIST}>
            <Term label="Advertising identifier">
              the resettable Android Advertising ID (AAID), used to limit repeated ads and
              measure performance.
            </Term>
            <Term label="Device and technical data">
              device model, operating system version, language, approximate region derived
              from IP address, and network type.
            </Term>
            <Term label="Ad interaction data">
              which ads were shown, viewed or clicked in the app.
            </Term>
          </ul>
          <p>
            This processing is carried out by Google as an independent controller under its
            own terms. See{' '}
            <A href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites or apps that use our services
            </A>
            , the <A href="https://policies.google.com/privacy">Google Privacy Policy</A>,
            and{' '}
            <A href="https://support.google.com/admob/answer/6128543">
              AdMob&rsquo;s data disclosure
            </A>
            . Where personalised advertising is enabled, Google may use{' '}
            <A href="https://support.google.com/admob/answer/9012903">
              additional ad technology providers
            </A>
            .
          </p>
          <p>
            Advertising is the <em>only</em> reason {APP} contacts a third party. Nothing
            you create in the app, such as your business details, items, prices, receipts or
            Wi-Fi passwords, is given to the ad service. The app contains no analytics SDK,
            no crash reporting, no attribution or tracking SDK, and no social login.
          </p>
        </Section>

        <Section icon={ShieldCheck} title="5. Your consent and your choices">
          <p>
            If you are in the European Economic Area, the United Kingdom, Switzerland, or a
            US state with an applicable privacy law, {APP} shows a consent form, provided by
            Google&rsquo;s User Messaging Platform (UMP), a certified consent management
            platform, the first time you open the app and before any ad is requested. Your
            answer determines whether ads are personalised.
          </p>
          <ul className={LIST}>
            <Term label="Change your choice at any time">
              open <B>Settings → Ad privacy settings</B> in the app to reopen the consent
              form. The row appears wherever the law requires that choice.
            </Term>
            <Term label="Reset or delete your advertising ID">
              in Android, <em>Settings → Privacy → Ads → Delete advertising ID</em>.
            </Term>
            <Term label="Take a break from ads">
              in <B>Settings → Remove ads for 15 minutes</B>, watch a short video to hide all
              ads for 15 minutes. Reward videos never play unless you start them.
            </Term>
            <Term label="Decline">
              if you do not agree to personalised ads, the app asks Google for
              non-personalised ads only. If your choice means no ads may be requested at
              all, the advertising SDK is not started and no ads are shown. Every printing
              feature keeps working either way.
            </Term>
          </ul>
          <p>
            If you decline, {APP} does not lock features behind a paywall, reduce what the
            app can do, or ask again on every launch.
          </p>
        </Section>

        <Section icon={Share2} title="6. Data sharing">
          <p>
            We do not sell, rent or trade personal information. We do not share your data
            with anyone for our own purposes, because we never receive it.
          </p>
          <p>
            The only data leaving the app, apart from print jobs sent directly to your own
            printer, is the advertising data described in section&nbsp;4, sent directly
            from the Google Mobile Ads SDK to Google. Under the CCPA/CPRA, personalised
            advertising may be considered a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of
            personal information; you can opt out through the in-app privacy controls
            above or by deleting your advertising ID on your device.
          </p>
          <p>
            We may disclose information if the law compels us to, though in practice we
            hold no user data that could be disclosed.
          </p>
        </Section>

        <Section icon={Trash2} title="7. Retention and deletion">
          <p>
            App data stays on your device for as long as the app is installed.{' '}
            <B>Uninstalling {APP}, or clearing its storage in Android settings, permanently
            deletes all of it</B>: business details and logo, templates, items and prices,
            bills, Wi-Fi cards, print history, settings and saved printers. You can also
            delete templates, saved printers and print history inside the app.
          </p>
          <p>
            Because we hold no copy, there is nothing for us to delete on your behalf and no
            account to close. To have advertising data deleted, use Google&rsquo;s controls
            at{' '}
            <A href="https://myaccount.google.com/data-and-privacy">
              myaccount.google.com/data-and-privacy
            </A>
            .
          </p>
        </Section>

        <Section icon={Lock} title="8. Security">
          <p>
            Local data is stored in the app&rsquo;s private storage, which Android keeps
            separate from other apps. Print jobs travel over a direct Bluetooth connection,
            or over your own local network, to the printer you select, never through a
            service of ours.
          </p>
          <p>
            Traffic to Google&rsquo;s ad servers is encrypted in transit (HTTPS). ESC/POS
            thermal printers use unencrypted local connections by design; this is a property
            of the printer hardware, not of the app. Anything you print, including a Wi-Fi
            password and the QR code that contains it, can be read by anyone who holds the
            paper.
          </p>
        </Section>

        <Section icon={Baby} title="9. Children">
          <p>
            {APP} is a business tool for shops and point-of-sale use, intended for adults,
            and is not directed at children under 13. We do not knowingly collect personal
            information from children. Ads requested by the app are limited to
            Google&rsquo;s <B>&ldquo;General audiences&rdquo; (G)</B> rating. If you believe a
            child has provided personal information, contact us and we will act on it.
          </p>
        </Section>

        <Section icon={Scale} title="10. Your rights">
          <p>
            Depending on where you live, you may have the right to access, correct, delete
            or port your personal data, to object to or restrict processing, to withdraw
            consent, and to complain to a data protection authority.
          </p>
          <p>
            For data held on your device, you can exercise all of these directly: everything
            is visible and editable in the app, and removed by uninstalling it. For
            advertising data, the controller is Google; use the consent controls in
            section&nbsp;5 or Google&rsquo;s own privacy tools. Where consent is the legal
            basis (GDPR Art.&nbsp;6(1)(a)), withdrawing it is as simple as reopening the form
            in <B>Settings → Ad privacy settings</B>. You may also write to us at the address
            below.
          </p>
        </Section>

        <Section icon={RefreshCw} title="11. Changes to this policy">
          <p>
            If this policy changes materially, the updated version will be published at this
            URL with a new &ldquo;last updated&rdquo; date and, where the change affects how
            ads are served, the in-app consent form will be shown again. Continued use of the
            app after an update means you accept the revised policy. Your use of the app is
            also governed by the <A href="/terms/printbridge">{APP} Terms of Service</A>.
          </p>
        </Section>

        <Section icon={Mail} title="12. Contact">
          <p>
            Questions, requests or privacy concerns about {APP}:{' '}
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
