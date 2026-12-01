import Link from "next/link";
import type { AppDictionary, AppLocale } from "@/lib/i18n";
import { withLocalePath } from "@/lib/i18n";

type PortfolioBackLinkProps = {
  dictionary: AppDictionary;
  locale: AppLocale;
};

export function PortfolioBackLink({ dictionary, locale }: PortfolioBackLinkProps) {
  return (
    <Link href={withLocalePath(locale, "/portfolios")} className="inline-flex text-sm font-semibold text-[color:var(--accent-strong)] hover:text-[color:var(--ink)]">
      {dictionary.portfolioDetail.backToPortfolios}
    </Link>
  );
}