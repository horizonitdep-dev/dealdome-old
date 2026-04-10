export const addressQueries = {
  getAddresses: {
    Key: "get-addresses",
    endpoint: `/address`,
  },
  getMyAddresses: {
    Key: "get-my-addresses",
    endpoint: `/address/my`,
  },
  getUserAddresses: {
    Key: "get-user-addresses",
    endpoint: `/address/user/:id`,
  },
  getAddressById: {
    Key: "get-address-by-id",
    endpoint: `/address/:id`,
  },
  createAddress: {
    Key: "create-address",
    endpoint: `/address`,
  },
  updateAddress: {
    Key: "update-address",
    endpoint: `/address/:id`,
  },
  deleteAddress: {
    Key: "delete-address",
    endpoint: `/address/:id`,
  },
};
