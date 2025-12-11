import { WrapData, MonthlyStat, TopReel } from "@/types";

export function processInstagramData(username: string, items: any[]): WrapData {
  // Filter for posts from 2025
  const posts2025 = items.filter((item) => {
    if (!item.timestamp) return false;
    const date = new Date(item.timestamp);
    return date.getFullYear() === 2025;
  });

  // Extract Profile Info (assuming first item or available in all)
  // Fallback to username if no profile data found
  const profilePic = items[0]?.owner?.profilePicUrl || items[0]?.displayUrl || "";
  const totalPosts = posts2025.length;
  
  let totalLikes = 0;
  let totalComments = 0;
  const monthCounts: Record<string, { likes: number; comments: number; count: number }> = {};
  const dayCounts: Record<string, number> = {};
  const fanInteractions: Record<string, number> = {};

  posts2025.forEach((post) => {
    const likes = post.likesCount || 0;
    const comments = post.commentsCount || 0;
    totalLikes += likes;
    totalComments += comments;

    // Monthly Stats
    const date = new Date(post.timestamp);
    const month = date.toLocaleString("default", { month: "short" });
    if (!monthCounts[month]) monthCounts[month] = { likes: 0, comments: 0, count: 0 };
    monthCounts[month].likes += likes;
    monthCounts[month].comments += comments;
    monthCounts[month].count += 1;

    // Daily Stats
    const day = date.toLocaleString("default", { weekday: "long" });
    dayCounts[day] = (dayCounts[day] || 0) + 1;

    // Fans (Top Commenters/Likers - simplified as we might not get individual liker names from basic scrape)
    // If scraper provides 'latestComments', use that for fans.
    if (post.latestComments) {
      post.latestComments.forEach((c: any) => {
        const owner = c.ownerUsername;
        if (owner) fanInteractions[owner] = (fanInteractions[owner] || 0) + 1;
      });
    }
  });

  const engScore = totalPosts > 0 ? (totalLikes + totalComments) / totalPosts : 0;

  // Monthly Chart Data
  const monthlyStats: MonthlyStat[] = Object.entries(monthCounts).map(([month, data]) => ({
    month,
    engagement: data.likes + data.comments, // Simplified engagement
  }));

  // Sort months? (Optional, chart handles order if we fix labels, but better to sort by calendar)
  const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  monthlyStats.sort((a, b) => monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month));

  // Top Fans
  const topFans = Object.entries(fanInteractions)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([user]) => user);

  // Top Viral Reels (assuming video posts or just top posts)
  const topReels: TopReel[] = posts2025
    .sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0)) // Sort by views if available
    .slice(0, 5)
    .map((post) => ({
      thumbnail: post.displayUrl,
      views: post.viewsCount || post.videoViewCount || 0,
      likes: post.likesCount || 0,
      viralScore: (post.viewsCount || 0) * 0.7 + (post.likesCount || 0) * 0.3,
    }));

  // Personality
  const hourCounts: Record<number, number> = {};
  posts2025.forEach(p => {
    const h = new Date(p.timestamp).getHours();
    hourCounts[h] = (hourCounts[h] || 0) + 1;
  });
  
  let personality = "The Consistent Creator";
  // Add logic... 

  const favoriteDay = Object.keys(dayCounts).reduce((a, b) => dayCounts[a] > dayCounts[b] ? a : b, "Sunday");

  return {
    profilePic,
    username,
    totalPosts,
    totalLikes,
    totalComments,
    engScore,
    tagline: personality,
    monthlyStats,
    topFans,
    topReels,
    postingPersonality: personality, // simplified reuse
    favoriteDay,
    compliment: "You made 2025 look easy.",
  };
}
