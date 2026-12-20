// src/app/terms/calc441/page.tsx
// Terms of Service for the Calc441 Android app (scientific calculator). Linked from
// its privacy policy and from the Google Play Console (App content → Trader status
// and Terms of Service).
//
// Calc441 computes things people rely on, so besides the usual licence and
// liability terms these cover what only the user can check: the accuracy of
// results and numerical methods, whether the app may be used in an exam, and the
// finance, date, health and science tools, which are estimates and not advice.
// Change them together with the privacy policy.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  FileText, Smartphone, Calculator, GraduationCap, Wallet, History, Megaphone, Ban,
  Copyright, Wrench, TriangleAlert, Scale, Power, Gavel, RefreshCw, Mail,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { blue } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = blue

const url = `${SITE.url}/terms/calc441`
const APP = 'Calc441'
const FULL = 'Calc441: Scientific Calculator'
const PACKAGE = 'com.calc441.scientificcalculator'
const CONTACT = 'contact@salmansaleem.dev'
const EFFECTIVE = 'December 20, 2026'

export const metadata: Metadata = {
  title: `${APP} Terms of Service`,
  description: `Terms of Service for ${FULL}, the offline scientific calculator for Android: your licence, the accuracy of results, use in exams, the finance, health and science tools, your data on the device, advertising and rewarded videos, acceptable use, and the limits of our liability.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Terms of Service`,
    description: `The rules for using ${FULL}: a free calculator with 650+ functions that works entirely on your device.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function Calc441TermsPage() {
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
            {APP} is a free scientific calculator that works offline, with no account.
            It is built to be accurate, but every calculator has limits: check results
            that matter before you rely on them, especially in engineering, medicine,
            finance or law. Whether you may use the app in an exam is for your school or
            exam board to decide. The finance, health and other everyday tools give
            estimates, not professional advice. Your history and settings stay on your
            phone, so we cannot restore them. The app is provided as it is, without
            guarantees, and nothing here reduces your legal rights as a consumer.
          </>
        }
        caption={`${FULL} · 650+ functions, fully offline`}
      >
        <Section icon={FileText} title="1. Agreement to these terms">
          <p>
            These Terms of Service are an agreement between you and {SITE.legalName}
            {' '}(&ldquo;we&rdquo;, &ldquo;us&rdquo;), the developer of {APP}. By installing or
            using the app you agree to them. If you use the app for a school, business or
            another organisation, you agree to them on its behalf as well. If you do not
            agree, please do not use the app.
          </p>
          <p>
            Your use of the app is also subject to the{' '}
            <A href="/privacy/calc441">{APP} Privacy Policy</A>, and your download from
            Google Play is subject to Google Play&rsquo;s own terms.
          </p>
        </Section>

        <Section icon={Smartphone} title="2. The app and your licence">
          <p>
            {APP} is a scientific calculator with arithmetic, algebra, calculus,
            statistics, matrices, vectors, complex numbers, equation solving, graphing,
            number bases, unit conversion, physical constants, step-by-step working, a
            home-screen widget, and everyday tools for finance, dates, geometry and
            science. It needs no account and does its calculations on your device. The
            features offered can differ between versions of the app.
          </p>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable licence to
            install and use the app on Android devices you own or control, including for
            study, teaching and work. The app is licensed to you, not sold.
          </p>
        </Section>

        <Section icon={Calculator} title="3. Accuracy of results">
          <ul className={LIST}>
            <Term label="Check what matters">
              we work hard to make results correct, but no calculator is perfect. Before
              you rely on a result for anything important, such as a structural load, a
              drug dose, an electrical rating, a payment or a legal deadline, check it by
              another method or have a qualified person check it.
            </Term>
            <Term label="Limited precision">
              decimal results are rounded to the precision shown in Settings and are
              stored with the limited accuracy of a computer. Very large or very small
              numbers, and long chains of operations, can lose accuracy.
            </Term>
            <Term label="Numerical methods are approximations">
              integrals, derivatives, sums, equation and inequality solving, regression and
              similar features use numerical methods. They can give an approximate answer,
              miss a solution, or fail to find one, especially for functions with jumps,
              very steep parts or many roots.
            </Term>
            <Term label="Exact forms and steps">
              fractions, roots and &pi; forms, and the step-by-step working, are shown
              where the app can work them out. They are a learning aid. They are not
              guaranteed to be the simplest form or the method your teacher expects.
            </Term>
            <Term label="Settings change answers">
              the angle unit (degrees, radians, gradians), number format and the mode you
              are in affect results. Make sure they are set the way you intend.
            </Term>
            <Term label="Units and constants">
              conversion factors and physical constants come from published reference
              values, which are sometimes revised. Check them against the standard your
              work requires.
            </Term>
          </ul>
        </Section>

        <Section icon={GraduationCap} title="4. Exams, tests and coursework">
          <p>
            {APP} runs on a phone, so it is <B>not an approved exam calculator</B>.
            Whether you may use it in an exam, test, quiz or assessment is decided only by
            your school, teacher or exam board. Using it where it is not allowed is your
            responsibility. The step-by-step working is meant to help you learn. Follow
            your school&rsquo;s rules on showing your own work.
          </p>
        </Section>

        <Section icon={Wallet} title="5. Finance, health and everyday tools">
          <ul className={LIST}>
            <Term label="Estimates, not advice">
              the loan, interest, investment, profit, tax and discount tools give estimates
              from the numbers you enter. Real lenders and banks can round, schedule and
              charge differently. They are not financial, tax, investment or legal advice.
            </Term>
            <Term label="Health">
              the BMI tool is a general guide only. It is not medical advice and does not
              replace a doctor or other health professional.
            </Term>
            <Term label="Dates and time">
              date differences, ages and working days follow the calendar rules the app
              uses. Public holidays, time zones and local rules for counting deadlines
              are not taken into account.
            </Term>
            <Term label="Science and engineering">
              the circuit, motion, wave, energy and gas tools use simplified textbook
              formulas. Real equipment and conditions can behave differently.
            </Term>
          </ul>
        </Section>

        <Section icon={History} title="6. Your data on the device">
          <ul className={LIST}>
            <Term label="Your work is yours">
              your calculations, history, variables, saved matrices, custom constants and
              the images you save or share belong to you. We never receive them.
            </Term>
            <Term label="Keep your own copies">
              everything is stored only on your device. It is lost if you uninstall the
              app, clear its data, or lose or reset the device, and older history entries
              are removed when the history limit is reached. We hold no copy and cannot
              restore anything. Write down or share whatever you need to keep.
            </Term>
            <Term label="What you share">
              when you share a result or an image of the working, it goes to the app or
              place you chose, and from then on that recipient&rsquo;s own terms apply.
            </Term>
            <Term label="The widget">
              the home-screen widget shows your last calculation. Anyone who can see your
              home screen can see it, so remove the widget if that matters to you.
            </Term>
          </ul>
        </Section>

        <Section icon={Megaphone} title="7. Advertising and rewarded videos">
          <p>
            {APP} is free because it shows ads, served by <B>Google AdMob</B>: a banner
            above the navigation bar, native ad cards in some lists, an occasional
            full-screen ad at a natural break such as switching modes or returning to the
            app, and optional rewarded videos. Ads are never placed among the calculator
            keys and never interrupt a calculation. The app has no purchases and no
            subscriptions.
          </p>
          <ul className={LIST}>
            <Term label="What a rewarded video gives you">
              you can choose to watch a short video to unlock an extra colour theme, as the
              app describes before you watch. A video is never played unless you start it,
              and it must be watched to the end to count. No calculator function ever
              requires a video.
            </Term>
            <Term label="Rewards have no cash value">
              unlocked themes cannot be exchanged for money or transferred to another
              person or device, and are lost if the app is uninstalled or its data is
              cleared.
            </Term>
            <Term label="Availability">
              rewarded videos depend on Google, your connection and your privacy choices,
              and may not always be available. We may change which themes are offered, and
              how they are unlocked, in an update.
            </Term>
          </ul>
          <p>
            We do not control the content of the ads and are not responsible for the
            products, services or websites they promote. Anything you do with an advertiser
            is between you and that advertiser. How ads use data, and how to change your
            choices, is explained in the <A href="/privacy/calc441">Privacy Policy</A>.
          </p>
        </Section>

        <Section icon={Ban} title="8. Acceptable use">
          <p>You agree not to use the app to:</p>
          <ul className={LIST}>
            <li>cheat in an exam or assessment where calculators like it are not allowed;</li>
            <li>
              present a result from the app as checked or certified when it has not been,
              where someone could be harmed by relying on it;
            </li>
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
            The app, including its design, keypad layout, code, icon and text, belongs to
            us or our licensors and is protected by copyright and other laws. It includes
            open-source software, which remains under its own licences. These terms give
            you no other rights in the app beyond the licence in section&nbsp;2. {APP} is
            an independent app and is not affiliated with any calculator manufacturer.
            Android, Google Play and Google are trademarks of Google LLC. Other names belong
            to their owners.
          </p>
        </Section>

        <Section icon={Wrench} title="10. Updates and availability">
          <p>
            We may update the app to fix problems, add or remove features, or keep it
            working with new versions of Android. We are not obliged to provide any
            particular update, and an update may be needed for the app to keep working on
            your device. We may stop offering or supporting the app at any time. The
            calculator does not depend on any server of ours, so a copy you have installed
            keeps working for as long as your device supports it.
          </p>
        </Section>

        <Section icon={TriangleAlert} title="11. No warranty">
          <p>
            {APP} is provided <B>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</B>, free
            of charge. To the fullest extent the law allows, we make no promises that it
            will be error-free or uninterrupted, that it is fit for a particular purpose,
            that any result, conversion, constant or step-by-step working is complete or
            accurate, that it is allowed in any exam, or that your history and settings
            will never be lost.
          </p>
        </Section>

        <Section icon={Scale} title="12. Limitation of liability">
          <p>
            To the fullest extent the law allows, we are not liable for any indirect,
            incidental or consequential loss arising from your use of the app, including a
            wrong or rounded result, a decision made on the basis of a result or an
            estimate, marks lost in an exam or assignment, lost history or settings, or lost
            profit. Because the app is free, our total liability to you for any claim
            relating to it is limited to the amount you paid us for it, if any.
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
            deletes the history and settings kept in it. Your licence ends automatically if
            you break these terms, in which case you must stop using the app and remove it
            from your devices. Sections&nbsp;3, 5, 6, 9, 11, 12 and 14 continue to apply
            after the agreement ends.
          </p>
        </Section>

        <Section icon={Gavel} title="14. Governing law">
          <p>
            These terms are governed by the laws of {SITE.location.country}. If you are a
            consumer, you also keep the protection of any mandatory laws of the country
            where you live, and you may bring a claim in the courts of that country where
            the law gives you that right.
          </p>
        </Section>

        <Section icon={RefreshCw} title="15. Changes to these terms">
          <p>
            We may revise these terms from time to time. The updated version will be
            published at this URL with a new &ldquo;last updated&rdquo; date. Continued use
            of the app after an update means you accept the revised terms.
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
