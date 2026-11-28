import type { Metadata } from "next";
import Link from "next/link";
import { alternatesFor } from "@/lib/i18n/routes";

export const privacyPolicyMetadataEn: Metadata = {
  title: "Privacy Policy",
  alternates: alternatesFor("en", "/privacy-policy"),
};

export default function PrivacyPolicyEn() {
  return (
    <main id="main-content" className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-4xl font-extrabold">Privacy Policy</h1>
      <p className="mt-2 text-sm text-chalkboard/50">Last updated: November 28, 2026</p>

      <div className="mt-8 space-y-6 text-chalkboard/80 leading-relaxed">
        <section>
          <h2 className="font-display font-bold text-xl">Overview</h2>
          <p className="mt-2">
            AlphaBes (&quot;we,&quot; &quot;us&quot;) provides alphabet, phonics, and reading
            lessons, worksheets, and games for children ages 3-8. This policy explains what
            information we collect, how we use it, and the choices you have. AlphaBes accounts are
            created and managed by a parent, guardian, or teacher — never directly by a child.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Information we collect</h2>
          <p className="mt-2">
            <strong>Account information.</strong> When a parent, guardian, or teacher creates an
            account, we collect an email address, a name, and a securely hashed password (handled
            through NextAuth). We never store your plain-text password.
          </p>
          <p className="mt-2">
            <strong>Child profile information.</strong> A child profile stores only a first name
            and an age range — never a photo, address, phone number, school, or any other contact
            information for the child. Lesson and worksheet progress is linked to the child profile
            so a parent can see it on their dashboard.
          </p>
          <p className="mt-2">
            <strong>Subscription and billing information.</strong> If you subscribe to AlphaBes
            Pro, you pay through PayPal, which processes the payment under its own{" "}
            <a href="https://www.paypal.com/myaccount/privacy/privacyhub" className="font-bold text-crayon-blue">
              privacy statement
            </a>
            . We never receive or store your card or bank details. From PayPal we keep only what
            we need to run your subscription: its PayPal identifier, your plan, its status, and the
            dates of the last payment, the next renewal and any cancellation, plus a record of
            PayPal&apos;s notifications about it (an identifier, its type and when it arrived). We
            use them to give you Pro, show your subscription on your dashboard, and handle
            cancellations and refunds.
          </p>
          <p className="mt-2">
            <strong>Technical information.</strong> Our servers and hosting provider automatically
            log standard technical data such as IP address and request timing, used for security,
            abuse prevention (for example, rate-limiting login and signup attempts), and diagnosing
            problems.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">How we use your information</h2>
          <p className="mt-2">
            We use the information above to: create and authenticate your account; operate the
            lessons, worksheets, and games you and your child use; show progress on the parent
            dashboard; process and manage subscriptions; keep the service secure and prevent abuse;
            and communicate with you about your account (for example, billing or security notices).
          </p>
          <p className="mt-2">
            We also show advertising from Google AdSense on some content pages, using limited,
            non-account browsing information, as described in the Cookies section below. AlphaBes
            Pro subscribers who are logged in see no ads.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Cookies and similar technologies</h2>
          <p className="mt-2">
            <strong>Essential cookies.</strong> We use a session cookie to keep you securely logged
            in. This is required for the site to function and cannot be turned off.
          </p>
          <p className="mt-2">
            <strong>Analytics cookies.</strong> With your consent, we may use analytics tools (such
            as Google Analytics) to understand how the site is used so we can improve lessons and
            fix problems. These only load after consent, in line with applicable rules such as the
            UK&apos;s PECR. In the European Economic Area, the UK and Switzerland you give or refuse
            that consent in Google&apos;s consent message (see below); elsewhere, in our own cookie
            banner.
          </p>
          <p className="mt-2">
            <strong>Advertising.</strong> We show ads from Google AdSense on some content pages for
            parents (letter, number and worksheet pages, the story list and our articles), never
            in games, quizzes, the story reader, tracing or account pages. Because AlphaBes is
            directed at children, every ad request is tagged for child treatment with Google&apos;s
            &quot;tag for age treatment&quot;. Google then turns off interest-based (personalized)
            ads and remarketing for these requests, so the ads you see are non-personalized and
            not based on tracking your or your child&apos;s activity. Google may still use cookies
            or similar technologies for purposes such as frequency capping, ad measurement and
            fraud prevention. Learn more about how Google uses information from sites that use its
            services at{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              className="font-bold text-crayon-blue"
            >
              policies.google.com/technologies/partner-sites
            </a>
            . Logged-in AlphaBes Pro subscribers see no ads, and the AdSense code is not loaded for
            them.
          </p>
          <p className="mt-2">
            <strong>Consent in the EEA, the UK and Switzerland.</strong> Visitors there are asked
            for consent through Google&apos;s consent message (a certified consent management
            platform, part of Google&apos;s Privacy &amp; messaging tools), which covers advertising
            and analytics cookies. You can change your choice at any time with the &quot;Manage
            cookie preferences&quot; button on our{" "}
            <Link href="/cookies" className="font-bold text-crayon-blue">
              Cookie Policy
            </Link>{" "}
            page.
          </p>
          <p className="mt-2">
            See our{" "}
            <Link href="/cookies" className="font-bold text-crayon-blue">
              Cookie Policy
            </Link>{" "}
            for more detail, and use your browser settings to control or delete cookies at any
            time.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Third-party services we use</h2>
          <p className="mt-2">
            We rely on the following categories of service providers, each governed by its own
            privacy policy:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              <strong>Database hosting</strong> — our Postgres database, where account, child
              profile, and progress data is stored.
            </li>
            <li>
              <strong>Site hosting and infrastructure</strong> — Cloudflare, which serves the website
              and processes requests to it.
            </li>
            <li>
              <strong>Authentication</strong> — NextAuth, used to manage secure login sessions.
            </li>
            <li>
              <strong>Payments</strong> — PayPal (see &quot;Subscription and billing
              information&quot; above), used only for parents/guardians who subscribe to AlphaBes
              Pro.
            </li>
            <li>
              <strong>Email delivery</strong> — Resend, which sends our emails: a welcome email when
              a Pro subscription starts, renewal reminders to yearly subscribers, and the messages you send through our contact page, which
              reach us by email so we can reply.
            </li>
            <li>
              <strong>Advertising</strong> — Google AdSense, with every ad request tagged for child
              treatment (non-personalized ads only), and never shown to logged-in Pro subscribers.
            </li>
            <li>
              <strong>Consent management</strong> — Google&apos;s consent message (Privacy &amp;
              messaging), for visitors in the EEA, the UK and Switzerland.
            </li>
            <li>
              <strong>Analytics</strong> — an analytics provider such as Google Analytics, only if
              and when you consent to analytics cookies.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Children&apos;s privacy (COPPA)</h2>
          <p className="mt-2">
            AlphaBes is directed in part at children under 13, so we take extra care with
            children&apos;s information under the US Children&apos;s Online Privacy Protection Act
            (COPPA) and similar laws elsewhere.
          </p>
          <p className="mt-2">
            An AlphaBes account can only be created by a parent, guardian, or teacher, who confirms
            they are an adult when signing up — a child cannot create their own account. Creating a
            child profile within a parent&apos;s account is how we obtain the parent&apos;s consent
            for a child to use the service.
          </p>
          <p className="mt-2">
            We collect only a first name and age range for a child profile — never an email
            address, precise location, photo, or any other contact information directly from a
            child. We do not knowingly collect personal information directly from children, and we
            do not allow children to create accounts, communicate with other users, or make
            purchases.
          </p>
          <p className="mt-2">
            A parent or guardian may review, correct, or request deletion of their child&apos;s
            profile information at any time — see &quot;Your rights&quot; below.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Data retention</h2>
          <p className="mt-2">
            We keep account and child profile information for as long as your account is active,
            so lessons and progress stay available to you. If you delete your account, we delete or
            anonymize your account and child profile data within a reasonable period, except where
            we must keep limited records to comply with legal, tax, or security obligations (for
            example, basic billing records).
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Your rights</h2>
          <p className="mt-2">
            Depending on where you live, you may have rights to access, correct, export, or delete
            your personal information, and your child&apos;s profile information, and to withdraw
            consent for optional cookies (such as analytics or advertising) at any time. You can:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Review and update your account details from your account settings.</li>
            <li>Request a copy of your data, or deletion of your account and child profiles, by contacting us (below).</li>
            <li>Manage or withdraw cookie consent through your browser settings and with the &quot;Manage cookie preferences&quot; button on our Cookie Policy page, which reopens Google&apos;s consent message in the EEA, the UK and Switzerland, or our own cookie banner elsewhere.</li>
          </ul>
          <p className="mt-2">
            We will respond to verified requests within a reasonable timeframe.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Data security</h2>
          <p className="mt-2">
            We use industry-standard measures to protect your information, including encrypted
            connections and secure password hashing. No method of storage or transmission is
            perfectly secure, but we work to protect your information appropriately for the type of
            data we hold.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Changes to this policy</h2>
          <p className="mt-2">
            We may update this policy as AlphaBes changes. We&apos;ll update the
            &quot;Last updated&quot; date above when we do, and encourage you to review this page
            periodically.
          </p>
        </section>

        <section>
          <h2 className="font-display font-bold text-xl">Contact us</h2>
          <p className="mt-2">
            Questions about this policy, or requests about your data, can be sent through our{" "}
            <Link href="/contact" className="font-bold text-crayon-blue">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>

      <p className="mt-10 text-sm text-chalkboard/50 border-t border-chalkboard/10 pt-4">
        Placeholder policy — because AlphaBes is directed at children and processes payments,
        this page should be reviewed by a lawyer familiar with COPPA (US), PIPEDA (Canada), and
        UK GDPR/ICO children&apos;s code requirements, as well as Google AdSense&apos;s
        child-directed content policies, before launch.
      </p>
    </main>
  );
}
