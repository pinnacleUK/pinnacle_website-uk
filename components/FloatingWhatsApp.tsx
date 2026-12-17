import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="animate-float fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_14px_30px_-8px_rgb(0_0_0/0.5)] sm:right-6 sm:bottom-6 sm:size-[66px]"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
