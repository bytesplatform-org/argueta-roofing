import { cacheLife } from "next/cache";
import { business, services } from "@/lib/content";

async function currentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="seam" style={{ borderColor: "var(--line-dark)" }} />
        <div className="footer-grid">
          <div style={{ display: "grid", gap: 20, alignContent: "start", maxWidth: 380 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-light.png" alt="Argueta Roofing" width={170} height={39} style={{ width: 170, height: "auto" }} />
            <p>
              A roofing and demolition crew based in East Hartford, Connecticut. Flat and low-slope roof installs, repairs,
              tear-offs, demolition, and asbestos removal across Connecticut and the rest of New England.
            </p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`/services/${s.slug}`}>{s.title}</a>
                </li>
              ))}
              <li>
                <a href="/locations">Locations</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
              <li>
                <a href="/about">About</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={business.phoneHref}>{business.phone}</a>
              </li>
              <li>
                {/* Google Translate rewrites the address itself in Spanish */}
                <a className="notranslate" translate="no" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </li>
              <li>English · Español</li>
            </ul>
          </div>
          <div>
            <h3>Hours</h3>
            <ul>
              <li>Monday – Saturday</li>
              <li>7:00 AM – 7:00 PM</li>
              <li>Sunday closed</li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {await currentYear()} Argueta Roofing · Licensed and insured</span>
          <span>Roofing · Demolition · Asbestos removal · East Hartford, CT</span>
        </div>
      </div>
    </footer>
  );
}
