export const userQueries = {
  getUserProfile: {
    key: "get-user",
    endpoint: "/users/profile",
  },
  updateUser: {
    key: "update-user",
    endpoint: "/users/:id",
  },
  deleteUser: {
    key: "delete-user",
    endpoint: "/users/:id",
  },
  verifyUserEmail: {
    key: "verify-user",
    endpoint: "users/send-email-otp/:email",
  },
  sendUserPhoneOtp: {
    key: "verify-user",
    endpoint: "users/send-phone-otp/:phone",
  },
  verifyUserPhoneOtp: {
    key: "verify-user",
    endpoint: "/verify-phone-otp",
  },
  verifyUserEmailOtp: {
    key: "verify-user",
    endpoint: "/verify-email-otp",
  },
  sendPhoneOtp: {
    key: "send-phone-otp",
    endpoint: "/send-phone-otp",
  },
  sendEmailOtp: {
    key: "send-email-otp",
    endpoint: "/send-email-otp",
  },
};
