/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn, toggleSlugOrURI } from "@/lib/utils";
import { MapPin } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Badge } from "../ui/badge";
import Link from "next/link";
import { Separator } from "../ui/separator";
import { excludedFields } from "@/constants/excluded-fields";
import { AdLocation, ProductExtraFields } from "@/interfaces/ad";
import { StartChat } from "@/helpers/start-chat";
import { useRouter } from "nextjs-toploader/app";
import { ChatParticipant } from "@/types/chat";
import { LiveAD } from "@/types/ad";
import { toast } from "sonner";
import { ConnectionButtons } from "@/app/categories/[...categories]/components/horizontal-list-connections";
import { useUserSessionStore } from "@/store/user-session";

interface HorizontalProductCardProps {
  title: string;
  className?: string;
  imageClassName?: string;
  width?: number;
  height?: number;
  price: number;
  connectionTypes: ("chat" | "call" | "whatsapp")[] | undefined | string[];
  images: string | string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  extraFields: ProductExtraFields;
  location: AdLocation;
  onClick?: () => void;
  ref?: React.Ref<HTMLDivElement>;
  redirectUrl: string;
  owner: {
    email: string;
    _id: string;

    firstName: string;
    phoneNo: string;
    lastName: string;
    image?: string;
  };
  adID: string;
  adDetails: LiveAD | null;
  userName: string;
}

const HorizontalProductCard: React.FC<HorizontalProductCardProps> = ({
  images,
  title,
  userName,
  className = "",
  imageClassName = "",
  width = 250,
  height = 250,
  onClick,
  price,
  extraFields,
  connectionTypes,
  location,
  ref,
  redirectUrl,
  adDetails,
  owner,
}) => {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const filteredData = Object.entries(extraFields).filter(
    ([key]) => !excludedFields.includes(key)
  );
  const router = useRouter();

  const displayData = filteredData.slice(0, 4);

  async function CreateChat() {
    if (!user?._id) return;
    if (owner.email === user?.email) return router.push(`/chat`);

    if (user.name === null || user.email === null) {
      toast.error("You need to update your profile to start a chat.");
      return router.push("/settings/profile");
    }
    const participantsDetails: ChatParticipant[] = [
      {
        name: user?.name || "",
        userId: user?._id,
        image: user?.image || null,
        type: "buyer",
      },
      {
        name: userName,
        userId: owner._id,
        image: owner.image || null,
        type: "seller",
      },
    ];
    const chatId = await StartChat(
      participantsDetails,
      adDetails,
      owner?._id,
      user?._id,
      accessToken as string,
      user?.image as string
    );

    if (chatId.isExistingChat) return router.push(`/chat?chatId=${chatId.id}`);

    toast.success("Chat created successfully");
    return router.push(`/chat?chatId=${chatId.id}`);
  }
  return (
    <Link href={redirectUrl} className="">
      <div
        ref={ref}
        onClick={onClick}
        className={cn(
          "w-full hover:shadow-md transition-all cursor-pointer items-center sm:items-start justify-center flex-col sm:flex-row flex sm:justify-start p-2 pb-0 rounded-md gap-gutter-default relative",
          className
        )}
      >
        <div className="bg-[#F5F5F5] rounded-xl size-[250px] flex items-center justify-center ">
          <Image
            src={typeof images === "string" ? images : images?.[0]}
            alt={title}
            width={width}
            height={height}
            className={cn("rounded-md object-contain", imageClassName)}
          />
        </div>
        <div className="font-roboto font-normal w-full space-y-space-4 py-space-3">
          <div className="space-y-2">
            <h1 className="font-bold text-h2 truncate">AED {price}</h1>

            <h1 className="font-normal text-h2 truncate capitalize">{title}</h1>
          </div>
          <div className="flex gap-4 flex-wrap">
            {displayData.map(([key, value], index) => (
              <div
                key={index}
                className="max-w-[170px]  truncate w-full px-space-4 py-space-3 text-left rounded-md bg-[#F5F5F5]"
              >
                <h3 className="text-h2 text-left capitalize">
                  {toggleSlugOrURI(key)}
                </h3>
                <h1 className="font-semibold text-h2 truncate">
                  {Array.isArray(value)
                    ? (value as string[]).join(", ") // Explicitly type as string[]
                    : typeof value === "boolean"
                      ? value
                        ? "Yes"
                        : "No"
                      : (value as string | number)}{" "}
                  {/* Explicitly type as string or number */}
                </h1>
              </div>
            ))}
          </div>
          <div className="flex gap-4 flex-wrap">
            <ConnectionButtons
              adDetails={adDetails}
              userName={userName}
              connectionTypes={connectionTypes}
              owner={owner}
              CreateChat={CreateChat}
            />
          </div>
          {location && (
            <p className="flex items-center gap-1 leading-5 text-xs text-secondary-20">
              <MapPin size={15} /> {location?.area}, {location?.state},{" "}
              {location?.country}
            </p>
          )}
        </div>

        <div className="absolute right-2 top-2 flex flex-col gap-3">
          {extraFields.is_Featured && (
            <Badge className="bg-[#E55355] text-[10px] tracking-widest w-fit bg-featured border-0 h-[24px]">
              Featured
            </Badge>
          )}
        </div>
      </div>
      <Separator className="my-[24px]" />
    </Link>
  );
};

export default HorizontalProductCard;
