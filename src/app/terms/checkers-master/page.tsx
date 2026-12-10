// src/app/terms/checkers-master/page.tsx
// Terms of Service for the Checkers Master: Draughts Android app. Linked from the
// app's privacy policy, from More → Terms of use, and from the Google Play Console
// (App content → Trader status and Terms of Service).
//
// Since December 2026 the game has online play (accounts, profiles, matches
// against other players, friends, a leaderboard), so these terms carry the rules
// of conduct and of fair play that Google Play expects of an app where players
// meet each other. Change them together with the privacy policy.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  FileText, Smartphone, Coins, Trophy, Megaphone, Ban, Copyright, Wrench,
  TriangleAlert, Scale, Power, Gavel, RefreshCw, Mail, UserRound, Swords,
  Handshake, ShieldAlert, Bell,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { amber } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = amber

const url = `${SITE.url}/terms/checkers-master`
const APP = 'Checkers Master'
const FULL = 'Checkers Master: Draughts'
const PACKAGE = 'com.checkersmaster.draughts'
const CONTACT = 'contact@salmansaleem.dev'
const DELETE_URL = '/delete-account/checkers-master'
const EFFECTIVE = 'November 27, 2026'
const UPDATED = 'December 11, 2026'

export const metadata: Metadata = {
  title: `${APP} Terms of Service`,
  description: `Terms of Service for ${FULL}, the checkers and draughts game for Android with offline and online play: your licence to use the app, accounts and player profiles, the rules of fair play in online matches, coins and reward ads, acceptable use, and the limits of our liability.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Terms of Service`,
    description: `The rules for using ${APP}: a free checkers game you can play offline or against other players online, with fair-play rules, coins, board and piece sets and optional reward ads.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function CheckersMasterTermsPage() {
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
          datePublished: '2026-11-27',
          dateModified: '2026-12-11',
          publisher: { '@id': `${SITE.url}/#person` },
        }}
      />

      <LegalPage
        app={APP}
        document="Terms of Service"
        effective={EFFECTIVE}
        updated={UPDATED}
        appliesTo={
          <>
            Applies to {FULL} (<code className="font-mono">{PACKAGE}</code>) on Google Play.
          </>
        }
        summary={
          <>
            {FULL} (&ldquo;{APP}&rdquo;) is a free checkers and draughts game. You can play it
            on your own device with no account, and you can choose to play other people
            online. You may use it for personal enjoyment; please do not copy, resell or
            tamper with it. Online, play fairly: your own moves, one account, a decent name
            and picture, and no spoiling of other people&rsquo;s games. We can remove
            content, reset results or close an account that breaks these rules. Coins, board
            and piece sets, results and leaderboard places are part of the game, cannot be
            bought with money and have no cash value. The app is provided as it is, without
            guarantees. Your legal rights as a consumer are not reduced by anything here.
          </>
        }
        caption={`${FULL} · 9 rule variants · Offline and online play`}
      >
        <Section icon={FileText} title="1. Agreement to these terms">
          <p>
            These Terms of Service are an agreement between you and {SITE.legalName}
            {' '}(&ldquo;we&rdquo;, &ldquo;us&rdquo;), the developer of {APP}. By installing or
            using the app, or by creating an account in it, you agree to them. If you do not
            agree, please do not use the app.
          </p>
          <p>
            Your use of the app is also subject to the{' '}
            <A href="/privacy/checkers-master">{APP} Privacy Policy</A>, and your download
            from Google Play is subject to Google Play&rsquo;s own terms.
          </p>
        </Section>

        <Section icon={Smartphone} title="2. The app and your licence">
          <p>
            {APP} is a checkers and draughts game. Offline, it includes nine rule variants, a
            computer opponent at seven levels of difficulty, two-player games on one device,
            lessons, a tactics trainer, practice positions, the Puzzle Journey, a daily
            challenge, a campaign, and a review of your finished games. None of that needs an
            account or an internet connection.
          </p>
          <p>
            <B>Online play</B> is an optional part of the app that needs an internet
            connection: private rooms you open with a code, quick matches against another
            player, a lobby, friends, a weekly leaderboard, a worldwide daily challenge and
            notifications. Sections&nbsp;3 to&nbsp;7 apply only if you use it.
          </p>
          <p>
            We grant you a personal, non-exclusive, non-transferable, revocable licence to
            install and use the app on Android devices you own or control, for your own
            non-commercial use. The app is licensed to you, not sold.
          </p>
        </Section>

        <Section icon={UserRound} title="3. Accounts and your player profile">
          <ul className={LIST}>
            <Term label="Guest play">
              you can create or join a private room without signing in. You then play as a
              guest, shown as &ldquo;Guest player&rdquo;, with no profile.
            </Term>
            <Term label="Your account">
              quick matches, the lobby, friends, the leaderboard, the worldwide daily
              challenge and notifications need an account, which you create with{' '}
              <B>Sign in with Google</B>. Your use of your Google account is governed by
              Google&rsquo;s own terms.
            </Term>
            <Term label="Who can have one">
              you must be old enough to hold your own Google account in your country (13 in
              most countries, higher in some). If you are under 18, use online play only with
              the agreement of a parent or guardian.
            </Term>
            <Term label="One account, and it is yours">
              an account is for one person. Do not share it, sell it, give it away or play on
              someone else&rsquo;s. You are responsible for what is done with your account, so
              keep your Google account secure.
            </Term>
            <Term label="Your username, display name and picture">
              these are shown to other players. They must not be offensive, hateful, sexual,
              violent or threatening; must not pretend to be another person, another player,
              us or our staff; must not contain personal details such as a phone number or
              address; must not advertise anything; and must not use a name or picture you
              have no right to use. A picture must be one you own or are allowed to use, and
              must not show another person without their agreement.
            </Term>
            <Term label="What you allow us to do with them">
              you keep your rights in the name and picture you choose. You give us permission
              to store them and to show them to other players inside the app — beside your
              games, in the lobby, to your friends and on the tables — for as long as your
              account exists.
            </Term>
            <Term label="What we may do about them">
              we may remove a picture, change a username or display name, or free up a
              username, if it breaks these rules or is reported to us and we find the report
              sound.
            </Term>
            <Term label="Deleting your account">
              you can have your account and everything attached to it deleted at any time.
              The steps are on the <A href={DELETE_URL}>{APP} account deletion page</A>.
            </Term>
          </ul>
        </Section>

        <Section icon={Swords} title="4. Online matches">
          <ul className={LIST}>
            <Term label="Who you play">
              online opponents are other people using the app. We do not choose them for
              their skill or their conduct, and we are not responsible for how they play or
              behave.
            </Term>
            <Term label="The server decides">
              in an online game every move is checked on our server, and the server keeps the
              clocks and declares the result. Its record of a game is final, including where
              your device showed something different because of a poor connection.
            </Term>
            <Term label="Clocks">
              a timed game gives each player a fixed amount of time. If your clock runs out,
              you lose the game, whatever the position on the board.
            </Term>
            <Term label="Connections">
              you need a working internet connection, and you bear the risk of losing it. If
              you leave a game or drop out of it and do not return within the short time the
              game waits for you, the game is given to your opponent. We do not replay games
              or restore results lost to a connection, a flat battery, a call, or the app
              being closed.
            </Term>
            <Term label="Calling a game off">
              a game can be called off in its first few moves. A game called off counts for
              neither player.
            </Term>
            <Term label="Resigning and draws">
              you may resign at any time, which is a loss, and you may offer a draw, which
              your opponent is free to refuse.
            </Term>
            <Term label="The review of your game">
              the accuracy score and turning point shown after an online game are worked out
              by our server&rsquo;s own analysis. They are a guide for your enjoyment and are
              not guaranteed to be right.
            </Term>
            <Term label="Rules of the variants">
              online games follow the app&rsquo;s own statement of each variant&rsquo;s rules,
              shown under <B>How to Play</B>, including its rules for draws by repetition.
            </Term>
          </ul>
        </Section>

        <Section icon={Handshake} title="5. Fair play and conduct">
          <p>Online play only works if everyone plays honestly. You agree not to:</p>
          <ul className={LIST}>
            <li>
              use a checkers engine, a solver, another app, a bot, or another person&rsquo;s
              advice to choose your moves in an online game or in the worldwide daily
              challenge;
            </li>
            <li>
              play through an automated program, or use a modified or unofficial copy of the
              app to connect to online play;
            </li>
            <li>
              hold more than one account, or use guest sessions, to play yourself, to avoid a
              restriction, or to improve a place on a table;
            </li>
            <li>
              arrange results: losing on purpose, agreeing wins or draws in advance, or
              playing games whose only purpose is to raise or lower a place on the
              leaderboard;
            </li>
            <li>
              spoil games on purpose — leaving or disconnecting to avoid a loss, letting your
              clock run down in a lost position instead of resigning, or repeatedly starting
              games and calling them off;
            </li>
            <li>
              harass another player, including through repeated friend requests, challenges,
              rematch or draw offers, or quick messages sent to annoy;
            </li>
            <li>
              use a username, display name or picture that breaks the rules in
              section&nbsp;3;
            </li>
            <li>
              probe, overload or attack our servers, read data that is not yours, or
              interfere with another player&rsquo;s connection or account.
            </li>
          </ul>
          <ul className={LIST}>
            <Term label="Quick messages">
              in a match you can send one of a fixed set of ready-made messages and
              reactions. There is no free-text chat. You can mute them in any game.
            </Term>
            <Term label="Friends and the lobby">
              a friend request, a challenge or an open offer is an invitation, not an
              obligation. Anyone may decline or ignore one, and you choose whether you appear
              as available in the lobby. To have a friend taken off your list, write to us.
            </Term>
            <Term label="Reporting a player">
              if a player&rsquo;s name or picture breaks these rules, or you believe a player
              is cheating or harassing you, write to{' '}
              <A href={`mailto:${CONTACT}`}>{CONTACT}</A> with their username and, where it
              applies, the date of the game. We look at every report and act where we find it
              sound. We cannot tell you what action was taken against another player.
            </Term>
          </ul>
        </Section>

        <Section icon={ShieldAlert} title="6. What we may do if these rules are broken">
          <p>
            If we reasonably believe an account has broken sections&nbsp;3 or&nbsp;5, we may,
            according to how serious it is: remove a picture or change a name; remove results
            from the leaderboard and the daily challenge table; reset an account&rsquo;s
            online results and statistics; limit an account to private rooms; suspend the
            account; or close it and delete its data. We may act without warning where that
            is needed to protect other players or the service.
          </p>
          <p>
            If you think we have got it wrong, write to{' '}
            <A href={`mailto:${CONTACT}`}>{CONTACT}</A> from the email address of the account
            and we will look at it again.
          </p>
        </Section>

        <Section icon={Trophy} title="7. Results, leaderboard and statistics">
          <ul className={LIST}>
            <Term label="The weekly leaderboard">
              the leaderboard counts quick matches only, starts afresh each week, and may
              require a minimum number of games before a player is ranked. Private-room games
              and games called off do not count.
            </Term>
            <Term label="The worldwide daily challenge">
              signed-in players are given the same position each day and are ranked by
              mistakes and time. One attempt a day counts.
            </Term>
            <Term label="No prizes and no cash value">
              results, places on a table, streaks, accuracy scores, statistics, stars,
              progress and achievements are for enjoyment only. They carry no prize, have no
              monetary value, and cannot be sold, transferred or exchanged for anything.
            </Term>
            <Term label="We may correct them">
              we may change how results, accuracy and rankings are worked out, and we may
              correct or remove results that were affected by a fault or by a breach of these
              terms.
            </Term>
            <Term label="Where they are kept">
              online results and statistics are kept with your account on our servers and are
              removed if the account is deleted. Offline results, statistics, streaks and
              achievements are kept only on your device and are lost if you uninstall the app
              or clear its data.
            </Term>
            <Term label="The computer opponent">
              the offline opponent, the hints and the grading of your moves are produced by
              the app&rsquo;s own analysis on your device. They are a playing aid and are not
              guaranteed to be the best possible play.
            </Term>
            <Term label="Rules of the variants">
              rules for these traditional games differ between countries, clubs and
              federations, and the app&rsquo;s version may not match the one you know.
            </Term>
            <Term label="Two players on one device">
              pass-and-play games are played on one device and we take no part in them.
            </Term>
          </ul>
        </Section>

        <Section icon={Coins} title="8. Coins, boards, pieces, hints and undos">
          <ul className={LIST}>
            <Term label="Nothing is sold for money">
              the app has no in-app purchases. Coins, board sets, piece sets, hints and undos
              cannot be bought with real money, by you or from you.
            </Term>
            <Term label="Earning coins by playing">
              coins are paid for games against the computer, most for a win and more at harder
              levels, and for the daily bonus, the daily puzzle, campaign stars and
              achievements. A game that is called off or resigned early pays nothing.
            </Term>
            <Term label="Earning coins from ads">
              you can choose to watch a reward video for a small number of coins, at most once
              an hour, and to double the coins from a finished game or from the daily bonus.
              Coins are added only when the ad provider confirms the reward was earned;
              closing an ad early earns nothing.
            </Term>
            <Term label="What coins buy">
              board sets, piece sets, and extra hints and undos, at the prices shown in the
              app.
            </Term>
            <Term label="Sets earned by playing">
              some board and piece sets are not for sale. They are given for finishing
              lessons, winning practice positions and beating the computer at each level, as
              described on each set in the app.
            </Term>
            <Term label="Hints and undos">
              you start with a small number of each. When you run out during a game against
              the computer you can get one more with coins, or by choosing to watch a reward
              video, up to three times a day for each. Practice games do not use them up.
              There are no hints or undos in an online game.
            </Term>
            <Term label="Trying a set">
              a reward video can let you play one game with a board or piece set you do not
              hold. It is yours for that game only.
            </Term>
            <Term label="No cash value">
              coins, sets, hints and undos are features of the game, not money or property.
              They cannot be sold, exchanged, refunded or redeemed for anything outside the
              app.
            </Term>
            <Term label="Stored on your device only">
              coins, sets, hints and undos are not linked to your online account and are not
              held on any server. They cannot be moved to another device, and they are
              permanently lost if you uninstall the app, clear its data, or use{' '}
              <B>Reset all data</B>. We are unable to restore them.
            </Term>
            <Term label="Availability of ads">
              reward videos depend on Google, your connection and your privacy choices, and
              may not always be available. We do not promise that an ad, or the reward that
              goes with it, will be offered at any particular time.
            </Term>
          </ul>
          <p>
            We may change prices, rewards, limits and the goals that earn a set in a future
            version of the app. A set you already hold stays yours on that device.
          </p>
        </Section>

        <Section icon={Bell} title="9. Notifications">
          <p>
            If you turn them on under <B>More → Push notifications</B>, the app sends you
            daily-challenge reminders and alerts when a friend challenges you. They are off
            until you turn them on, and you can turn them off there or in Android&rsquo;s
            settings at any time. Delivery depends on Google, your device and your
            connection, so we cannot promise that a notification arrives, or arrives on time.
          </p>
        </Section>

        <Section icon={Megaphone} title="10. Advertising and third-party services">
          <p>
            {APP} is free because it shows ads, served by <B>Google AdMob</B>: a banner on the
            bottom navigation bar; cards labelled as advertisements at the end of the Home and
            Learn screens and of a page of the Puzzle Journey; a banner under the result of an
            online match; an occasional full-screen ad after a finished match or when you
            return to the app; and the optional reward videos described above. No ad
            interrupts a game in progress. We do not control the content of those ads and are
            not responsible for the products, services or websites they promote. Anything you
            do with an advertiser is between you and that advertiser.
          </p>
          <p>
            Online play also relies on services run by others — Google for sign-in and for
            delivering notifications, and our hosting provider for the servers. Those
            services are outside our control and may be interrupted. How data is handled by
            them, and how to change your ad choices, is explained in the{' '}
            <A href="/privacy/checkers-master">Privacy Policy</A>.
          </p>
        </Section>

        <Section icon={Ban} title="11. Acceptable use">
          <p>In addition to the rules of fair play in section&nbsp;5, you agree not to:</p>
          <ul className={LIST}>
            <li>copy, resell, rent, sublicense or redistribute the app or any part of it;</li>
            <li>
              reverse engineer, decompile or modify the app, except where the law gives you
              that right regardless of these terms;
            </li>
            <li>
              interfere with the advertising in the app, including using automated means to
              request, view or click ads, or tampering with how coins and rewards are granted;
            </li>
            <li>
              collect other players&rsquo; names, pictures or results by automated means, or
              use them for anything other than playing the game;
            </li>
            <li>use the app in any way that breaks the law.</li>
          </ul>
        </Section>

        <Section icon={Copyright} title="12. Intellectual property">
          <p>
            The app, including its design, code, artwork, icon, text, lessons and puzzles,
            belongs to us or our licensors and is protected by copyright and other laws. These
            terms give you no rights in it beyond the licence in section&nbsp;2. Checkers and
            draughts themselves are traditional games that belong to no one, and so do the
            moves of a game: we may keep and use the record of games played online to run and
            improve the app. Android, Google Play and Google are trademarks of Google LLC.
          </p>
          <p>
            If you believe a picture or name used by a player infringes your rights, write to{' '}
            <A href={`mailto:${CONTACT}`}>{CONTACT}</A> with the username and the reason, and
            we will remove what should not be there.
          </p>
        </Section>

        <Section icon={Wrench} title="13. Updates and availability">
          <p>
            We may update the app to fix problems, add or remove features or game modes, or
            keep it compatible with new versions of Android. While the app is offered as an
            early-access release, changes may be more frequent. We are not obliged to provide
            any particular update, and an update may be required for the app, or for online
            play, to keep working on your device.
          </p>
          <p>
            Online play is provided free of charge and may be unavailable from time to time
            for maintenance, because of a fault, or because of a service we depend on. We may
            change, limit or stop online play, or any part of it such as the leaderboard, at
            any time. If we close online play for good, we will say so in the app or on this
            page where we reasonably can, and the offline game will keep working. We may also
            stop offering or supporting the app altogether.
          </p>
        </Section>

        <Section icon={TriangleAlert} title="14. No warranty">
          <p>
            {APP} is provided <B>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</B>, free of
            charge and for entertainment. To the fullest extent the law allows, we make no
            promises that it will be error-free, uninterrupted, or fit for any particular
            purpose; that online play will always be available or that every opponent will
            play fairly; or that your saved games, progress, results, statistics, coins or
            sets will never be lost.
          </p>
        </Section>

        <Section icon={Scale} title="15. Limitation of liability">
          <p>
            To the fullest extent the law allows, we are not liable for any indirect,
            incidental or consequential loss arising from your use of the app, for the conduct
            of other players, or for the loss of game data, results, coins or sets. Because
            the app is free, our total liability to you for any claim relating to it is
            limited to the amount you paid us for it, if any.
          </p>
          <p>
            <B>Nothing in these terms limits or excludes any right you have under consumer
            protection law that cannot lawfully be limited or excluded</B>, or our liability
            where the law does not allow it to be limited.
          </p>
        </Section>

        <Section icon={Power} title="16. Ending these terms">
          <p>
            You can stop using online play at any time by signing out, and you can end this
            agreement by having your account deleted (section&nbsp;3) and uninstalling the
            app. Uninstalling the app on its own does not delete your account. Your licence
            ends automatically if you break these terms, in which case we may close your
            account and you must stop using the app and remove it from your devices.
            Sections&nbsp;12, 14, 15 and 17 continue to apply after the agreement ends.
          </p>
        </Section>

        <Section icon={Gavel} title="17. Governing law">
          <p>
            These terms are governed by the laws of {SITE.location.country}. If you are a
            consumer, you also keep the protection of any mandatory laws of the country where
            you live, and you may bring a claim in the courts of that country where the law
            gives you that right.
          </p>
        </Section>

        <Section icon={RefreshCw} title="18. Changes to these terms">
          <p>
            We may revise these terms from time to time. The updated version will be published
            at this URL with a new &ldquo;last updated&rdquo; date. Continued use of the app
            after an update constitutes acceptance of the revised terms.
          </p>
        </Section>

        <Section icon={Mail} title="19. Contact">
          <p>
            Questions about these terms or about {APP}, and reports about a player:{' '}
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
