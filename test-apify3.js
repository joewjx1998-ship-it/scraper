require("dotenv").config();
const { ApifyClient } = require("apify-client");

const client = new ApifyClient({
  token: process.env.APIFY_TOKEN,
});

async function testActor() {
  const input = {
    videoUrl: "https://www.instagram.com/reel/DEtIt6Jp3A9/",
    // try different combinations if this fails
  };

  try {
    const run = await client
      .actor("invideoiq/video-transcript-scraper")
      .call(input);
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    console.log("Success! Items:", items.length);
    if (items.length > 0) {
      console.log("Keys:", Object.keys(items[0]).join(", "));
      console.log("transcript exists?", !!items[0].transcript);
      if (items[0].transcript) {
        console.log(
          "Transcript preview:",
          String(items[0].transcript).substring(0, 100),
        );
      } else {
        console.log("Item data:", items[0]);
      }
    }
  } catch (err) {
    console.error("Error:", err);
  }
}
testActor();
