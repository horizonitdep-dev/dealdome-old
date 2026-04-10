"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader, Trash, User } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatTimestamp } from "@/lib/utils";
import {} from "@/types/user";
import { toast } from "sonner";
import ProfileSkeleton from "@/components/skeletons/settings/profile-skeleton";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { uploadFileToFirebase } from "@/helpers/upload-image-firebase";
import { VerificationTooltip } from "@/components/common/verification-tooltip";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userQueries } from "@/react-queries/user";
import {
  deleteUser,
  updateUser,
  verifyUserEmail,
  sendUserPhoneOtp,
} from "@/app/api/user";
import { UpdateUserPayload } from "@/interfaces/user";
import ErrorMessage from "@/components/error-message";
import { useUserProfile } from "@/contexts/profile-wrapper";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { useUserSessionStore } from "@/store/user-session";
import { OTPDialog } from "@/app/(auth)/_components/otp-dialgog";
import { removeCookies } from "@/actions/cookies.action";
import { useRouter } from "nextjs-toploader/app";

const formSchema = z.object({
  displayName: z
    .string()
    .min(2, "Display name must be at least 2 characters")
    .max(50, "Display name must be less than 50 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(
      /^\+971(?:50|51|52|54|55|56|58|4\d)\d{7}$/,
      "Invalid phone number (valid UAE format: +971XXXXXXXXX)"
    ),
});
type FormData = z.infer<typeof formSchema>;

