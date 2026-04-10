export interface RatingPayload {
  rating: number;
  reviewerId: string;
  reviewObject: "User" | "Ads";
  reviewObjectId: string;
  tag: string;
  review: string;
  language: string;
}

export interface RatingResponse {
  statusCode: number;
  timestamp: string; // ISO string
  data: Review[];
}

export interface Review {
  _id: string;
  rating: number;
  review: string;
  reviewerId: string;
  reviewObject: string; // e.g. "User"
  reviewObjectId: string;
  language: string; // e.g. "en"
  tag: string; // e.g. "Fast Response"
  reviewerName: string;
  reviewerEmail: string;
  reviewerPhoneNumber: string;
  reviewerImage: string; // URL
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}
