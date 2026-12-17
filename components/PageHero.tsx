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
  es,
  lede,
  children,
  compact,
}: {
  image: string;
  alt: string;
  stamp: string;
  label: string;
  title: string;
  /** the Spanish name, set after the title; dropped once the page itself is in Spanish */
  es?: string;
  lede?: string;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  const length = title.length + (es ? es.length + 3 : 0);
  const size = length > 44 ? "s" : length > 22 ? "m" : undefined;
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
          <h1 className="display pg-hero-title" data-size={size} data-hero-title>
            {title}
            {es && (
              <span className="pg-hero-es notranslate" translate="no" lang="es">
                {" / "}
                <span>{es}</span>
              </span>
            )}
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
