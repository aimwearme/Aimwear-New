import React from "react";
import Link from "next/link";

export interface LinkGroup {
  title: string;
  links: readonly { label: string; href: string }[];
}

export function InternalLinkHub({ groups }: { groups: readonly LinkGroup[] }) {
  const nonEmpty = groups.filter((g) => g.links.length > 0);
  if (nonEmpty.length === 0) return null;

  return (
    <section className="border-t border-black/10 pt-12 mt-14">
      <h2 className="font-display text-base sm:text-lg uppercase tracking-[0.06em] text-black mb-8">
        Explore AIMWEAR Ecosystem
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {nonEmpty.map((group) => (
          <div key={group.title}>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-black/60 mb-3">
              {group.title}
            </h3>
            <ul className="space-y-2">
              {group.links.slice(0, 24).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs sm:text-[13px] text-black/85 hover:text-black underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
