export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  avatarUrl: string;
  verifiedTakeaway: boolean;
  dishOrdered: string;
}
