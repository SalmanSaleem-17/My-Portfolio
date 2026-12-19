// src/app/terms/scandoc/page.tsx
// Terms of Service for the ScanDoc Android app. Linked from its privacy policy
// and from the Google Play Console (App content → Trader status and Terms of
// Service).
//
// ScanDoc scans, cleans up and reads documents on the device, so besides the
// usual licence and liability terms these cover what only the user can check or
// keep: the accuracy of scans and recognised text, the only copy of a document,
// a PIN or PDF password that cannot be recovered, and what a drawn signature is
// and is not. Change them together with the privacy policy.
//
// Durations of the rewarded-video benefits are left to the app on purpose, so a
// change to them there does not make this page wrong.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  FileText, Smartphone, FolderOpen, ScanText, KeyRound, PenLine, Megaphone, Ban,
  Copyright, Wrench, TriangleAlert, Scale, Power, Gavel, RefreshCw, Mail,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { purple } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = purple

const url = `${SITE.url}/terms/scandoc`
const APP = 'ScanDoc'
const FULL = 'ScanDoc: Scanner, PDF & OCR'
const PACKAGE = 'com.scandoc.scanner'
const CONTACT = 'contact@salmansaleem.dev'
const EFFECTIVE = 'December 20, 2026'

export const metadata: Metadata = {
  title: `${APP} Terms of Service`,
  description: `Terms of Service for ${FULL}, the offline document scanner for Android: your licence, your responsibility for the documents you scan, the accuracy of scans and recognised text, locked folders and PDF passwords, signatures and stamps, advertising and rewarded videos, acceptable use, and the limits of our liability.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Terms of Service`,
    description: `The rules for using ${FULL}: a free app that scans, cleans up, reads and organises documents on your device.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function ScanDocTermsPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${url}/#webpage`,
          url,
          name: `${APP} — Terms of Service`,
          description: `Terms of Service for the ${FULL} Android application.`,
          inLanguage: SITE.language,
          isPartOf: { '@id': `${SITE.url}/#website` },
          datePublished: '2026-12-20',
          dateModified: '2026-12-20',
          publisher: { '@id': `${SITE.url}/#person` },
        }}
      />

      <LegalPage
        app={APP}
        document="Terms of Service"
        effective={EFFECTIVE}
        appliesTo={
          <>
            Applies to {FULL} (<code className="font-mono">{PACKAGE}</code>) on Google Play.
          </>
        }
        summary={
          <>
            {APP} is a free app that scans paper with your camera, cleans up the pages,
            reads their text and turns them into PDFs, all on your device and without an
            account. Your documents are yours, and so is the responsibility for them:
            scan only what you have the right to copy, check a scan and any recognised
            text before you rely on it, and keep your own copies, because the only copy
            is on your phone. A forgotten folder PIN or PDF password cannot be recovered.
            A signature added in the app is a picture, not a certified digital signature.
            The app is provided as it is, without guarantees. Your legal rights as a
            consumer are not reduced by anything here.
          </>
        }
        caption={`${FULL} · Private by design`}
      >
        <Section icon={FileText} title="1. Agreement to these terms">
          <p>
            These Terms of Service are an agreement between you and {SITE.legalName}
            {' '}(&ldquo;we&rdquo;, &ldquo;us&rdquo;), the developer of {APP}. By installing or
            using the app you agree to them. If you use the app for a business or another
            organisation, you agree to them on its behalf as well. If you do not agree,
            please do not use the app.
          </p>
          <p>
            Your use of the app is also subject to the{' '}
            <A href="/privacy/scandoc">{APP} Privacy Policy</A>, and your download from
            Google Play is subject to Google Play&rsquo;s own terms.
          </p>
        </Section>

        <Section icon={Smartphone} title="2. The app and your licence">
          <p>
            {APP} lets you scan documents with your camera or import photos and PDFs;
            straighten, crop and clean up pages; recognise the text on them; create,
            merge, split, resize and otherwise work with PDFs; and keep your documents in
            folders. It needs no account, and your documents are processed and stored on
            your device. The features offered can differ between versions of the app.
          </p>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable licence to
            install and use the app on Android devices you own or control, including for
            your work or business. The app is licensed to you, not sold.
          </p>
        </Section>

        <Section icon={FolderOpen} title="3. Your documents and your responsibility">
          <ul className={LIST}>
            <Term label="Your documents are yours">
              the pages you scan, the files you import and everything you make from them
              belong to you or to whoever gave you the right to use them. We claim no
              rights in them and never receive them.
            </Term>
            <Term label="You are responsible for them">
              you are responsible for what you scan, keep and share, including that you
              have the right to copy it. Books, sheet music, other people&rsquo;s papers
              and confidential documents may be protected by copyright, by a duty of
              confidence or by other rules.
            </Term>
            <Term label="Other people&rsquo;s information">
              documents often contain personal information about other people. If you scan
              or share them, you are responsible for handling that information as the law
              where you live or work requires.
            </Term>
            <Term label="Keep your own copies">
              your library is stored only on your device and is not included in
              Android&rsquo;s backup. It is lost if you uninstall the app, clear its data,
              or lose or reset the device, and items left in the Trash are removed
              automatically after 30 days. We hold no copy and cannot restore anything.
              Share or save to your device&rsquo;s storage whatever you need to keep, and
              do not rely on the app as the only place an important document exists.
            </Term>
            <Term label="What you share">
              when you share or export a file, it goes to the app or place you chose, and
              from then on that recipient&rsquo;s own terms apply to it.
            </Term>
          </ul>
        </Section>

        <Section icon={ScanText} title="4. Scans, recognised text and results">
          <ul className={LIST}>
            <Term label="Check the scan">
              the app finds the edges of a page, straightens it and adjusts contrast and
              colour automatically. These steps can crop too much, miss a corner, or fade
              faint writing, stamps or pencil. Look at every page before you send it or
              throw away the original paper.
            </Term>
            <Term label="Recognised text can be wrong">
              text recognition (OCR) reads what it can and makes mistakes, especially with
              handwriting, small print, poor light, and numbers. Compare recognised text
              with the page before you rely on it, above all for names, dates, amounts and
              account or identity numbers.
            </Term>
            <Term label="Receipts and reports">
              amounts, dates and merchants read from receipts are suggestions for you to
              confirm. The totals, reports and CSV files the app builds are only as right
              as the entries you confirmed, and are not accounting, tax or financial
              advice.
            </Term>
            <Term label="Comparing, compressing and hiding">
              the Compare tool can miss a difference or flag one that is not there.
              Reducing a file&rsquo;s size lowers its picture quality. If you cover part
              of a page before sharing it, open the result and make sure it hides what you
              meant to hide.
            </Term>
            <Term label="Not a certified copy">
              a scan made with the app is an ordinary copy. Whether a bank, court, school,
              employer or government office accepts it instead of the original, or
              requires a certified copy, is for them to decide.
            </Term>
          </ul>
        </Section>

        <Section icon={KeyRound} title="5. Locked folders and PDF passwords">
          <ul className={LIST}>
            <Term label="The folder PIN cannot be recovered">
              if you lock a folder, the PIN you choose is kept only on your phone. We do
              not have it and cannot reset or send it. If you forget it, the only way to
              remove the lock is a reset that <B>erases every document inside your locked
              folders</B>.
            </Term>
            <Term label="What the lock does">
              a locked folder hides its documents inside {APP} until the PIN is entered.
              It is not a substitute for your device&rsquo;s own screen lock, and it does
              not protect a copy you have already shared or saved elsewhere.
            </Term>
            <Term label="PDF passwords cannot be recovered">
              where the app lets you make a password-protected copy of a PDF, the password
              is not stored anywhere. If it is forgotten, that copy cannot be opened, by
              you or by us. Keep the original, and give the password to the people who
              need it separately from the file.
            </Term>
            <Term label="A password is only as strong as you make it">
              a short or guessable password can be found by trying possibilities. Choose a
              long one for anything sensitive, and remember that no protection is
              unbreakable.
            </Term>
          </ul>
        </Section>

        <Section icon={PenLine} title="6. Signatures, stamps and identity documents">
          <ul className={LIST}>
            <Term label="A signature is a picture">
              where the app lets you draw a signature and place it on a page, it adds a
              picture of that signature to the document. It is <B>not a certified digital
              signature</B> or a qualified electronic signature: it does not prove who
              signed, when, or that the document was not changed afterwards. Whether a
              document signed this way is valid or accepted depends on the law that
              applies and on whoever receives it.
            </Term>
            <Term label="Sign only for yourself">
              place only your own signature, or one you have been clearly authorised to
              place. A stamp such as APPROVED, PAID or RECEIVED is likewise a picture that
              you add, and you are responsible for it being true.
            </Term>
            <Term label="Identity documents">
              copy an identity card, passport, licence or similar document only if it is
              your own or you are entitled to copy it, and only for a lawful purpose. Some
              countries restrict copying certain documents. The app does not check whether
              a document is genuine.
            </Term>
            <Term label="Your saved signature">
              a signature you save for reuse is stored on your device like the rest of
              your data. Anyone who can open the app on your unlocked phone can use it, so
              remove it in the app if you share the device.
            </Term>
          </ul>
        </Section>

        <Section icon={Megaphone} title="7. Advertising and rewarded videos">
          <p>
            {APP} is free because it shows ads, served by <B>Google AdMob</B>: banners on the
            main screens, an occasional full-screen ad at a natural break such as after a
            task has finished or when you return to the app, and optional rewarded videos.
            Ads are not shown over the camera or the page editor. The app has no purchases
            and no subscriptions.
          </p>
          <ul className={LIST}>
            <Term label="What a rewarded video gives you">
              you can choose to watch a short video to hide ads for a while, to open one of
              the tools that asks for a video, or to leave out the small
              &ldquo;Scanned with {APP}&rdquo; line the app otherwise adds to PDFs it
              creates. Each benefit lasts for a limited time, which the app shows before
              you watch. A video is never played unless you start it, and it must be
              watched to the end to count.
            </Term>
            <Term label="Rewards have no cash value">
              these benefits cannot be exchanged for money, transferred to another person
              or device, or restored after the app is uninstalled or its data is cleared.
            </Term>
            <Term label="Availability">
              rewarded videos depend on Google, your connection and your privacy choices,
              and may not always be available. We may change which tools ask for a video,
              and how long a benefit lasts, in an update.
            </Term>
          </ul>
          <p>
            We do not control the content of the ads and are not responsible for the
            products, services or websites they promote. Anything you do with an advertiser
            is between you and that advertiser. How ads use data, and how to change your
            choices, is explained in the <A href="/privacy/scandoc">Privacy Policy</A>.
          </p>
        </Section>

        <Section icon={Ban} title="8. Acceptable use">
          <p>You agree not to use the app to:</p>
          <ul className={LIST}>
            <li>
              forge or alter a document in order to deceive, such as an identity document,
              certificate, contract, receipt, invoice, bank statement, prescription or
              ticket;
            </li>
            <li>
              place another person&rsquo;s signature, or a stamp or mark of an
              organisation, on a document without their authority;
            </li>
            <li>
              copy, keep or share documents you have no right to, including copyrighted
              works beyond what the law allows and other people&rsquo;s private or
              confidential papers;
            </li>
            <li>commit fraud, identity theft, or any other unlawful act;</li>
            <li>
              copy, resell, rent, sublicense or redistribute the app, or reverse engineer,
              decompile or modify it, except where the law gives you that right regardless
              of these terms;
            </li>
            <li>
              interfere with the advertising in the app, including by using automated means
              to request, view or click ads or to obtain rewards;
            </li>
            <li>do anything else that breaks the law.</li>
          </ul>
        </Section>

        <Section icon={Copyright} title="9. Intellectual property">
          <p>
            The app, including its design, code, icon and text, belongs to us or our
            licensors and is protected by copyright and other laws. It includes open-source
            software, which remains under its own licences. These terms give you no other
            rights in the app beyond the licence in section&nbsp;2. Android, Google Play and
            Google are trademarks of Google LLC. Other names belong to their owners.
          </p>
        </Section>

        <Section icon={Wrench} title="10. Updates and availability">
          <p>
            We may update the app to fix problems, add or remove features, or keep it working
            with new versions of Android. We are not obliged to provide any particular
            update, and an update may be needed for the app to keep working on your device.
            We may stop offering or supporting the app at any time. Scanning, text
            recognition and the PDF tools do not depend on any server of ours, so a copy you
            have installed keeps working for as long as your device supports it.
          </p>
        </Section>

        <Section icon={TriangleAlert} title="11. No warranty">
          <p>
            {APP} is provided <B>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</B>, free
            of charge. To the fullest extent the law allows, we make no promises that it will
            be error-free or uninterrupted, that it is fit for a particular purpose, that a
            scan or recognised text is complete or accurate, that a document made with it
            will be accepted by anyone, that a lock or password cannot be broken, or that
            your documents will never be lost.
          </p>
        </Section>

        <Section icon={Scale} title="12. Limitation of liability">
          <p>
            To the fullest extent the law allows, we are not liable for any indirect,
            incidental or consequential loss arising from your use of the app, including lost
            or deleted documents, a document that cannot be opened because a PIN or password
            was forgotten, mistakes in a scan or in recognised text, a document that was
            rejected, missed deadlines, or lost profit. Because the app is free, our total
            liability to you for any claim relating to it is limited to the amount you paid
            us for it, if any.
          </p>
          <p>
            <B>Nothing in these terms limits or excludes any right you have under consumer
            protection law that cannot lawfully be limited or excluded</B>, or our liability
            where the law does not allow it to be limited.
          </p>
        </Section>

        <Section icon={Power} title="13. Ending these terms">
          <p>
            You can end this agreement at any time by uninstalling the app, which also
            deletes the documents kept in it. Your licence ends automatically if you break
            these terms, in which case you must stop using the app and remove it from your
            devices. Sections&nbsp;3, 4, 5, 6, 9, 11, 12 and 14 continue to apply after the
            agreement ends.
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
