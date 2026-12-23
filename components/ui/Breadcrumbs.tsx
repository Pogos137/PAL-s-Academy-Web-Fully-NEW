import Link from "next/link";

/** The trail above a page's heading. The last item is the current page. */
export default function Breadcrumbs({ trail, className }: { trail: { name: string; path: string }[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center text-base text-ink-600">
        {trail.map((t, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={t.path} className="flex items-center">
              {last ? (
                <span aria-current="page">{t.name}</span>
              ) : (
                <>
                  <Link href={t.path} className="py-1 underline decoration-ink-300 underline-offset-4 hover:text-clay-700 hover:decoration-clay-600">
                    {t.name}
                  </Link>
                  <span aria-hidden="true" className="px-2">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
