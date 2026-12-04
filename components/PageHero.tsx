import Image from "next/image";

/**
 * The opening of an inner page: one job-site photo, full bleed, under the
 * night wash, with the page's name in the home page's hour stamp.
 */
export default function PageHero({
  image,
  alt,
  stamp,
  label,
  title,
  lede,
  children,
  compact,
}: {
  image: string;
  alt: string;
  stamp: string;
  label: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="pg-shell">
      <section
        id="top"
        className="pg-hero tone-dark"
        data-compact={compact || undefined}
        data-hour="7"
        data-tone="dark"
        data-bg="#0a1424"
        data-cover="true"
      >
        <div className="pg-hero-media">
          <Image src={image} alt={alt} fill priority sizes="100vw" />
        </div>
        <div className="wrap pg-hero-inner">
          <p className="stamp" data-hero-in>
            <b>{stamp}</b> {label}
          </p>
          <h1 className="display pg-hero-title" data-hero-title>
            {title}
          </h1>
          {(lede || children) && (
            <div className="pg-hero-base">
              {lede && (
                <p className="lede" data-hero-in>
                  {lede}
                </p>
              )}
              {children && (
                <div className="pg-hero-actions" data-hero-in>
                  {children}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
