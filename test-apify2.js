require("dotenv").config();
const { ApifyClient } = require("apify-client");

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

async function testActor() {
  const input = {
    directUrls: ["https://www.instagram.com/reel/DEtIt6Jp3A9/"],
    resultsType: "details", // or just omit resultsType to get the post details
  };

  try {
    const run = await client
      .actor("apify/instagram-hashtag-scraper")
      .call(input);
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    console.log("Success! Items:", items.length);
    if (items.length > 0) {
      console.log("Keys:", Object.keys(items[0]).join(", "));
      console.log("videoTranscript exists?", !!items[0].videoTranscript);
      console.log("transcript exists?", !!items[0].transcript);
      if (items[0].videoTranscript) {
        console.log(
          "Transcript preview:",
          items[0].videoTranscript.substring(0, 100),
        );
      }
    }
  } catch (err) {
    console.error("Error:", err);
  }
}
testActor();
