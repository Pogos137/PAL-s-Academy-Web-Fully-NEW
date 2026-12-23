import { renderParagraph } from "@/components/ui/InlineLinks";
import PhoneLink from "@/components/ui/PhoneLink";
import { EMAIL, EMAIL_HREF } from "@/lib/site";

export type LegalSection = { h: string; p?: string[]; list?: string[] };

/** Shared by the privacy policy and the terms, so they always look the same. */
export default function LegalPage({
  title,
  intro,
  effective,
  sections
}: {
  title: string;
  intro: string;
  /** The day this version came into force. */
  effective: { iso: string; label: string };
  sections: LegalSection[];
}) {
  return (
    <div className="wrap pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <h1 className="h1">{title}</h1>
      <p className="lead mt-5 max-w-2xl text-ink-600">{intro}</p>
      <p className="mt-4 text-ink-700">
        Effective <time dateTime={effective.iso}>{effective.label}</time>
      </p>

      <div className="prose-pals mt-14">
        {sections.map((s, i) => (
          <section key={s.h} className="prose-pals">
            <h2 className={i === 0 ? "!mt-0" : undefined}>
              {i + 1}. {s.h}
            </h2>
            {s.p?.map((para) => <p key={para}>{renderParagraph(para)}</p>)}
            {s.list && (
              <ul>
                {s.list.map((li) => (
                  <li key={li}>{renderParagraph(li)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <h2>Questions</h2>
        <p>
          Email{" "}
          <a href={EMAIL_HREF} className="link break-words">
            {EMAIL}
          </a>{" "}
          or call <PhoneLink className="link whitespace-nowrap" />.
        </p>
      </div>
    </div>
  );
}
