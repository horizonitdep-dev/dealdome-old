import { AD } from "../ad";

export interface Interest {
  _id: string;
  ads: AD;
  itemId: string;
  userId: string;
  category: string;
  itemType: string;
  status: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface InterestsApiResponse {
  statusCode: number;
  timestamp: string;
  data: Interest[];
}

export interface InterestPayload {
  userId: string;
  itemId: string;
  itemType: string;
  category: string;
}
