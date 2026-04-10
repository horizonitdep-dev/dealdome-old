import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Home, Calendar, FileEdit, Trash, Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Address } from "@/interfaces/address";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAddress } from "@/app/api/address";
import { addressQueries } from "@/react-queries/address";
import { cn } from "@/lib/utils";

export default function AddressCard({ address }: { address: Address }) {
  // Default data in case props aren't provided
  const queryClient = useQueryClient();
  // Format date for better readability
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const { mutateAsync, isPending: isDeleting } = useMutation({
    mutationKey: [addressQueries.deleteAddress.Key],
    mutationFn: () => deleteAddress(address._id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: [addressQueries.getUserAddresses.Key],
      }),
  });

  return (
    <Card className="w-full shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold">
              Delivery Address
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              ID: {address._id.substring(0, 8)}...
            </CardDescription>
          </div>
          <div className=" flex items-center gap-gutter-condensed">
            {address.addressType === "primary" ? (
              <Badge className="bg-primary hover:bg-primary/90">Primary</Badge>
            ) : (
              <Badge className="bg-primary-10 text-primary font-bold">
                Secondary
              </Badge>
            )}
            <Link
              href={`/settings/address/new?addressId=${address._id}`}
              className="hover:text-primary"
            >
              <FileEdit size={18} />
            </Link>

            {isDeleting ? (
              <Loader size={18} className="animate-spin" />
            ) : (
              <Trash
                color="red"
                size={18}
                onClick={() => mutateAsync()}
                className={cn("hover:text-destructive cursor-pointer")}
              />
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/images%2F3d-top-view-a-map-with-destination-location-vector-35653489.jpg?alt=media&token=67a2f6ba-c2f1-493f-a00a-2851892da008"
              alt="dummy map"
              width={100}
              height={100}
              objectFit="cover"
            />
            {/* <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" /> */}
            <div className="space-y-1">
              <p className="font-medium">{address.street}</p>
              <p className="text-sm text-muted-foreground">
                {address.area}, {address.city}
              </p>
              <p className="text-sm text-muted-foreground">
                {address.emirate}, {address.country}
              </p>
              <p className="text-sm text-muted-foreground">
                ZIP: {address.zipCode}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Home className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground capitalize">
              {address.addressType} Address
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Added on {formatDate(address.createdAt)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
