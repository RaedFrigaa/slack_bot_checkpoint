require("dotenv").config();
const { App } = require("@slack/bolt");

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;
const port = Number(process.env.PORT) || 3000;

if (!token || !signingSecret) {
  throw new Error(
    "Missing Slack credentials. Set SLACK_BOT_TOKEN and SLACK_SIGNING_SECRET in your environment or .env file.",
  );
}

const app = new App({
  token,
  signingSecret,
});

app.command("/hello", async ({ command, ack, respond }) => {
  await ack(); // TRÈS IMPORTANT
  await respond("Bonjour 👋");
});

(async () => {
  await app.start(port);
  console.log(`⚡ Bot demarre sur le port ${port}`);
})();
