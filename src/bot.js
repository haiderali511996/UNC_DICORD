// Keeps the UNC Coin server active: welcomes new members and answers basic commands.
// Usage: npm start   (requires DISCORD_BOT_TOKEN in .env; run `npm run setup` first)

require('dotenv').config();
const { Client, GatewayIntentBits, ChannelType } = require('discord.js');

const TOKEN = process.env.DISCORD_BOT_TOKEN;

if (!TOKEN) {
  console.error('Missing DISCORD_BOT_TOKEN. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once('ready', () => {
  console.log(`UNC Coin bot online as ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  const welcomeChannel = member.guild.channels.cache.find(
    (c) => c.name === 'welcome' && c.type === ChannelType.GuildText
  );
  if (welcomeChannel) {
    welcomeChannel.send(
      `Welcome to UNC Coin, ${member}! Check out #rules, then head to #unc-coin-chat, #online-earning-chat, or #mobile-mining-chat.`
    );
  }
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('Pong! UNC Coin bot is running.');
  }

  if (message.content === '!help') {
    message.reply(
      'Commands: !ping (check bot status), !help (this message).\n' +
        'Channels: #unc-coin-chat, #price-updates, #trading-signals, #online-earning-chat, #mobile-mining-chat.'
    );
  }
});

client.login(TOKEN);
