import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

const POLICY_URL = "https://surajguvaju.com.np/pocket-workshop/privacy-policy";
const CONTACT_EMAIL = "surajguvaju.programmer@gmail.com";
const linkClass = "font-medium text-indigo-300 underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

export const metadata: Metadata = {
  title: "Pocket Workshop Privacy Policy",
  description: "How Pocket Workshop handles local game progress, advertising data, privacy choices, and deletion requests. Developed by Suraj Guvaju.",
  alternates: { canonical: POLICY_URL },
  openGraph: {
    title: "Pocket Workshop Privacy Policy",
    description: "Privacy information for the Pocket Workshop Android game by Suraj Guvaju.",
    url: POLICY_URL,
    type: "website",
  },
};

export default function PocketWorkshopPrivacyPolicy() {
  return (
    <article className="bg-grid min-h-screen px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-4xl">
        <header className="mb-12 max-w-3xl">
          <Link href="/" className={linkClass}>Suraj Guvaju · Portfolio</Link>
          <p className="mb-4 mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">Pocket Workshop</p>
          <h1 className="mb-6 text-4xl font-black tracking-tight text-white sm:text-5xl">Pocket Workshop Privacy Policy</h1>
          <p className="text-lg leading-8 text-gray-300">Pocket Workshop is an Android puzzle game developed and operated by Suraj Guvaju. This policy explains how information is handled when you play the game or contact us about it.</p>
          <p className="mt-6 text-sm text-gray-400">Effective date and last updated: <time dateTime="2026-12-03">December 3, 2026</time></p>
        </header>
        <div className="glass-card space-y-10 break-words text-base leading-8 text-gray-300">
          <Section title="Game progress stored on your device">
            <p>The game does not require an account. Puzzle boards, completed repairs, coins, hint credits, daily replay status, decoration purchases and visibility, reward transaction records, and sound, haptic, and accessibility settings are stored locally on your device. The game keeps a local backup save to help recover progress if the main save becomes unreadable.</p>
            <p>We do not operate a Pocket Workshop server that receives these saves, and the game does not provide account-based cloud synchronization. Device or operating-system backup and restore features may handle app data separately.</p>
          </Section>
          <Section title="Advertising and information processed by Google">
            <p>Pocket Workshop integrates Google AdMob and Google’s User Messaging Platform for advertising and privacy choices. Ad formats include optional rewarded ads for extra coins, hints, or a temporary decoration preview; banners in the town and shop after the introductory repairs; and occasional interstitial ads between eligible repairs. Development and closed-test builds use Google test ad units.</p>
            <p>The Google Mobile Ads SDK collects and shares information for ad delivery, advertising measurement and analytics, diagnostics, and fraud prevention. Depending on SDK configuration, your device, and your choices, this includes:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>IP address, which may be used to estimate approximate location.</li>
              <li>Device and account identifiers, such as an advertising ID or app set ID where available.</li>
              <li>App and advertising interactions, including taps and video views.</li>
              <li>Diagnostic and performance information, such as crash reports and app launch time.</li>
            </ul>
            <p>Consent-related information is also processed to obtain and apply advertising privacy choices. Google may process this information on servers outside your country. Test ads and non-personalized ads do not mean that no technical information is processed.</p>
            <p>Read <a className={linkClass} href="https://policies.google.com/privacy">Google’s Privacy Policy</a>, <a className={linkClass} href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use its services</a>, and <a className={linkClass} href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Google Mobile Ads data disclosures</a> for further details.</p>
          </Section>
          <Section title="Your advertising choices">
            <p>The game requests updated consent information at startup and presents a consent form when required by Google’s consent platform. Advertising initializes only after the platform reports that consent has been obtained or is not required.</p>
            <p>When available for your region, open Settings → Advertising privacy choices to review or change your choices. Your device’s Android privacy settings may also let you manage or delete its advertising ID. Available controls depend on your Android version and region. Declining personalized advertising may still allow ads that process technical information for delivery, security, and fraud prevention.</p>
            <p>Rewarded ads are optional. You can play the puzzles offline without receiving online ad rewards.</p>
          </Section>
          <Section title="Gameplay analytics and local diagnostics">
            <p>The current version does not include Firebase Analytics and does not send gameplay analytics to a developer-operated analytics service. Debug builds may write local diagnostic messages about gameplay and ad callbacks. This is separate from data processed by Google’s advertising SDK.</p>
          </Section>
          <Section title="Information you send when contacting us">
            <p>If you email us, we receive your email address and any name, message, screenshots, or other details you choose to send. We use that information to respond, investigate problems, and handle privacy requests. Our email provider processes messages as part of delivering and storing email. Please do not send passwords, advertising identifiers, or other sensitive information unless needed to resolve your request.</p>
          </Section>
          <Section title="Sharing and service providers">
            <p>We do not upload local game saves to our own server or sell those saves. Google processes advertising information as described above. Email and website hosting providers may process information needed to deliver their services. Visiting this policy page also sends ordinary connection information, such as an IP address, to the website host.</p>
            <p>Information received through support may be disclosed where reasonably necessary to comply with applicable law, respond to valid legal requests, protect people, or investigate abuse. This policy does not describe third-party advertising collection as an absence of data sharing.</p>
          </Section>
          <Section title="Retention and deletion">
            <p>Local progress and its backup remain in the app’s storage until removed. To erase them, use Android Settings → Apps → Pocket Workshop → Storage → Clear storage (wording varies by device). Uninstalling normally removes local app data, although device backups may allow it to be restored. Manage any operating-system backups separately. Clearing storage also removes your local progress and earned items; there is no developer account from which to recover them.</p>
            <p>Clearing app storage does not delete information already processed by Google. Google’s retention and deletion practices are explained in its privacy policy and privacy controls. We cannot access or erase Google’s advertising records merely from your local game save.</p>
            <p>Support correspondence is kept for as long as needed to address the inquiry and meet applicable legal or security obligations. You can request deletion of correspondence by emailing us; information may need to be retained where required by law.</p>
          </Section>
          <Section title="Children and privacy rights">
            <p>Pocket Workshop is intended for adult players and is not directed to children. We do not knowingly request personal information from children. If you believe a child has sent us personal information, contact us so we can investigate and take appropriate action.</p>
            <p>Depending on where you live, you may have rights to access, correct, delete, or restrict processing of personal information, object to processing, withdraw consent, or complain to a data protection authority. Contact us about information we hold. For information processed by Google, consult Google’s privacy controls and request channels. Withdrawing consent does not change the lawfulness of earlier processing.</p>
          </Section>
          <Section title="Security and policy changes">
            <p>We use the app’s local storage and the protections provided by Android and our service providers. No device, network, or storage system can guarantee absolute security. We may update this policy when the game or its data practices change; the date at the top identifies the latest update.</p>
          </Section>
          <Section title="Contact">
            <p>Developer and privacy contact: <strong className="text-white">Suraj Guvaju</strong>.</p>
            <p>Email: <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Include “Pocket Workshop privacy” in the subject so we can identify your request.</p>
          </Section>
        </div>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-4"><h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>{children}</section>;
}
