require("dotenv").config(); // dotenv betöltése

const { Client, GatewayIntentBits, Partials } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

const TOKEN = process.env.TOKEN; // a .env-ből olvassuk
const CHANNEL_ID = process.env.CHANNEL_ID;
const ROLE_ID = process.env.ROLE_ID;

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (message.channel.id !== CHANNEL_ID) return;

  if (message.content.toLowerCase().includes("elfogadva") && message.mentions.members.size > 0) {
    const member = message.mentions.members.first();
    const role = message.guild.roles.cache.get(ROLE_ID);

    if (!role) {
      return message.reply("Nem találom a megadott rangot!");
    }

    try {
      await member.roles.add(role);
      message.reply(`${member} megkapta a(z) **${role.name}** rangot! ✅`);
    } catch (err) {
      console.error(err);
      message.reply("Hiba történt a rang kiosztásakor.");
    }
  }
});

client.login(TOKEN);
