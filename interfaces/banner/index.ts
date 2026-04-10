export interface Banner {
  _id: string;
  title: string;
  content: string;
  image: string;
  location: string;
  isActive: boolean;
  blurDataUrl?: string;
  callToAction?: string;
}

export interface BannerApiResponse {
  statusCode: number;
  timestamp: string; // ISO date string
  data: {
    banners: Banner[];
    total: number;
  };
}
