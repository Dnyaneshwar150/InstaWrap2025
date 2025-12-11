import { ApifyClient } from "apify-client";

export async function fetchInstagramData(username: string) {
  const client = new ApifyClient({
    token: process.env.APIFY_TOKEN,
  });

  try {
    const run = await client.actor("apify/instagram-scraper").call({
      usernames: [username],
      resultsLimit: 50,
      includeComments: true,
    });

    // Fetch results from the run's default dataset
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    return items;
  } catch (error) {
    console.error("Apify fetch failed:", error);
    throw error;
  }
}
