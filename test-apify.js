require("dotenv").config();
const { ApifyClient } = require("apify-client");

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

async function testActor() {
  const input = {
    // try directUrls with a post url
    directUrls: ["https://www.instagram.com/reel/DEtIt6Jp3A9/"], // Just a fake or arbitrary reel URL
    // Maybe try a real public one if needed, but let's test if it returns error about directUrls
    includeTranscript: true,
  };

  try {
    const run = await client.actor("apify/instagram-reel-scraper").call(input);
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    console.log("Success! Items:", items.length);
    if (items.length > 0) {
      console.log(
        "Has transcript?",
        !!items[0].videoTranscript ||
          !!items[0].transcript ||
          !!items[0].video_url,
      );
      console.log("Keys:", Object.keys(items[0]).join(", "));
      if (items[0].videoTranscript) {
        console.log("Transcript length:", items[0].videoTranscript.length);
      }
    }
  } catch (err) {
    console.error("Error:", err);
  }
}
testActor();
