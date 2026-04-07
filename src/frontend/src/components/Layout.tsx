import type { ReactNode } from "react";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer id="contact" className="bg-card border-t border-border">
        {/* Gold ornament */}
        <div className="ornament-line" />

        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-2xl text-gold tracking-wide">
                Non-VEG Dawat
              </h3>
              <p className="font-body text-sm tracking-widest uppercase text-muted-foreground">
                Taste the Royal Non-Veg Experience
              </p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2">
                Serving royal non-vegetarian cuisine crafted with authentic
                spices, premium ingredients, and generations of culinary
                tradition.
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              <h4 className="font-body text-xs tracking-[0.3em] uppercase text-gold/70">
                Quick Links
              </h4>
              <nav className="flex flex-col gap-3">
                {["Home", "Menu", "Contact"].map((label) => (
                  <a
                    key={label}
                    href={`#${label.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(`#${label.toLowerCase()}`)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-body text-sm text-muted-foreground hover:text-gold transition-smooth w-fit"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact & Hours */}
            <div className="flex flex-col gap-4">
              <h4 className="font-body text-xs tracking-[0.3em] uppercase text-gold/70">
                Visit Us
              </h4>
              <address className="not-italic flex flex-col gap-2">
                <p className="font-body text-sm text-muted-foreground">
                  Non-VEG Dawat Restaurant
                </p>
                <p className="font-body text-sm text-muted-foreground">
                  Main Market, City Centre
                </p>
                <p className="font-body text-sm text-gold mt-2">
                  Open Daily · 11:00 AM – 11:00 PM
                </p>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="font-body text-sm text-muted-foreground hover:text-gold transition-smooth mt-1"
                >
                  📞 Call for Reservations
                </a>
              </address>
            </div>
          </div>

          {/* Divider */}
          <div className="ornament-line my-10" />

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
            <p className="font-body text-xs text-muted-foreground tracking-wider">
              © {year} Non-VEG Dawat Restaurant. All rights reserved.
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold/70 hover:text-gold transition-smooth"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
