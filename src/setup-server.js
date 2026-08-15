// Provisions the UNC Coin Discord server: creates roles, categories, and channels
// as defined in server-structure.js. Safe to re-run — it skips roles/channels
// that already exist by name instead of duplicating them.
//
// Usage: npm run setup   (requires DISCORD_BOT_TOKEN and DISCORD_GUILD_ID in .env)

require('dotenv').config();
const { Client, GatewayIntentBits, ChannelType } = require('discord.js');
const { ROLES, CATEGORIES } = require('./server-structure');

const TOKEN = process.env.DISCORD_BOT_TOKEN;
const GUILD_ID = process.env.DISCORD_GUILD_ID;

if (!TOKEN || !GUILD_ID) {
  console.error('Missing DISCORD_BOT_TOKEN or DISCORD_GUILD_ID. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

async function ensureRoles(guild) {
  console.log('Creating roles...');
  for (const roleDef of ROLES) {
    const existing = guild.roles.cache.find((r) => r.name === roleDef.name);
    if (existing) {
      console.log(`  - Role "${roleDef.name}" already exists, skipping.`);
      continue;
    }
    await guild.roles.create({
      name: roleDef.name,
      color: roleDef.color,
      hoist: roleDef.hoist,
      permissions: roleDef.permissions,
    });
    console.log(`  + Created role "${roleDef.name}"`);
  }
}

async function ensureCategories(guild) {
  console.log('Creating categories and channels...');
  for (const categoryDef of CATEGORIES) {
    let category = guild.channels.cache.find(
      (c) => c.type === ChannelType.GuildCategory && c.name === categoryDef.name
    );
    if (!category) {
      category = await guild.channels.create({
        name: categoryDef.name,
        type: ChannelType.GuildCategory,
      });
      console.log(`  + Created category "${categoryDef.name}"`);
    } else {
      console.log(`  - Category "${categoryDef.name}" already exists, skipping creation.`);
    }

    for (const channelDef of categoryDef.channels) {
      const existingChannel = guild.channels.cache.find(
        (c) => c.name === channelDef.name && c.parentId === category.id
      );
      if (existingChannel) {
        console.log(`    - Channel "${channelDef.name}" already exists, skipping.`);
        continue;
      }
      await guild.channels.create({
        name: channelDef.name,
        type: channelDef.type === 'voice' ? ChannelType.GuildVoice : ChannelType.GuildText,
        parent: category.id,
        topic: channelDef.topic,
      });
      console.log(`    + Created #${channelDef.name}`);
    }
  }
}

client.once('ready', async () => {
  console.log(`Logged in as ${client.user.tag}`);
  const guild = await client.guilds.fetch(GUILD_ID);

  try {
    await ensureRoles(guild);
    await ensureCategories(guild);
    console.log('\nUNC Coin server setup complete.');
  } catch (err) {
    console.error('Setup failed:', err);
  } finally {
    client.destroy();
  }
});

client.login(TOKEN);
