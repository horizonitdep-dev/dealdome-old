export interface SavedSearch {
  _id: string;
  userId: string;
  searchTerm: string;
  timestamp: string;
  createdAt: string;
  updatedAt: string;
}

export interface SavedSearchApiResponse {
  statusCode: number;
  timestamp: string;
  data: SavedSearch[];
}
