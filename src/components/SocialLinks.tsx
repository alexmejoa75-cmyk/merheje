import SocialIcon, { SOCIAL_LABEL } from './SocialIcon';
import type { Socials } from '@/data/types';

export default function SocialLinks({ socials, owner, className = '' }: { socials: Socials; owner: string; className?: string }) {
  const entries = Object.entries(socials).filter(([, url]) => !!url) as [string, string][];
  if (!entries.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {entries.map(([k, url]) => (
        <li key={k}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${SOCIAL_LABEL[k] ?? k} de ${owner} (abre en una pestaña nueva)`} className="grid h-10 w-10 place-items-center rounded-full border border-current/20 transition-colors hover:bg-current/10">
            <SocialIcon name={k} />
          </a>
        </li>
      ))}
    </ul>
  );
}
