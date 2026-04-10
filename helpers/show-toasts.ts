import { toast } from "sonner";

type ToastVariant = "success" | "error" | "info" | "warning" | "loading";

export function showToast({
  title,
  message,
  variant = "info", // fallback to info if no variant passed
}: {
  title?: string;
  message: string;
  variant?: ToastVariant;
}) {
  switch (variant) {
    case "success":
      toast.success(message, { description: title });
      break;
    case "error":
      toast.error(message, { description: title });
      break;
    case "warning":
      toast.warning(message, { description: title });
      break;
    case "loading":
      toast.loading(message, { description: title });
      break;
    case "info":
    default:
      toast.info(message, { description: title });
      break;
  }
}
