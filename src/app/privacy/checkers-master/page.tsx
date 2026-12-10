// src/app/privacy/checkers-master/page.tsx
// Privacy policy for the Checkers Master: Draughts Android app. Required by
// Google Play (Data safety + App content) and by AdMob, and linked from the
// app's More → Privacy policy row and Settings → Ads & privacy.
//
// The game plays offline, and since December 2026 also online: accounts
// (Sign in with Google), player profiles, matches against other players,
// friends, a leaderboard, a worldwide daily challenge and push notifications.
// Whatever the app's online code stores or shows is listed here; change the two
// together.
//
// Static server component — no interactivity, so it renders and caches as HTML.

import type { Metadata } from 'next'
import {
  Smartphone, KeyRound, Megaphone, ShieldCheck, Share2, Trash2, Lock, Baby,
  Scale, RefreshCw, Mail, WifiOff, Globe, Users, Target, Bell, Server,
} from 'lucide-react'
import { SITE } from '@/utils/seo'
import JsonLd from '@/components/JsonLd'
import { amber } from '@/components/legal/LegalPrimitives'

const { A, B, LIST, LegalPage, Section, Term } = amber

const url = `${SITE.url}/privacy/checkers-master`
const APP = 'Checkers Master'
const FULL = 'Checkers Master: Draughts'
const PACKAGE = 'com.checkersmaster.draughts'
const CONTACT = 'contact@salmansaleem.dev'
const DELETE_URL = '/delete-account/checkers-master'
const EFFECTIVE = 'September 17, 2026'
const UPDATED = 'December 11, 2026'

export const metadata: Metadata = {
  title: `${APP} Privacy Policy`,
  description: `Privacy policy for ${FULL}, the Android checkers and draughts game with 9 rule variants, offline play and online matches. What stays on your device, what online play stores on our servers, what other players can see, how Google AdMob advertising works, and how to delete your account.`,
  alternates: { canonical: url },
  openGraph: {
    title: `${APP} — Privacy Policy`,
    description: `How ${FULL} handles your data: offline play stays on your device; online play keeps an account, a player profile and your matches on our servers; ads are served by Google AdMob under your consent.`,
    url,
    siteName: SITE.name,
    type: 'article',
  },
  robots: { index: true, follow: true },
}

