require("dotenv").config();
const { ApifyClient } = require("apify-client");

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

async function testActor() {
  const input = {
    username: ["https://www.instagram.com/reel/DEtIt6Jp3A9/"],
    includeTranscript: true,
    resultsLimit: 1,
  };

  try {
    const run = await client.actor("apify/instagram-reel-scraper").call(input);
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    console.log("Success! Items:", items.length);
    if (items.length > 0) {
      console.log("Keys:", Object.keys(items[0]).join(", "));
      console.log(
        "videoTranscript exists?",
        !!items[0].videoTranscript || !!items[0].transcript,
      );
      if (items[0].videoTranscript || items[0].transcript) {
        console.log(
          "Transcript preview:",
          String(items[0].videoTranscript || items[0].transcript).substring(
            0,
            100,
          ),
        );
      }
    }
  } catch (err) {
    console.error("Error:", err);
  }
}
testActor();
