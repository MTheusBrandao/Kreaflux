import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => {
  return (
    <a
      href="https://wa.me/5561998935322"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[hsl(142,70%,45%)] text-white shadow-cta hover:scale-110 hover:bg-[hsl(142,70%,40%)] transition-all duration-300"
    >
      <MessageCircle className="h-7 w-7" fill="white" />
      <span className="sr-only">Falar no WhatsApp</span>
    </a>
  );
};

export default WhatsAppFloat;
