import { useEffect, useState } from "react";
import { Download, Loader2, Shield } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent } from "@/lib/analytics";

/** localStorage key: once someone has given their email, don't ask again. */
export const DOWNLOAD_UNLOCK_KEY = "change180-free-downloads-unlocked";

// eslint-disable-next-line react-refresh/only-export-components
export function hasUnlockedDownloads(): boolean {
  try {
    return localStorage.getItem(DOWNLOAD_UNLOCK_KEY) === "true";
  } catch {
    return false;
  }
}

function rememberUnlock() {
  try {
    localStorage.setItem(DOWNLOAD_UNLOCK_KEY, "true");
  } catch {
    // storage blocked: they'll just be asked again next time
  }
}

const copy = {
  en: {
    title: "Get your free download",
    description: "Enter your name and email to get your free download. Myra may follow up with more resources like this one.",
    firstName: "First name",
    email: "Email address",
    submit: "Get my free download",
    submitting: "Sending…",
    privacy: "We respect your privacy and will never spam you.",
    invalid: "Please enter your first name and a valid email address.",
    error: "Something went wrong. Please try again.",
    readyTitle: "Your download is ready",
    readyDescription: "Thank you! Tap below to open it.",
    open: "Open download",
  },
  es: {
    title: "Obtén tu descarga gratuita",
    description: "Ingresa tu nombre y correo para obtener tu descarga gratuita. Myra podría escribirte con más recursos como este.",
    firstName: "Nombre",
    email: "Correo electrónico",
    submit: "Obtener mi descarga gratis",
    submitting: "Enviando…",
    privacy: "Respetamos tu privacidad y nunca te enviaremos spam.",
    invalid: "Por favor ingresa tu nombre y un correo electrónico válido.",
    error: "Algo salió mal. Por favor, inténtalo de nuevo.",
    readyTitle: "Tu descarga está lista",
    readyDescription: "¡Gracias! Toca abajo para abrirla.",
    open: "Abrir descarga",
  },
};

interface DownloadGateDialogProps {
  /** The resource being unlocked, or null when the dialog is closed. */
  resource: { id: string; title: string; type: string; url: string } | null;
  onClose: () => void;
  onUnlocked: () => void;
}

/**
 * Asks for a name and email before a free download. On success it shows a
 * normal link to the file (a real click, so pop-up blockers don't interfere).
 */
const DownloadGateDialog = ({ resource, onClose, onUnlocked }: DownloadGateDialogProps) => {
  const { language } = useLanguage();
  const t = copy[language];

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  // Reset when a different resource is opened. Keyed on the id, not the
  // object, because the parent builds a new object on every render.
  const resourceId = resource?.id ?? null;
  useEffect(() => {
    if (resourceId) {
      setStatus("idle");
      setError(null);
    }
  }, [resourceId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resource) return;

    const name = firstName.trim();
    const mail = email.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      setError(t.invalid);
      return;
    }

    setStatus("sending");
    setError(null);
    try {
      const response = await fetch("/api/download-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: name, email: mail, resourceId: resource.id, language }),
      });
      if (!response.ok) throw new Error(`Download lead request failed: ${response.status}`);

      rememberUnlock();
      trackEvent("generate_lead", { lead_source: "resource_download", resource_id: resource.id, language });
      setStatus("done");
      onUnlocked();
    } catch (err) {
      if (import.meta.env.DEV) console.error("Download lead error:", err);
      setError(t.error);
      setStatus("idle");
    }
  };

  const handleOpen = () => {
    if (!resource) return;
    trackEvent("resource_download", { resource_id: resource.id, resource_type: resource.type, language });
    onClose();
  };

  return (
    <Dialog open={resource !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        {status === "done" && resource ? (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">{t.readyTitle}</DialogTitle>
              <DialogDescription>{t.readyDescription}</DialogDescription>
            </DialogHeader>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpen}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-3 font-medium transition-colors"
            >
              <Download className="w-4 h-4" />
              {t.open}
            </a>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">{t.title}</DialogTitle>
              <DialogDescription>
                {resource?.title ? <strong className="text-foreground">{resource.title}. </strong> : null}
                {t.description}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-2">
                <Label htmlFor="gate-first-name">{t.firstName}</Label>
                <Input
                  id="gate-first-name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  autoComplete="given-name"
                  disabled={status === "sending"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gate-email">{t.email}</Label>
                <Input
                  id="gate-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  disabled={status === "sending"}
                />
              </div>
              {error && (
                <p role="alert" className="text-red-600 text-sm">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-70 text-primary-foreground rounded-full px-6 py-3 font-medium transition-colors"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t.submitting}
                  </>
                ) : (
                  t.submit
                )}
              </button>
              <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Shield className="w-3.5 h-3.5" />
                {t.privacy}
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DownloadGateDialog;
