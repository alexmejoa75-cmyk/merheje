import SocialIcon from './SocialIcon';
import { waLink } from '@/lib/site';

/** Solo se muestra si hay un número de WhatsApp comercial cargado en src/data/seed.ts (settings.whatsapp). */
export default function WhatsAppFloat({ number }: { number: string }) {
  if (!number) return null;
  return (
    <a
      href={waLink(number, 'Hola Merheje, quisiera hacer una consulta comercial.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp (abre en una pestaña nueva)"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_15px_35px_-12px_rgba(0,0,0,.45)] transition-transform hover:scale-105"
    >
      <SocialIcon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
