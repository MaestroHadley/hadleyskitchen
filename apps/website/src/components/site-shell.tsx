"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/content/site";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {pathname === "/" && (
        <div className="merch-banner">
          <p>
            Our merch shop is open!{" "}
            <a href={siteContent.site.merchUrl}>Shop Hadley&apos;s Kitchen merch</a>
          </p>
        </div>
      )}
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="site-brand" href="/">
            <span className="site-brand__mark" aria-hidden="true">
              <Image src="/images/hk-logo.png" alt="" width={1200} height={1200} />
            </span>
            <span className="site-brand__name">{siteContent.site.name}</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {siteContent.navItems.map((item) => {
              const isActive =
                !item.href.includes("#") && pathname.startsWith(item.href);
              const isOrder = item.href === "/order";

              return (
                <Link
                  key={item.href}
                  className={[
                    "site-nav__link",
                    isActive ? "is-active" : "",
                    isOrder ? "site-nav__link--cta" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <a className="site-nav__link site-nav__link--merch" href={siteContent.site.merchUrl}>
              Merch
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div>
            <p className="site-footer__brand">{siteContent.site.name}</p>
            <p className="site-footer__text">{siteContent.site.description}</p>
          </div>

          <div className="site-footer__links">
            <Link href="/cottage-disclosure">Cottage Disclosure</Link>
            <a href={siteContent.site.orderUrl}>Order Inquiry</a>
            <a href={`mailto:${siteContent.site.email}`}>{siteContent.site.email}</a>
            <p>527 N Garden Way Eugene, OR.</p>
          </div>
        </div>

        <div className="site-footer__bar">
          <div className="site-footer__disclosure">
            <p>
              <strong>{siteContent.disclosure.title}:</strong>
            </p>
            <p>{siteContent.disclosure.body}</p>
            <p>{siteContent.disclosure.storage}</p>
            <p>{siteContent.disclosure.pets}</p>
          </div>
          <p>
            © {new Date().getFullYear()} Hadley LLC. Hearthworks is a product of Hadley
            LLC, doing business as Hadley&apos;s Kitchen.
          </p>
        </div>
      </footer>
    </div>
  );
}
