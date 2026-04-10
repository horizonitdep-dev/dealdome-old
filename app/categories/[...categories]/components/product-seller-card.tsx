/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useTransition } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  Info,
  Loader,
  MessageCircleMore,
  Phone,
  Star,
} from "lucide-react";
import Image from "next/image";
import Image_logo from "@/public/Group.svg";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { StartChat } from "@/helpers/start-chat";
import { LiveAD } from "@/types/ad";
import { ChatParticipant } from "@/types/chat";
import { useRouter } from "nextjs-toploader/app";
import ProductOwnerDialog from "./product-owner-info";
import RatingDialog from "./rating-dialog";
import { useQuery } from "@tanstack/react-query";
import { ratingQueries } from "@/react-queries/rating";
import { getAverage } from "@/app/api/ratings";
import { Skeleton } from "@/components/ui/skeleton";
import { useUserSessionStore } from "@/store/user-session";
import { FaWhatsapp } from "react-icons/fa";

const ProductSellerCard = ({
  isVerified,
  joinedOn,
  userName,
  connectionTypes,
  owner,
  adDetails,
  memberSince,
}: {
  adDetails: LiveAD | null;

  isVerified: boolean;
  joinedOn: string;
  userName: string;
  memberSince: string;
  owner: any;
  connectionTypes: string[];
}) => {
  console.log("connectionTypes: ", connectionTypes);
  const { user, accessToken } = useUserSessionStore((s) => s);

  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  async function CreateChat() {
    if (!user?._id) {
      toast.error("You need to be logged in to start a chat.");
      return router.push("/login");
    }
    if (owner.email === user?.email) return router.push(`/chat`);

    if (user.name === null || user.email === null) {
      toast.error("You need to update your profile to start a chat.");
      return router.push("/settings/profile");
    }

    const participantsDetails: ChatParticipant[] = [
      {
        name: user?.name || "",
        userId: user?._id as string,
        image: user?.image || null,
        type: "buyer",
      },
      {
        name: userName,
        userId: owner._id,
        image: owner.image,
        type: "seller",
      },
    ];
    const chatId = await StartChat(
      participantsDetails,
      adDetails,
      owner._id,
      user?._id as string,
      accessToken as string,
      user?.image as string
    );

    if (chatId.isExistingChat) return router.push(`/chat?chatId=${chatId.id}`);

    toast.success("Chat created successfully");
    return router.push(`/chat?chatId=${chatId.id}`);
  }

  const { data: average, isFetching } = useQuery({
    queryKey: [ratingQueries.getAverage.endpoint, owner._id],
    queryFn: () => getAverage("User", owner._id),
    enabled: !!owner._id,
  });
  return (
    <Card className="w-full sm:w-[335px] h-fit border-0 shadow-md ml-auto p-space-4">
      <CardHeader className="p-0">
        <CardTitle className="sr-only">Card Title</CardTitle>
        {isVerified && (
          <Badge className="max-w-[120px] flex gap-1 bg-verified-user text-black rounded-sm">
            <Check size={15} />
            Verified User
          </Badge>
        )}

        <h2 className="text-h3 font-semibold italic">
          <span className="font-normal not-italic">Joined on: </span>
          {joinedOn}
        </h2>
      </CardHeader>
      <CardContent className="p-0 flex gap-space-4 py-space-4">
        <Image src={Image_logo} alt="Image Logo" />
        <div>
          <div className="flex font-sf-pro truncate text-lg w-full font-bold tracking-wider">
            <h2 className="w-fit max-w-[55%] truncate">
              {userName}
              {owner.email === user?.email && "(You)"}
            </h2>
            <RatingDialog owner={owner} average={average}>
              <Badge
                variant={"outline"}
                className="cursor-pointer hover:bg-primary-10 p-0 h-7 w-14 flex justify-center gap-1"
              >
                <Star strokeOpacity={0} className="fill-yellow-500" size={18} />{" "}
                {isFetching ? (
                  <Skeleton className="w-4 h-5" />
                ) : average ? (
                  average.toFixed(1)
                ) : (
                  "NA"
                )}
              </Badge>
            </RatingDialog>
          </div>
          <p>{memberSince}</p>
        </div>
      </CardContent>
      {owner.email !== user?.email && (
        <CardFooter className="p-0 py-space-4">
          <div className="w-full space-y-space-3">
            {connectionTypes.includes("call") && (
              <Button
                className="w-full rounded-sm text-h2 font-medium text-white tracking-wide"
                onClick={() =>
                  owner.email !== user?.email
                    ? window.open(`tel:${owner.phone}`)
                    : router.push(`/settings/profile`)
                }
              >
                <Phone />
                {owner.email !== user?.email
                  ? "Direct Call to Seller"
                  : "Edit Phone Number"}
              </Button>
            )}

            {connectionTypes.includes("whatsapp") &&
              owner.email !== user?.email &&
              owner.phoneNo && (
                <Button
                  className="w-full rounded-sm text-h2 font-medium text-white tracking-wide bg-green-600 hover:bg-green-700"
                  onClick={() => window.open(`https://wa.me/${owner.phoneNo}`)}
                >
                  <FaWhatsapp />
                  Message on Whatsapp
                </Button>
              )}
            {connectionTypes.includes("chat") && (
              // <Link href={`/chat?sellerId=${ownerId}&adId=${adID}`}>
              <Button
                onClick={() => startTransition(CreateChat)}
                variant="outline"
                className=" w-full rounded-sm text-h2 font-medium text-primary border-primary tracking-wide hover:text-white hover:bg-primary"
              >
                {isPending ? (
                  <Loader className="animate-spin" />
                ) : (
                  <MessageCircleMore />
                )}
                {!isPending && owner.email !== user?.email
                  ? "Chat With Seller"
                  : "View Chats"}
              </Button>
              // </Link>
            )}
            <ProductOwnerDialog
              userData={owner}
              trigger={
                <Button
                  variant={"tertiary"}
                  className="w-full hover:bg-primary hover:text-white text-primary border-primary"
                >
                  <Info />
                  About Seller
                </Button>
              }
            />
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default ProductSellerCard;
