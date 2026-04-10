export const SendNotification = async (
  title: string,
  message: string,
  accessToken: string,
  id: string,
  link?: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chatDetails?: any
) => {
  const getUserById = async () => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/users/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    const data = await response.json();
    return data.data.user;
  };

  const user = await getUserById();

  if (user && user.deviceKey) {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/notifications`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          token: user.deviceKey,
          title: title,
          message: message,
          data: {
            key: "value",
            type: "chat",
            adId: chatDetails?.adId,
            adTitle: chatDetails?.adTitle,
            buyerId: chatDetails?.buyerId,
            sellerId: chatDetails?.sellerId,
            buyerName: chatDetails?.buyerName,
            userType: chatDetails?.userType,
            chatType: chatDetails?.chatType,
          },
          type: "chat",
        }),
      }
    );
    const data = await response.json();
    return data;
  }
};