export default function CheckersMasterPrivacyPage() {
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
              description: `Privacy policy for the ${FULL} Android application.`,
              inLanguage: SITE.language,
              isPartOf: { '@id': `${SITE.url}/#website` },
              about: { '@id': `${url}/#app` },
              datePublished: '2026-09-17',
              dateModified: '2026-12-11',
              publisher: { '@id': `${SITE.url}/#person` },
            },
            {
              '@type': 'SoftwareApplication',
              '@id': `${url}/#app`,
              name: FULL,
              applicationCategory: 'GameApplication',
              applicationSubCategory: 'Board Game',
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
            Applies to {FULL} (<code className="font-mono">{PACKAGE}</code>) on Google Play.
          </>
        }
        summary={
          <>
            {FULL} is a checkers and draughts game with two sides to it. <B>Offline play</B> —
            the computer opponent, two players on one phone, lessons, puzzles, the campaign —
            needs no account and keeps everything on your device. <B>Online play</B> is
            optional: if you use it, we keep an account, the player profile you set up, your
            online matches and results, your friends list and, if you turn them on, what is
            needed to send you notifications, on our servers. Other players see your profile,
            never your email address. There are no purchases, no analytics and no free-text
            chat. The game is free and shows ads through Google AdMob, which is only ever
            asked for non-personalised ads. You can ask for your account and everything
            attached to it to be deleted at any time.
          </>
        }
        caption={`${FULL} · 9 rule variants · Offline and online play`}
      >
        <Section icon={WifiOff} title="1. Offline play and online play">
          <p>
            Most of {APP} runs on your device with no connection: all nine rule variants, the
            computer opponent at every difficulty, two-player games on one phone, the lessons,
            the tactics trainer, practice positions, the Puzzle Journey, the campaign and the
            on-device daily challenge. The board, the rules and the AI are bundled in the app.
            None of this needs an account, and none of it sends anything to us.
          </p>
          <p>
            <B>Online play is a separate, optional part of the app.</B> It lets you play
            other people over the internet, add friends, appear on a weekly leaderboard, take
            the worldwide daily challenge and receive notifications. To do that the app has to
            talk to our servers, and sections&nbsp;3 to&nbsp;5 describe exactly what is sent,
            what is kept and who can see it. If you never open online play, none of those
            sections applies to you.
          </p>
          <p>
            Apart from online play, the only component that uses the internet is
            Google&rsquo;s advertising SDK, described in section&nbsp;8.
          </p>
        </Section>

        <Section icon={Smartphone} title="2. Information stored on your device">
          <p>
            Everything the offline game remembers is written to local storage on your phone or
            tablet and stays there. Specifically:
          </p>
          <ul className={LIST}>
            <Term label="Game history and saved games">
              finished games with their moves, result, variant and date, plus a single
              unfinished game so you can resume where you left off.
            </Term>
            <Term label="Statistics">
              games played, wins, losses and draws against each difficulty and in each
              variant, current and best streaks, pieces captured and lost, kings crowned,
              total moves and play time.
            </Term>
            <Term label="Learning progress">
              which lessons, tactics, puzzles, practice positions and campaign stages you have
              completed, the stars you earned on each level of the Puzzle Journey, your
              on-device daily-challenge record, and your play streaks.
            </Term>
            <Term label="Coins">
              your coin balance, the day you last collected the daily bonus, when you last
              took a coin reward, and how many reward videos for hints and undos you have used
              today. The last two only exist so those offers stay limited.
            </Term>
            <Term label="Boards, pieces and achievements">
              which board and piece sets you hold (free ones, ones bought with coins, and ones
              earned by playing), which you have selected, any set you are trying for one
              game, and the achievements you have earned.
            </Term>
            <Term label="Hints and undos">
              how many hints and undos you have left, and the date they were last topped up.
            </Term>
            <Term label="Local player names">
              the two names you type for pass-and-play games, which default to
              &ldquo;Player&nbsp;1&rdquo; and &ldquo;Player&nbsp;2&rdquo;. These are labels on
              your own screen; we never see them.
            </Term>
            <Term label="Settings">
              your default variant, difficulty and side; move hints, legal-move highlighting,
              the forced-capture indicator and coordinates; animation level, high contrast,
              piece outline and piece size; music, its track and volume, sound and haptics.
            </Term>
            <Term label="Onboarding answer">
              the experience level you pick the first time you open the app, used only to
              suggest a starting difficulty.
            </Term>
            <Term label="Ad pacing counters">
              how many matches you have finished since the last full-screen ad and when that
              ad was shown, so ads stay spaced out. These are plain numbers held on your
              device and are never sent anywhere.
            </Term>
          </ul>
          <p>
            None of the above is transmitted to us or to anyone else, and we hold no copy of
            it, which also means we cannot retrieve or restore it for you. Coins, sets, hints,
            undos, achievements and offline statistics are <B>not</B> linked to your online
            account and do not move with it to another device.
          </p>
          <p>If you use online play, the app also keeps on your device:</p>
          <ul className={LIST}>
            <Term label="Your sign-in">
              the session that keeps you signed in, so you are not asked to sign in every time
              you open the app.
            </Term>
            <Term label="A copy of your player profile">
              your username, display name, country and picture setting, so your profile shows
              at once and while you are offline. It is removed when you sign out.
            </Term>
            <Term label="Online history and statistics">
              a copy of your finished online matches, their results and your online totals, so
              you can look through them and replay them without a connection.
            </Term>
          </ul>
          <p>
            Coins are earned by playing or by choosing to watch an ad. <B>Nothing in the app
            is sold for money</B>: there are no in-app purchases, so the app never handles
            payment details.
          </p>
        </Section>

        <Section icon={Globe} title="3. Online play: what we collect and keep">
          <p>
            The following is sent to and stored on our servers only when you use online play.
          </p>
          <ul className={LIST}>
            <Term label="Guest sessions">
              you can create or join a private room with a room code without signing in. The
              app then opens an anonymous guest session: a random identifier with no name, no
              email address and no profile. Other players see you as &ldquo;Guest
              player&rdquo;. The matches you play as a guest are stored against that
              identifier.
            </Term>
            <Term label="Your account (Sign in with Google)">
              quick matches, the lobby, friends, the leaderboard, the worldwide daily
              challenge and notifications need an account, which you create with{' '}
              <B>Sign in with Google</B>. Google then gives us the name on your Google
              account, your email address, the address of your Google profile picture and
              Google&rsquo;s identifier for your account. We never receive your Google
              password and we do not access your contacts, your Drive, your mail or anything
              else in your Google account. Your email address is used only to recognise your
              account and to confirm that a request about the account comes from you. It is
              not shown to other players and is not used for marketing.
            </Term>
            <Term label="Your player profile">
              the <B>username</B> you choose (3 to 20 lowercase letters, digits or
              underscores, unique to you), the <B>display name</B> you choose (2 to 32
              characters), the <B>country</B> you pick from a list — it is whatever you
              select, not something worked out from your location — and your{' '}
              <B>profile picture</B>, which can be your initials, your Google profile picture,
              or one photo you choose from your device. A chosen photo is cropped, reduced to
              at most 512 pixels and uploaded to private storage on our servers.
            </Term>
            <Term label="Your online matches">
              for every online game: the variant, the room code, the two players, every move
              played and when, the time control and each side&rsquo;s clock, draw offers,
              rematch offers, the result and how the game ended (played to the end,
              resignation, running out of time, a draw by agreement, a player leaving, or a
              game called off in its first moves).
            </Term>
            <Term label="Connection state during a match">
              whether your device is still connected to a game in progress, and how long it
              has been away. This is what lets the game wait for a player who drops out and
              decide a game that has been abandoned.
            </Term>
            <Term label="Results and accuracy">
              for each finished match: win, loss or draw, the side you played, the opponent,
              the variant, whether it was a quick or private match, the date, and an{' '}
              <B>accuracy score</B> and turning point that our server works out by analysing
              the moves of the game after it ends.
            </Term>
            <Term label="Matchmaking and the lobby">
              the variant you are searching for and when you joined the queue; whether you
              have marked yourself available in the lobby; and the game offers you post or
              send to a player (variant, time control, who it is for, and when it expires).
            </Term>
            <Term label="Friends">
              the friend requests you send and receive, and the friends you have accepted.
            </Term>
            <Term label="Quick messages">
              during a match you can send one of a fixed set of ten ready-made messages and
              reactions, such as &ldquo;Good luck&rdquo; or &ldquo;Well played&rdquo;.{' '}
              <B>There is no free-text chat</B>, so nothing you type is ever sent to another
              player. These messages are delivered live and are not stored; we keep only the
              time of your last one, to stop them being sent too fast.
            </Term>
            <Term label="Worldwide daily challenge">
              when you are signed in, the daily challenge is the same position for every
              player. For each day you play it we store when you started, the moves you made,
              how many mistakes, when you solved it and how long it took. Your streak is
              counted from those records.
            </Term>
            <Term label="Notifications (only if you turn them on)">
              a push token that identifies this installation of the app to the notification
              service, your device&rsquo;s time zone (so a reminder arrives at 10&nbsp;a.m.
              and 8&nbsp;p.m. your time, not ours), which of the two kinds of notification you
              have switched on, and a record of the notifications sent to you and whether they
              were delivered.
            </Term>
            <Term label="Technical data">
              like any internet service, our hosting provider&rsquo;s systems process your IP
              address and basic request details (time, the request made, app version) when the
              app talks to our servers, and keep them in short-lived logs for security and
              troubleshooting.
            </Term>
          </ul>
          <p>
            We do <B>not</B> collect your precise location, your contacts, your phone number,
            typed messages, payment information, or anything from your microphone or camera.
          </p>
        </Section>

        <Section icon={Users} title="4. What other players can see">
          <p>
            Online play is played with other people, so part of your profile is visible to
            them. Only signed-in players can see any of it.
          </p>
          <ul className={LIST}>
            <Term label="Your opponent">
              sees your display name, username, country and profile picture, and of course the
              moves you play and the quick messages you send.
            </Term>
            <Term label="Players in the lobby">
              while you are marked available, or have posted an open offer, signed-in players
              browsing the lobby can see your display name, username, country, picture and
              the offer.
            </Term>
            <Term label="Your friends">
              see your profile and whether you are available, and can send you a challenge.
            </Term>
            <Term label="Anyone who knows your username">
              a signed-in player who types your exact username can find your profile and send
              you a friend request.
            </Term>
            <Term label="The weekly leaderboard">
              the top 25 players of the week are listed with display name, username, country,
              wins, losses, draws and average accuracy from their quick matches that week.
            </Term>
            <Term label="The daily challenge table">
              the top 25 solvers of the day are listed with display name, country, number of
              mistakes and time taken.
            </Term>
          </ul>
          <p>
            <B>Never shown to other players:</B> your email address, the name on your Google
            account (unless you choose to type it as your display name), your push token, your
            IP address, your offline games, coins or statistics. Please choose a username,
            display name and picture you are comfortable with other people seeing.
          </p>
        </Section>

        <Section icon={Target} title="5. How we use online information">
          <ul className={LIST}>
            <Term label="To run the game">
              to sign you in, pair you with an opponent, check that every move is legal on the
              server, keep the clocks, decide results, and show you your history, replays and
              statistics.
            </Term>
            <Term label="To show you to other players">
              as described in section&nbsp;4: your profile beside your games, in the lobby, to
              your friends and on the tables.
            </Term>
            <Term label="To review your games">
              to work out the accuracy score and turning point shown on the result card and in
              your statistics.
            </Term>
            <Term label="To notify you">
              to send the daily-challenge reminders and friend-challenge alerts you have
              switched on, and nothing else.
            </Term>
            <Term label="To keep play fair and the service working">
              to limit how fast requests and messages can be sent, deal with abandoned games,
              investigate cheating or abuse that is reported to us, and fix faults.
            </Term>
          </ul>
          <p>
            We do not use online information for advertising, we do not build advertising
            profiles from it, we do not sell it, and no automated decision with a legal or
            similarly significant effect is made about you. Where the GDPR or a similar law
            applies, the legal bases are: performing our agreement with you to provide online
            play (GDPR Art.&nbsp;6(1)(b)); your consent for notifications and for advertising
            where consent is required (Art.&nbsp;6(1)(a)); and our legitimate interest in a
            fair, secure and working service (Art.&nbsp;6(1)(f)).
          </p>
        </Section>

        <Section icon={KeyRound} title="6. Permissions the app requests">
          <ul className={LIST}>
            <Term label="Internet / network access">
              used for online play and to load ads. Every offline feature works with no
              connection at all.
            </Term>
            <Term label="Notifications">
              asked for only when you turn on a notification under{' '}
              <B>More → Push notifications</B>. If you never do, the app never asks.
            </Term>
            <Term label="Advertising ID (AD_ID)">
              declared so that Google&rsquo;s advertising SDK can use the resettable Android
              Advertising ID, as described in section&nbsp;8.
            </Term>
            <Term label="Modify audio settings">
              lets the game request audio focus so its sound effects and ambient music behave
              politely alongside other apps — for example lowering the music while an ad
              plays. It does not record anything.
            </Term>
            <Term label="Vibration">
              for optional haptic feedback on moves and captures. You can turn it off in{' '}
              <B>Settings → Audio</B>.
            </Term>
            <Term label="Photos — one picture you pick, no library access">
              if you choose your own profile picture, Android&rsquo;s picker opens and hands
              the app only the one photo you select. The app holds no permission to read your
              photo library or your files, and does not use the camera.
            </Term>
            <Term label="Microphone — none">
              although the app bundles an audio library capable of recording, recording is
              explicitly disabled at build time and the{' '}
              <code className="font-mono text-[13px]">RECORD_AUDIO</code> permission is not
              declared. The app can only play sound, never capture it.
            </Term>
          </ul>
          <p>
            The app does not request access to your location, contacts, camera, files,
            storage, call logs, or SMS. Android&rsquo;s auto-backup is disabled for this app,
            so your game data is not copied to Google Drive.
          </p>
        </Section>

        <Section icon={Bell} title="7. Notifications">
          <p>
            Notifications are off until you turn them on, and need an account. There are two
            kinds, each with its own switch under <B>More → Push notifications</B>:
          </p>
          <ul className={LIST}>
            <Term label="Daily Challenge reminders">
              at 10&nbsp;a.m. your local time, and again at 8&nbsp;p.m. if you have not
              started that day&rsquo;s challenge.
            </Term>
            <Term label="Friend challenge alerts">
              when a friend you have accepted invites you to a game. The alert shows that
              friend&rsquo;s display name.
            </Term>
          </ul>
          <p>
            A notification travels from our server through Expo&rsquo;s push service and
            Google&rsquo;s Firebase Cloud Messaging to your device. Turn either switch off, or
            sign out, and your push token is removed from our server. You can also block the
            app&rsquo;s notifications in Android&rsquo;s own settings at any time.
          </p>
        </Section>

        <Section icon={Megaphone} title="8. Advertising (Google AdMob)">
          <p>
            {APP} is free and supported by advertising served through <B>Google AdMob</B>.
            Ads appear as a small banner on the bottom navigation bar; as cards labelled
            &ldquo;Advertisement&rdquo; at the end of the Home and Learn screens and of a page
            of the Puzzle Journey; as a banner under the result card of an online match;
            occasionally as a full-screen ad after a match has finished, before its result is
            shown; when you return to the app after being away; and as optional reward videos
            you can choose to watch.
          </p>
          <p>
            Advertising never interrupts play. No ad appears on its own{' '}
            <B>during a match, a lesson or a puzzle attempt, or while the computer is
            thinking</B>, and no banner is shown on a board while a game is being played. The
            only ad that can play during a game is a reward video you have asked for. Nothing
            you need in order to play sits behind an ad: offline games, online games and the
            lessons are always free and always available. Reward videos only ever grant
            extras — some coins, a spare hint or undo, a doubled reward, or one game with a
            board or piece set you do not hold yet.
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
            <Term label="Device &amp; technical data">
              device model, operating system version, language, coarse region derived from IP
              address, and network type.
            </Term>
            <Term label="Ad interaction data">
              which ads were shown, viewed, or clicked in the app, and whether a reward video
              was completed.
            </Term>
          </ul>
          <p>
            This processing is carried out by Google as an independent controller under its
            own terms. See{' '}
            <A href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites or apps that use our services
            </A>
            , the <A href="https://policies.google.com/privacy">Google Privacy Policy</A>, and{' '}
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
            <B>Your online account is kept apart from advertising.</B> We do not send your
            email address, username, profile, friends, matches or results to Google&rsquo;s
            advertising SDK, and the app contains no analytics SDK, no crash-reporting SDK and
            no attribution or tracking SDK.
          </p>
        </Section>

        <Section icon={ShieldCheck} title="9. Your consent and your choices">
          <p>
            If you are in the European Economic Area, the United Kingdom, Switzerland, or a US
            state with an applicable privacy law, {APP} shows a consent form — provided by
            Google&rsquo;s User Messaging Platform (UMP), a certified consent management
            platform — before any ad is requested.
          </p>
          <ul className={LIST}>
            <Term label="Change your ad choice at any time">
              open <B>Settings → Ads &amp; privacy → Ad privacy settings</B> in the app to
              reopen the consent form. The row appears wherever Google offers privacy options
              for your region.
            </Term>
            <Term label="Reset or delete your advertising ID">
              Android: <em>Settings → Privacy → Ads → Delete advertising ID</em>.
            </Term>
            <Term label="Reward videos are always optional">
              they are only offered when you ask for one — for coins, a hint, an undo, a
              doubled reward or a one-game try of a theme — and are never required to play.
            </Term>
            <Term label="Decline entirely">
              if you decline consent where it is required, ads are requested in
              non-personalised form only. Every game feature keeps working.
            </Term>
            <Term label="Play without an account">
              online play is optional. Everything offline works without it, and a private
              room can be played as a guest.
            </Term>
            <Term label="Change your profile">
              your username, display name, country and picture can be changed at any time on
              the <B>Player Profile</B> screen. Choosing initials removes your picture.
            </Term>
            <Term label="Hide from the lobby, mute messages">
              you choose whether you appear as available in the lobby, and quick messages can
              be muted during a match.
            </Term>
            <Term label="Notifications">
              each kind has its own switch under <B>More → Push notifications</B>.
            </Term>
            <Term label="Sign out or delete your account">
              see section&nbsp;11.
            </Term>
          </ul>
          <p>
            Regardless of your answer to the consent form, the app always asks Google for{' '}
            <B>non-personalised ads</B>.
          </p>
        </Section>

        <Section icon={Server} title="10. Who we share data with">
          <p>
            We do not sell, rent or trade personal information, and we do not share it for
            anyone else&rsquo;s marketing. Online play relies on a small number of service
            providers, each of which handles only what it needs:
          </p>
          <ul className={LIST}>
            <Term label="Supabase">
              hosts our database, sign-in, file storage, live game connections and the server
              code that checks moves and reviews games. Everything in section&nbsp;3 is stored
              there on our behalf. See the{' '}
              <A href="https://supabase.com/privacy">Supabase Privacy Policy</A>.
            </Term>
            <Term label="Google — Sign in with Google">
              confirms who you are when you sign in. Google learns that you signed in to this
              app.
            </Term>
            <Term label="Expo and Google Firebase Cloud Messaging">
              deliver push notifications. They receive your push token and the text of the
              notification. See the{' '}
              <A href="https://expo.dev/privacy">Expo Privacy Policy</A> and the{' '}
              <A href="https://firebase.google.com/support/privacy">Firebase privacy information</A>.
            </Term>
            <Term label="Google AdMob">
              serves the ads, as described in section&nbsp;8, directly from its SDK.
            </Term>
            <Term label="Other players">
              see the parts of your profile and play listed in section&nbsp;4.
            </Term>
          </ul>
          <p>
            Under the CCPA/CPRA, personalised advertising may be considered a
            &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information; you can opt
            out through the in-app privacy controls above or by deleting your advertising ID
            at the device level. We may also disclose information where the law requires it,
            or where it is needed to investigate abuse of the service or protect other
            players.
          </p>
          <p>
            These providers may store and process data on servers outside the country you
            live in, including in the United States. Where the law requires it, such transfers
            rely on the safeguards those providers offer, such as standard contractual
            clauses.
          </p>
        </Section>

        <Section icon={Share2} title="11. Signing out, retention and deleting your account">
          <ul className={LIST}>
            <Term label="Signing out">
              <B>Player Profile → Sign out</B> removes your sign-in and the saved copy of your
              profile from the device and takes your push token off our server. It does not
              delete your account: sign in again and everything is as you left it.
            </Term>
            <Term label="Deleting your account">
              you can ask us to delete your account and all the data attached to it at any
              time. The steps are on the{' '}
              <A href={DELETE_URL}>{APP} account deletion page</A>, or write to{' '}
              <A href={`mailto:${CONTACT}`}>{CONTACT}</A> from the email address of the Google
              account you sign in with, giving your username. We delete the account within{' '}
              <B>30 days</B> of confirming the request.
            </Term>
            <Term label="What deletion removes">
              your sign-in record (name, email address, Google identifier), your player
              profile and uploaded picture, your friends and friend requests, your lobby
              offers, your results and statistics, your daily-challenge records, your push
              token and notification records, and the online matches you played. A match is
              removed for both players, so it also leaves your opponents&rsquo; online history
              on our servers; a copy they already have on their own device is outside our
              reach.
            </Term>
            <Term label="How long we keep things otherwise">
              account, profile, matches, results, friends and daily-challenge records are kept
              for as long as your account exists. Quick messages are not stored. Guest
              sessions and their matches are kept until we clear out inactive ones or you ask
              us to delete them. Server logs are kept for a short period by our hosting
              provider, and deleted data may remain in routine backups for a limited time
              before it is overwritten.
            </Term>
          </ul>
        </Section>

        <Section icon={Trash2} title="12. Data on your device">
          <p>
            App data lives on your device for as long as the app is installed.{' '}
            <B>Uninstalling {APP} permanently deletes everything stored on the device</B> —
            games, coins, statistics, progress, board and piece sets, settings and the copies
            of your online history. Inside the app you can wipe the offline game data at any
            time with <B>Settings → Reset all data</B>, or delete individual saved games from{' '}
            <B>My games</B>.
          </p>
          <p>
            Uninstalling the app or resetting its data does <B>not</B> delete your online
            account or anything on our servers; for that, use the steps in section&nbsp;11. To
            have advertising data deleted, use Google&rsquo;s controls at{' '}
            <A href="https://myaccount.google.com/data-and-privacy">
              myaccount.google.com/data-and-privacy
            </A>
            .
          </p>
        </Section>

        <Section icon={Lock} title="13. Security">
          <p>
            Local data is stored in the app&rsquo;s private sandbox directory, which Android
            isolates from other applications. All traffic between the app and our servers, and
            to Google&rsquo;s ad servers, is encrypted in transit (HTTPS/TLS); cleartext
            traffic is disabled at the platform level. On the server, access rules restrict
            each player to their own records and to the profiles they are entitled to see,
            moves are checked by the server rather than trusted from the device, and uploaded
            pictures sit in private storage that is only readable through short-lived signed
            links. No system is perfectly secure, and we cannot guarantee that a breach will
            never happen; if one affects you, we will tell you as the law requires.
          </p>
        </Section>

        <Section icon={Baby} title="14. Children">
          <p>
            {APP} is a general-audience board game and is not directed at children under 13.
            Online play needs a Google account, which Google makes available only to people
            who meet its minimum age (13 in most countries, higher in some). We do not
            knowingly collect personal information from children under 13, or under the age at
            which a child can consent to data processing where you live, without the consent
            of a parent or guardian. If you believe a child has created an account, contact us
            and we will delete it. Ad content requested by the app is capped at
            Google&rsquo;s <B>&ldquo;General audiences&rdquo; (G)</B> rating.
          </p>
        </Section>

        <Section icon={Scale} title="15. Your rights">
          <p>
            Depending on where you live, you may have the right to access, correct, delete, or
            port your personal data, to object to or restrict processing, to withdraw consent,
            and to lodge a complaint with a supervisory authority.
          </p>
          <ul className={LIST}>
            <Term label="Data on your device">
              everything is visible in the app, and removed by uninstalling it or resetting it
              from Settings.
            </Term>
            <Term label="Your online account">
              you can see and correct your profile in the app, see your matches and results
              under <B>More → Online History</B> and <B>Online Statistics</B>, withdraw
              consent to notifications by switching them off, and have the account deleted as
              described in section&nbsp;11. For a copy of the data we hold about your account,
              or any other request, write to us at the address below; we answer within 30
              days.
            </Term>
            <Term label="Advertising data">
              the controller is Google — use the consent controls in section&nbsp;9 or
              Google&rsquo;s own privacy tools.
            </Term>
          </ul>
        </Section>

        <Section icon={RefreshCw} title="16. Changes to this policy">
          <p>
            If this policy changes materially, the updated version will be published at this
            URL with a new &ldquo;last updated&rdquo; date, and — where the change affects how
            ads are served — the in-app consent form will be presented again. Continued use of
            the app after an update constitutes acceptance of the revised policy.
          </p>
          <p>
            The rules for using the app, including the rules of fair play online, are in the{' '}
            <A href="/terms/checkers-master">{APP} Terms of Service</A>.
          </p>
        </Section>

        <Section icon={Mail} title="17. Contact">
          <p>
            Questions, requests, or privacy concerns about {APP}:{' '}
            <A href={`mailto:${CONTACT}`}>{CONTACT}</A>
          </p>
          <p>
            Developer and data controller: {SITE.legalName} · {SITE.location.city},{' '}
            {SITE.location.region}, {SITE.location.country} ·{' '}
            <A href={SITE.url}>salmansaleem.dev</A>
          </p>
        </Section>
      </LegalPage>
    </>
  )
}
