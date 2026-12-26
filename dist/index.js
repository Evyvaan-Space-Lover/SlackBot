import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";
config();
const receiver = new VercelReceiver();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
    receiver,
    deferInitialization: true,
});
app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`<@${event.user}> just left the atmosphere and docked the with station OwO`);
    }
});
app.event("member_left_channel", async ({ event, say }) => {
    if (event.channel == process.env.CHANNEL_ID) {
        await say(`<@${event.user}> left. bohoo :(`);
    }
});
app.command("/hello", async ({ command, ack, say }) => {
    await ack();
    await say(`hewwo, <@${command.user_id}>! how are you :3`);
});
app.command("/goodbye", async ({ command, ack, say }) => {
    await ack();
    await say(`toodles, <@${command.user_id}>! see you later :3`);
});
app.command("/sad", async ({ command, ack, say }) => {
    await ack();
    await say(`aww, <@${command.user_id}>! don't be sad! im here with you bucko </3`);
});
const spaceFacts = ["One day on Venus is longer than one year on Venus.", "Neutron stars can spin up to 600 times per second.", "There is a giant cloud of alcohol in Sagittarius B2 that smells like raspberries.", "Footprints on the Moon will stay there for millions of years because there is no wind.", "Saturn is the only planet in our solar system that could float in water.", "Space is completely silent because there is no air to carry sound waves."];
// app.command("/space-facts", async ({command, ack, respond}) => {
//     await ack();
//     const randomFact = spaceFacts[Math.floor(Math.random() * spaceFacts.length)];
//     await say({randomFact});
// });
app.message(/space/i, async ({ message, say }) => {
    if (message.subtype === 'bot_message')
        return;
    if (message.subtype !== undefined)
        return;
    await say(`SPACE? YOU MEAN TO SAY SPACE? WHAT ABOUT SPACE? I LOVE SPACE, IT IS SO COOL! <@${message.user}>!`);
});
app.message(/pizza/i, async ({ message, say }) => {
    if (message.subtype === 'bot_message')
        return;
    if (message.subtype !== undefined)
        return;
    await say(`to make pizza, i think you need dough and some more stuff :/ <@${message.user}>!`);
});
await app.start(process.env.PORT || 3000);
app.logger.info("KABOOM! App is App-ing");
export default { fetch: receiver.fetch };
//# sourceMappingURL=index.js.map