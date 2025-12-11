export interface MonthlyStat {
  month: string;
  engagement: number;
}

export interface TopReel {
  thumbnail: string;
  views: number;
  likes: number;
  viralScore: number;
}

export interface WrapData {
  profilePic: string;
  username: string;
  totalPosts: number;
  totalLikes: number;
  totalComments: number;
  engScore: number;
  tagline: string;
  monthlyStats: MonthlyStat[];
  topFans: string[];
  topReels: TopReel[];
  postingPersonality: string;
  favoriteDay: string;
  compliment: string;
}
