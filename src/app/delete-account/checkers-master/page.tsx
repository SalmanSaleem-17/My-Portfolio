// src/app/delete-account/checkers-master/page.tsx
// Account and data deletion for the Checkers Master: Draughts Android app.
//
// Google Play asks every app that lets people create an account for a web
// address where they can request its deletion without opening the app (Play
// Console → App content → Data safety → "Delete account URL"). This is that
// address. The page has to name the app and developer as on the store listing,
// show the steps plainly, and say what is deleted, what is kept and for how long.
//
// What it promises is done by hand in the game's backend; keep it in step with
// the privacy policy (section 11) and with what a deleted account really removes.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import { ListChecks, Trash2, Clock, Smartphone, Eraser, Megaphone, Mail } from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { amber } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = amber

const url = `${SITE.url}/delete-account/checkers-master`
const APP = 'Checkers Master'
const FULL = 'Checkers Master: Draughts'
const PACKAGE = 'com.checkersmaster.draughts'
const CONTACT = 'contact@salmansaleem.dev'
const SUBJECT = 'Delete my Checkers Master account'
const MAILTO = `mailto:${CONTACT}?subject=${encodeURIComponent(SUBJECT)}`
const EFFECTIVE = 'December 11, 2026'

export const metadata: Metadata = {
  title: `Delete your ${APP} account`,
  description: `How to delete your ${FULL} account and the data attached to it: the steps to request deletion, what is deleted, what is kept, and how long it takes.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Delete your account`,
    description: `Request deletion of your ${FULL} online account and its data. No need to open the app.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function CheckersMasterDeleteAccountPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${url}/#webpage`,
          url,
          name: `${APP} — Delete your account`,
          description: `Account and data deletion for the ${FULL} Android application.`,
          inLanguage: SITE.language,
          isPartOf: { '@id': `${SITE.url}/#website` },
          datePublished: '2026-12-11',
          dateModified: '2026-12-11',
          publisher: { '@id': `${SITE.url}/#person` },
        }}
      />

      <LegalPage
        app={APP}
        document="Delete Your Account"
        effective={EFFECTIVE}
        appliesTo={
          <>
            Applies to {FULL} (<code className="font-mono">{PACKAGE}</code>) on Google Play,
            published by {SITE.legalName}.
          </>
        }
        summary={
          <>
            If you signed in to {FULL} to play online, you have an account with us. You can
            ask for that account, and everything stored with it, to be deleted at any time,
            free of charge, without opening or reinstalling the app:{' '}
            <B>send an email to {CONTACT} from the address of the Google account you sign in
            with</B>. We delete the account within 30 days. If you only ever played offline,
            you have no account and there is nothing on our servers to delete.
          </>
        }
        caption={`${FULL} · Account and data deletion`}
      >
        <Section icon={ListChecks} title="1. How to request deletion">
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              Write an email to <A href={MAILTO}>{CONTACT}</A> with the subject{' '}
              <B>&ldquo;{SUBJECT}&rdquo;</B>.
            </li>
            <li>
              Send it <B>from the email address of the Google account you use to sign in to
              the game</B>. That is how we know the request comes from the owner of the
              account.
            </li>
            <li>
              Include your <B>username</B> (the name beginning with @ on your Player Profile
              screen) if you know it. It helps us find the right account, but it is not
              required.
            </li>
            <li>
              We reply to confirm we have the request. If the email comes from a different
              address, we will ask you to write again from the one on the account before we
              delete anything.
            </li>
            <li>
              We delete the account and its data <B>within 30 days</B> of confirming the
              request, and write to tell you when it is done.
            </li>
          </ol>
          <p>
            Deletion is permanent. A deleted account, its results and its place on the tables
            cannot be brought back, and the username becomes free for someone else to take.
            You are welcome to sign in again afterwards, which starts a new, empty account.
          </p>
        </Section>

        <Section icon={Trash2} title="2. What is deleted">
          <ul className={LIST}>
            <Term label="Your sign-in record">
              the name, email address, profile-picture address and account identifier we
              received from Google when you signed in.
            </Term>
            <Term label="Your player profile">
              username, display name, country, and any picture you uploaded.
            </Term>
            <Term label="Your online matches">
              every online game you played, with its moves, clocks and result. A match is
              deleted for both players, so it also leaves your opponent&rsquo;s online history
              on our servers.
            </Term>
            <Term label="Your results and statistics">
              wins, losses, draws, accuracy scores and your place on the weekly leaderboard.
            </Term>
            <Term label="Your worldwide daily-challenge records">
              attempts, times, mistakes, streaks and your place on the daily table.
            </Term>
            <Term label="Your friends and offers">
              friends, friend requests sent and received, lobby offers and challenges.
            </Term>
            <Term label="Your notification details">
              push token, time zone, notification preferences and the record of notifications
              sent to you.
            </Term>
          </ul>
        </Section>

        <Section icon={Clock} title="3. What is kept, and for how long">
          <ul className={LIST}>
            <Term label="Backups and logs">
              deleted data can remain in our hosting provider&rsquo;s routine backups and
              server logs for a limited time — normally no more than 30 days after deletion —
              before it is overwritten. It is not used for anything in that time.
            </Term>
            <Term label="Your email to us">
              we keep the deletion request itself, and our reply, for up to 12 months as a
              record that the request was made and carried out.
            </Term>
            <Term label="Copies on other players' devices">
              the app keeps finished matches on each player&rsquo;s own phone so they can be
              replayed offline. A copy an opponent already has on their device, showing the
              display name you had at the time, is outside our reach.
            </Term>
            <Term label="Nothing else">
              we keep no other part of a deleted account, and we do not keep it in an
              anonymised form.
            </Term>
          </ul>
        </Section>

        <Section icon={Smartphone} title="4. Data on your own device">
          <p>
            Deleting your account does not touch what is stored on your phone, and deleting
            what is on your phone does not delete your account. To clear the device as well:
          </p>
          <ul className={LIST}>
            <Term label="Sign out">
              <B>Player Profile → Sign out</B> removes your sign-in and the saved copy of your
              profile from the device.
            </Term>
            <Term label="Reset the game">
              <B>Settings → Reset all data</B> wipes offline games, statistics, progress,
              coins, sets and settings.
            </Term>
            <Term label="Uninstall">
              uninstalling the app removes everything it stored on the device.
            </Term>
          </ul>
        </Section>

        <Section icon={Eraser} title="5. Deleting some of your data without closing the account">
          <p>
            You do not have to delete the whole account to remove part of what it holds.
          </p>
          <ul className={LIST}>
            <Term label="In the app">
              change your username, display name or country, or switch your picture to
              initials to remove an uploaded photo, on the <B>Player Profile</B> screen; turn
              notifications off under <B>More → Push notifications</B>, which removes your
              push token from our server.
            </Term>
            <Term label="By email">
              write to <A href={`mailto:${CONTACT}`}>{CONTACT}</A> from the address of your
              account to ask for your uploaded picture, a friend on your list, your match
              history and results, or your daily-challenge records to be deleted while you
              keep the account. We do it within 30 days.
            </Term>
            <Term label="Guest games">
              if you played in a private room without signing in, the games are stored
              against a random guest identifier with no name or email address. Write to us
              with the room code and the date of the game and we will delete it.
            </Term>
          </ul>
        </Section>

        <Section icon={Megaphone} title="6. Advertising data">
          <p>
            Ads in the app are served by Google AdMob, and the advertising data Google
            collects is held by Google, not by us, and is not part of your account. To delete
            it, delete your advertising ID on your device (
            <em>Settings → Privacy → Ads → Delete advertising ID</em>) and use Google&rsquo;s
            controls at{' '}
            <A href="https://myaccount.google.com/data-and-privacy">
              myaccount.google.com/data-and-privacy
            </A>
            .
          </p>
        </Section>

        <Section icon={Mail} title="7. Contact">
          <p>
            Deletion requests and questions about them:{' '}
            <A href={MAILTO}>{CONTACT}</A>
          </p>
          <p>
            More about what the app stores and why is in the{' '}
            <A href="/privacy/checkers-master">{APP} Privacy Policy</A>; the rules for using
            it are in the <A href="/terms/checkers-master">{APP} Terms of Service</A>.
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
