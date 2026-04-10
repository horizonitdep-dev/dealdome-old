export interface FavouriteItem {
  _id: string;
  itemId: string;
  itemType: string;
  createdAt: string;
  updatedAt: string;
  ads: {
    _id: string;
    title: string;
    description: string;
    price: number;
    images: string[];
    category: {
      name: string;
    };
    brand: {
      name: string;
      logo: string;
    };
  };
}

export interface FavouriteApiResponse {
  statusCode: number;
  timestamp: string;
  data: FavouriteItem[];
}
