import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] xl:hidden">
      <div className="grid grid-cols-2 gap-3">
        <Button href={site.phoneHref} variant="navy" className="px-3 text-sm">
          Anrufen
        </Button>
        <Button href={site.whatsappUrl} className="px-3 text-sm">
          WhatsApp
        </Button>
      </div>
    </div>
  );
}
