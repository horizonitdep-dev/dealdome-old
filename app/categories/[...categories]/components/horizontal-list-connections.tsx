import { useRouter } from "nextjs-toploader/app";
import { JSX, useTransition } from "react";
import { MessageCircle, PhoneCall, Loader } from "lucide-react";
import { cn } from "@/lib/utils";
import { LiveAD } from "@/types/ad";
import { Button } from "@/components/ui/button";
import { useUserSessionStore } from "@/store/user-session";

type ConnectionType = "chat" | "call" | "whatsapp";

interface ConnectionButtonsProps {
  connectionTypes?: ("chat" | "call" | "whatsapp")[] | undefined | string[];

  owner: {
    email: string;
    phoneNo: string;
  };
  userName: string;
  adDetails: LiveAD | null;
  CreateChat: () => Promise<void>;
}

export const ConnectionButtons: React.FC<ConnectionButtonsProps> = ({
  connectionTypes = [],
  owner,
  CreateChat,
}) => {
  const { user } = useUserSessionStore((s) => s);

  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChatClick = () => {
    startTransition(() => {
      CreateChat();
    });
  };

  const handleCallClick = () => {
    if (owner.email !== user?.email) {
      window.open(`tel:${owner.phoneNo}`, "_blank");
    } else {
      router.push(`/settings/profile`);
    }
  };

  const handleWhatsappClick = () => {
    const phone = owner.phoneNo.replace(/[^+\d]/g, ""); // keep + and digits only
    const whatsappNumber = phone.replace(/^(\+)/, "");
    window.open(`https://wa.me/${whatsappNumber}`, "_blank");
  };

  const connectionConfig: Record<
    ConnectionType,
    { onClick: () => void; icon: JSX.Element; className: string }
  > = {
    chat: {
      onClick: handleChatClick,
      icon: <MessageCircle size={18} />,
      className:
        "hover:text-white flex bg-primary-10 shadow-none text-primary font-semibold capitalize",
    },
    call: {
      onClick: handleCallClick,
      icon: <PhoneCall size={18} />,
      className: "bg-primary text-white flex font-semibold capitalize",
    },
    whatsapp: {
      onClick: handleWhatsappClick,
      icon: <MessageCircle size={18} />, // Consider replacing with WhatsApp icon if available
      className: "bg-green-600 text-white flex font-semibold capitalize",
    },
  };

  return (
    <>
      {connectionTypes.map((type) => {
        const connectionType = type as ConnectionType;
        const config = connectionConfig[connectionType];

        if (!config) return null;

        return (
          <Button
            key={connectionType}
            onClick={config.onClick}
            className={cn(config.className)}
            disabled={
              isPending &&
              (connectionType === "chat" || connectionType === "whatsapp")
            }
          >
            {isPending &&
            (connectionType === "chat" || connectionType === "whatsapp") ? (
              <Loader size={18} className="animate-spin" />
            ) : (
              config.icon
            )}
            <span className="ml-2 capitalize">{connectionType}</span>
          </Button>
        );
      })}
    </>
  );
};
