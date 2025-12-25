require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ],
});

// 👇 METTI QUI L’ID DEL CANALE DI BENVENUTO
const WELCOME_CHANNEL_ID = "1453487136450805832";

client.once("clientReady", () => {
  console.log(`✅ Bot online come ${client.user.tag}`);
});

client.on("guildMemberAdd", (member) => {
  const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
  if (!channel) return;

  channel.send(
    `BENTENUTO ${member} NEL SERVER DISCORD **${member.guild.name}**`
  );
});

// 👇 METTI QUI IL TOKEN DEL BOT
client.login(process.env.DISCORD_TOKEN);


