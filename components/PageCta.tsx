import { business } from "@/lib/content";
import { ArrowRight } from "./icons";

/** The last sheet on an inner page: the ask, the number, the way to the form. */
export default function PageCta({
  title,
  body,
  button = "Get a free estimate",
}: {
  title: string;
  body: string;
  button?: string;
}) {
  return (
    <div className="pg-shell">
      <section className="pg-sheet pg-cta tone-dark" data-hour="19" data-tone="dark" data-bg="#151a2a">
        <div className="wrap pg-cta-inner">
          <p className="stamp">
            <b>19:00</b> Free estimate
          </p>
          <h2 className="h2 pg-cta-title" data-raise>
            {title}
          </h2>
          <div className="pg-cta-base" data-rise>
            <p className="lede muted">{body}</p>
            <div className="pg-cta-actions">
              <a className="btn btn-primary" href="/#estimate">
                {button} <ArrowRight />
              </a>
              <a className="btn btn-ghost" href={business.phoneHref}>
                Call {business.phone}
              </a>
            </div>
            <p className="mono pg-cta-note">
              {business.hours} · English · Español
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
