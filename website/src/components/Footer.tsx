import Link from "@/components/Link";
import { Video, Send, Camera } from "lucide-react";
import settings from "@content/settings.json";

// Every public page is reachable from here or the navbar.
const columns = [
  {
    heading: "Exam Guides",
    links: [
      { href: "/lower-pcs", label: "Lower PCS & RO/ARO Course" },
      { href: "/ukpsc-lower-pcs-2026", label: "UKPSC Lower PCS 2026" },
      { href: "/ukpsc-ro-aro", label: "UKPSC RO/ARO" },
      { href: "/ukpsc-tri", label: "UKPSC TRI" },
      { href: "/uksssc", label: "UKSSSC Group C" },
      { href: "/ukpsc-previous-year-papers", label: "Previous Year Papers" },
      { href: "/uttarakhand-gk-quiz", label: "Free Uttarakhand GK Quiz" },
      { href: "/bhanu-joshi", label: "Bhanu Joshi, UKPSC Rank 9" },
    ],
  },
  {
    heading: "Courses & Books",
    links: [
      { href: "/courses", label: "All Courses" },
      { href: "/test-series", label: "Test Series" },
      { href: "/courses/crash-course", label: "Crash Course" },
      { href: "/courses/prelims-mentorship", label: "Mentorship" },
      { href: "/buy-book?lang=en", label: "Book — English Edition" },
      { href: "/buy-book?lang=hi", label: "Book — Hindi Edition" },
      { href: "/buy-ebooks", label: "E-Books" },
    ],
  },
  {
    heading: "Free Resources",
    links: [
      { href: "/free-content", label: "Free Video Lectures" },
      { href: "/current-affairs", label: "Daily Current Affairs & MCQ" },
      { href: "/pyq-tracker", label: "PYQ Tracker" },
      { href: "/articles", label: "Articles" },
    ],
  },
  {
    heading: "Help",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact Us" },
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/refund-policy", label: "Refund Policy" },
      { href: "/delete-account", label: "Delete Account" },
    ],
  },
];

const OFFICIAL_SOURCES = [
  { label: "UKPSC (psc.uk.gov.in)", href: "https://psc.uk.gov.in" },
  { label: "UKSSSC (sssc.uk.gov.in)", href: "https://sssc.uk.gov.in" },
  { label: "Government of Uttarakhand (uk.gov.in)", href: "https://uk.gov.in" },
];

export default function Footer() {
  const { footer, social } = settings;

  return (
    <footer className="theme-dark border-t border-graphite-800 bg-graphite-950 text-graphite-300">
      <div className="container-custom mx-auto section-padding pb-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-5">
          {/* Brand + connect */}
          <div className="col-span-2 sm:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-badge-160.webp" alt="" width={40} height={40} className="h-10 w-10" />
              <span className="font-display text-xl font-bold text-white">
                {settings.brandName1} <span className="text-saffron-400">{settings.brandName2}</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-graphite-300">{footer.aboutText}</p>
            <p className="mt-3 text-xs leading-relaxed text-graphite-400">
              {footer.exams.map((exam) => exam.name).join(" · ")}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-graphite-800 transition-colors hover:bg-graphite-700 hover:text-saffron-300"
                aria-label="YouTube"
              >
                <Video className="h-5 w-5" />
              </a>
              <a
                href={social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-graphite-800 transition-colors hover:bg-graphite-700 hover:text-saffron-300"
                aria-label="Telegram"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-graphite-800 transition-colors hover:bg-graphite-700 hover:text-saffron-300"
                aria-label="Instagram"
              >
                <Camera className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-graphite-300">Email: {footer.email}</p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 font-display font-semibold text-white">{col.heading}</h4>
              <ul className="space-y-0.5 text-sm sm:space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    {/* Phones: taller rows so a thumb hits the right link. */}
                    <Link href={link.href} className="inline-block py-2 transition-colors hover:text-saffron-400 sm:py-0">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Required by Google Play (Misleading Claims policy): not a government body + official sources. */}
        <div className="mt-10 rounded-xl border border-graphite-800 bg-graphite-900/60 p-4 text-xs leading-relaxed text-graphite-300">
          <p>
            <span className="font-semibold text-white">Disclaimer:</span> UKPSC Decoded is an independent education platform. It is
            not affiliated with, endorsed by or representing the Uttarakhand Public Service Commission (UKPSC), the Uttarakhand
            Subordinate Service Selection Commission (UKSSSC), the Government of Uttarakhand or any government body.
          </p>
          <p className="mt-2">
            Official sources for exam notices, syllabus and results:{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.href}>
                {i > 0 && " · "}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-saffron-300 underline hover:text-saffron-200">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        </div>

        <div className="mt-6 border-t border-graphite-800 pt-8 text-center text-sm text-graphite-400">
          <p>
            &copy; {new Date().getFullYear()} {settings.brandName1} {settings.brandName2}. Owned and operated by Varun Joshi.
          </p>
        </div>
      </div>
    </footer>
  );
}