export default function SettingsProfilePage() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const imageRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [verificationType, setVerificationType] = useState<"phone" | "email">();
  const {
    user,
    clearSession,
    updateUser: updateSessionUser,
  } = useUserSessionStore((s) => s);
  const queryClient = useQueryClient();

  const { userProfile, isLoading: isFetching, error } = useUserProfile();

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "all",
    defaultValues: {
      displayName:
        userProfile?.data.user?.firstName +
        " " +
        userProfile?.data.user?.lastName,
      email: userProfile?.data.user?.email,
      phone: userProfile?.data.user?.phoneNo,
    },
  });

  useEffect(() => {
    setValue("displayName", userProfile?.data.user.name as string);
    setValue("email", userProfile?.data.user.email as string);
    setValue("phone", userProfile?.data.user.phoneNo as string);
  }, [userProfile]);

  const onSubmit = async (data: FormData) => {
    let image;
    if (selectedImage) {
      image = await uploadFileToFirebase(
        selectedImage,
        `/avatar/${selectedImage.name}`
      );
    }
    const submitData = {
      image,
      email: data.email,
      name: data.displayName,
      phoneNo: data.phone,
      status: "CREATED",
    };

    await updateUserData(submitData);
  };

  //Mutation to update user profile data
  const { mutateAsync: updateUserData, isPending: isUpdatingUserData } =
    useMutation({
      mutationKey: [userQueries.updateUser.key],
      mutationFn: (data: UpdateUserPayload) =>
        updateUser(user?._id as string, data),
      onSuccess: (newUserData) => {
        queryClient.invalidateQueries({
          queryKey: [userQueries.getUserProfile.key],
        });
        toast.success("Profile updated successfully");
        updateSessionUser({
          image: newUserData.data.user.image,
          name: newUserData.data.user.name,
          phoneNo: newUserData.data.user.phoneNo,
          email: newUserData.data.user.email,
          status: newUserData.data.user.status,
        });
      },
    });

  //Mutation to send otp on phone
  const { mutateAsync: verifyPhone, isPending: isVerifyingPhone } = useMutation(
    {
      mutationKey: [userQueries.sendUserPhoneOtp.key],
      mutationFn: async () => {
        setVerificationType("phone");
        await sendUserPhoneOtp(getValues("phone"));
      },
      onSuccess: () => {
        setOpen(true);
      },
    }
  );

  //Mutation to send otp on email
  const { mutateAsync: verifyEmail, isPending: isVerifyingEmail } = useMutation(
    {
      mutationKey: [userQueries.verifyUserEmail.key],
      mutationFn: async () => {
        setVerificationType("email");
        await verifyUserEmail(getValues("email"));
      },
      onSuccess: () => {
        setOpen(true);
        toast.success("OTP verified successfully");
      },
    }
  );

  //Mutation to delete account
  const { mutateAsync: HandleAccDelete, isPending: isDeletingAcc } =
    useMutation({
      mutationKey: [userQueries.deleteUser.key],
      mutationFn: () => deleteUser(user?._id as string),
      onSuccess: () => {
        toast.success("Account Deleted");
        removeCookies();
        clearSession();
        router.push("/login");
      },
    });

  if (isFetching) {
    return <ProfileSkeleton />;
  }

  if (error) {
    return (
      <ErrorMessage errorTitle="Could not load profile" className="text-5xl" />
    );
  }

  return (
    <main className="flex-1 font-inter">
      <div className="space-y-6">
        <>
          <div>
            <h1 className="text-[20px] sm:text-2xl font-semibold tracking-tight">
              Profile Settings
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground font-inter">
              Manage your profile information and preferences
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                {selectedImage || userProfile?.data?.user.image ? (
                  <div className="relative">
                    <Image
                      src={
                        selectedImage
                          ? URL.createObjectURL(selectedImage) // Convert File to blob URL
                          : user?.image || userProfile?.data?.user.image || "" // Fallback to empty string
                      }
                      alt="profile picture"
                      width={70}
                      height={70}
                      className="rounded-full size-16 border"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-center border w-20 h-20 overflow-hidden bg-muted rounded-full">
                    <User className="w-10 h-10 text-muted-foreground" />
                  </div>
                )}

                <Input
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setSelectedImage(file || null);
                  }}
                  type="file"
                  disabled
                  ref={imageRef}
                  accept="image/*" // Only accept image files
                />

                {/* <Button
                  size="icon"
                  variant="secondary"
                  onClick={() => imageRef.current?.click()}
                  className="absolute bottom-0 right-0 w-7 h-7 rounded-full"
                >
                  <Camera className="w-4 h-4" />
                </Button> */}
              </div>
              <div className="flex-1 relative">
                <div className="flex items-center gap-space-2 w-fit">
                  <h3 className="text-lg font-semibold font-inter capitalize">
                    {userProfile?.data.user?.name}
                  </h3>
                  {userProfile?.data.user.isVerified && (
                    <Image
                      src={
                        "https://upload.wikimedia.org/wikipedia/commons/e/e4/Twitter_Verified_Badge.svg"
                      }
                      alt="Verified Badge"
                      width={20}
                      height={20}
                    />
                  )}
                  {user?.isSeller && <Badge variant={"default"}>Seller</Badge>}
                </div>
                <p className="text-sm text-muted-foreground font-inter">
                  Joined{" "}
                  {formatTimestamp(userProfile?.data?.user.createdAt as string)}
                </p>
              </div>
            </div>
            {!userProfile?.data.user.isVerified && (
              <div className="p-4 space-y-3 bg-primary-10 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      src={
                        "https://upload.wikimedia.org/wikipedia/commons/e/e4/Twitter_Verified_Badge.svg"
                      }
                      alt="Verified Badge"
                      width={20}
                      height={20}
                    />
                    <h3 className="font-semibold font-inter">Get Verified</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Verify your profile to unlock additional features and build
                  trust
                </p>
              </div>
            )}

            <Separator />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    isInvalid={!!errors.displayName}
                    id="displayName"
                    // value={userProfile?.data.user?.name}
                    placeholder="Enter your display name"
                    {...register("displayName")}
                  />
                  {errors.displayName && (
                    <p className="text-sm text-red-500">
                      {errors.displayName.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-2 w-full">
                  <Label className="flex items-center gap-2" htmlFor="email">
                    Email{" "}
                    <VerificationTooltip
                      verified={userProfile?.data.user.emailVerified ?? false}
                    />
                  </Label>
                  <div className="relative w-full flex items-center gap-2">
                    <Input
                      id="email"
                      type="email"
                      className="w-full"
                      // value={userProfile?.data.user?.email}
                      isInvalid={!!errors.email || isVerifyingEmail}
                      placeholder="Enter your email"
                      {...register("email")}
                    />

                    {!userProfile?.data.user.emailVerified && (
                      <Button
                        className="ml-auto text-primary"
                        type="button"
                        size={"lg"}
                        disabled={!!errors.email || isVerifyingEmail}
                        onClick={() => verifyEmail()}
                        variant={"outline"}
                      >
                        Verify
                      </Button>
                    )}
                  </div>
                  <div className="flex w-full justify-between ">
                    {errors.email && (
                      <p className="text-sm text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                    {/* {dirtyFields.email && } */}
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="phone" className="flex items-center gap-0">
                    Phone &nbsp;
                    <VerificationTooltip
                      verified={userProfile?.data.user.phoneVerified ?? false}
                    />
                  </Label>
                  <div className="relative flex items-center w-full gap-2">
                    <Input
                      isInvalid={!!errors.phone}
                      id="phone"
                      type="tel"
                      // value={userProfile?.data.user?.phoneNo}
                      placeholder="Enter your phone number"
                      {...register("phone")}
                    />

                    {!userProfile?.data.user.phoneVerified && (
                      <Button
                        type="button"
                        size={"lg"}
                        variant={"outline"}
                        disabled={!!errors.phone || isVerifyingPhone}
                        onClick={() => verifyPhone()}
                      >
                        Verify
                      </Button>
                    )}
                    {/* <span className="border-r absolute inset-y-0 left-1 flex items-center pr-1 text-xs">
                      +971
                    </span> */}
                  </div>
                  <div className="flex w-full justify-between">
                    {errors.phone && (
                      <p className="text-sm text-red-500">
                        {errors.phone.message}
                      </p>
                    )}
                    {/* {dirtyFields.phone && } */}
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button
                    disabled={isUpdatingUserData}
                    type="submit"
                    className="font-semibold"
                  >
                    {isUpdatingUserData ? (
                      <Loader className="animate-spin" size={18} />
                    ) : (
                      "Save Changes"
                    )}
                  </Button>
                </div>
              </div>
            </form>
            <div className="my-space-8">
              <Separator />
              <div className="flex py-6 items-center justify-between">
                <h2 className="font-bold">Danger Zone</h2>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      size="sm"
                      className="font-semibold bg-destructive/20 text-destructive hover:bg-destructive hover:text-white"
                    >
                      {isDeletingAcc ? (
                        <Loader className="animate-spin" size={18} />
                      ) : (
                        <>
                          <Trash size={18} className="mr-2" />
                          Delete my account
                        </>
                      )}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        delete your account and remove all of your data from our
                        servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel disabled={isDeletingAcc}>
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        className="bg-destructive text-white hover:bg-destructive/90"
                        onClick={() => HandleAccDelete()}
                        disabled={isDeletingAcc}
                      >
                        {isDeletingAcc ? (
                          <Loader className="animate-spin" size={18} />
                        ) : (
                          "Yes, delete"
                        )}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>
        </>
        <OTPDialog
          verificationType={verificationType}
          email={getValues("email")}
          onVerificationSuccess={() => {
            toast.success(
              verificationType === "email"
                ? "Email verified"
                : "Phone number verified"
            );
            setOpen(false);
            queryClient.invalidateQueries({
              queryKey: [userQueries.getUserProfile.key],
            });
          }}
          onResendOTP={() =>
            verificationType === "email" ? verifyEmail() : verifyPhone()
          }
          phone={getValues("phone")}
          countryCode="+971"
          open={open}
          onOpenChange={setOpen}
        />
      </div>
    </main>
  );
}
