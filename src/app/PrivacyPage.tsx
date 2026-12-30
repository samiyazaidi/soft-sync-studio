import { useEffect, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { portfolio } from "../data/portfolio";
import { emailAddress, emailHref } from "../data/links";

// Last reviewed date. Update it whenever this notice changes.
const LAST_UPDATED = "29 December 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border/80 pt-6">
      <h2 className="font-display text-2xl leading-tight text-text-primary sm:text-[28px]">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-text-secondary">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = `Privacy notice · ${portfolio.name}`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, []);

  const mail = (
    <a href={emailHref} className="font-semibold text-text-primary underline underline-offset-2">
      {emailAddress}
    </a>
  );

  return (
    <main id="main" className="min-h-screen bg-primary text-text-primary">
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
        <Link
          to="/"
          className="inline-flex min-h-10 items-center gap-2 text-sm text-text-secondary transition hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-strong"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to {portfolio.name}
        </Link>

        <header className="mt-6">
          <p className="mb-2 text-[10px] font-semibold tracking-[0.22em] text-accent-strong uppercase">Privacy</p>
          <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">Privacy notice</h1>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            Last updated: {LAST_UPDATED}. In short: we only collect what you choose to send us, we use it only to reply to
            you, and we never sell it or use it for marketing.
          </p>
        </header>

        <div className="mt-8 space-y-8">
          <Section title="Who we are">
            <p>
              {portfolio.name} is a small web and mobile design and development studio based in India. For anything about
              your data, email us at {mail}.
            </p>
          </Section>

          <Section title="What we collect">
            <p>We only collect information when you choose to contact us through the form:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>your name, email address and phone number</li>
              <li>what you write in your message, or the meeting times you choose</li>
              <li>
                when you request a meeting, your device’s time zone setting (for example “Europe/London”), so we can
                convert your chosen times correctly
              </li>
            </ul>
            <p>
              We do <strong className="text-text-primary">not</strong> ask for or read your location, and we don’t use
              cookies, analytics, advertising trackers or social media pixels.
            </p>
          </Section>

          <Section title="Why we use it">
            <p>
              Only to reply to your enquiry, arrange a call, and prepare a quote you asked for. This is necessary to take
              the steps you requested before any agreement, and it is in our legitimate interest to answer the people who
              contact us. We never use your details for newsletters or marketing, and we never sell or rent them.
            </p>
          </Section>

          <Section title="Who else handles it">
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong className="text-text-primary">EmailJS</strong> delivers the form to our inbox. Your form details pass
                through their servers, which may be outside your country.
              </li>
              <li>
                <strong className="text-text-primary">Google (Gmail)</strong> stores the emails we receive and send.
              </li>
              <li>
                <strong className="text-text-primary">GitHub Pages</strong> hosts this website and, like any web host, may
                keep basic technical logs such as IP addresses for security.
              </li>
              <li>
                <strong className="text-text-primary">thum.io</strong> provides some project preview images, so your browser
                connects to their servers when those images load.
              </li>
            </ul>
          </Section>

          <Section title="How long we keep it">
            <p>
              If we don’t end up working together, we delete your enquiry within 12 months. If we do, we keep project
              emails for as long as needed for the project and any legal or tax requirements.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              Wherever you live, you can ask us to show you, correct or delete the information we hold about you, or tell us
              to stop using it. Just email {mail} and we’ll respond within 30 days. 
            </p>
          </Section>

          <Section title="Stored on your device">
            <p>
              The site saves one small note in your browser for the current visit only (session storage), so the welcome
              animation doesn’t replay on every page. It contains no personal information and is cleared when you close the
              tab.
            </p>
          </Section>

          <Section title="Children">
            <p>This website is meant for businesses and adults. We don’t knowingly collect information from children.</p>
          </Section>

          <Section title="Changes">
            <p>If we change this notice, we’ll update the date at the top of this page.</p>
          </Section>
        </div>
      </div>
    </main>
  );
}
