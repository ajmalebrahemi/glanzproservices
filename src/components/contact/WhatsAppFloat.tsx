import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function WhatsAppFloat() {
  return (
    <div className="hidden xl:contents">
      <Button
        href={site.whatsappUrl}
        className="fixed right-4 bottom-6 z-30 px-4 text-sm"
      >
        WhatsApp
      </Button>
    </div>
  );
}
