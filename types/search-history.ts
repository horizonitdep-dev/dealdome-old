type SavedSearch = {
  _id: string;
  userId: string;
  searchTerm: string;
  timestamp: string; // ISO format timestamp
  createdAt: string; // ISO format timestamp
  updatedAt: string; // ISO format timestamp
  __v: number; // Version key (Mongoose)
};

export type ApiResponse = {
  statusCode: number;
  timestamp: string; // ISO format timestamp
  data: SavedSearch[];
};
