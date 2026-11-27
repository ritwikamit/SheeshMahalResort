import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from './Navigation.tsx';

export interface InternalLinkItem {
  label: string;
  page: PageRoute;
  href?: string;
}

interface InternalLinkBarProps {
  heading?: string;
  links: InternalLinkItem[];
  onNavigatePage?: (page: PageRoute) => void;
  onOpenInquiry?: () => void;
}

export const InternalLinkBar: React.FC<InternalLinkBarProps> = ({
  heading = 'Explore Related Wedding Services',
  links,
  onNavigatePage,
  onOpenInquiry,
}) => {
  return (
    <nav
      aria-label={heading}
      className="mt-12 sm:mt-16 p-5 sm:p-6 clay-card border border-white/80 flex flex-wrap items-center justify-between gap-4"
    >
      <span className="text-xs font-black uppercase tracking-[0.2em] text-[#1D261E]">
        {heading}
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        {links.map((item) => {
          const targetHref = item.href || (item.page === 'home' ? '/' : `/${item.page}`);
          return (
            <a
              key={item.label}
              href={targetHref}
              onClick={(e) => {
                if (onNavigatePage && !item.href?.includes('#')) {
                  e.preventDefault();
                  onNavigatePage(item.page);
                }
              }}
              className="clay-pill px-4 py-2 text-[11px] font-black uppercase tracking-wider text-[#1D261E] hover:text-[#9A4D00] transition-colors inline-flex items-center gap-1.5"
            >
              <span>{item.label}</span>
              <ArrowRight size={12} className="text-[#9A4D00]" />
            </a>
          );
        })}
        {onOpenInquiry && (
          <button
            type="button"
            onClick={onOpenInquiry}
            className="clay-btn-gold px-4 py-2 text-[11px] font-black uppercase tracking-wider text-[#1D261E] cursor-pointer"
          >
            Check Dates
          </button>
        )}
      </div>
    </nav>
  );
};
