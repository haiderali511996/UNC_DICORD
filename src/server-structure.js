// Defines the full UNC Coin Discord server layout: roles, categories, and channels.
// Edit this file to customize the server before running `npm run setup`.

const ROLES = [
  { name: 'Founder', color: 'DarkGold', hoist: true, permissions: ['Administrator'] },
  { name: 'Moderator', color: 'Blue', hoist: true, permissions: ['ManageMessages', 'KickMembers', 'ManageChannels'] },
  { name: 'Crypto Trader', color: 'Green', hoist: true, permissions: [] },
  { name: 'Mobile Miner', color: 'Orange', hoist: true, permissions: [] },
  { name: 'VIP', color: 'Purple', hoist: true, permissions: [] },
  { name: 'Member', color: 'Grey', hoist: false, permissions: [] },
];

const CATEGORIES = [
  {
    name: '📢 WELCOME',
    channels: [
      { name: 'welcome', type: 'text', topic: 'Welcome to the UNC Coin community! Read the rules and introduce yourself.' },
      { name: 'rules', type: 'text', topic: 'Server rules and code of conduct.' },
      { name: 'announcements', type: 'text', topic: 'Official UNC Coin announcements.' },
    ],
  },
  {
    name: '💰 UNC COIN CRYPTO',
    channels: [
      { name: 'unc-coin-chat', type: 'text', topic: 'General discussion about UNC Coin.' },
      { name: 'price-updates', type: 'text', topic: 'UNC Coin price talk and market updates.' },
      { name: 'trading-signals', type: 'text', topic: 'Trading signals and analysis. Not financial advice.' },
      { name: 'wallet-support', type: 'text', topic: 'Help with wallets, staking, and transactions.' },
    ],
  },
  {
    name: '🌐 ONLINE EARNING',
    channels: [
      { name: 'online-earning-chat', type: 'text', topic: 'General discussion on earning online.' },
      { name: 'earning-opportunities', type: 'text', topic: 'Share and discuss legitimate earning opportunities.' },
      { name: 'earning-tips', type: 'text', topic: 'Tips, guides, and strategies for online earning.' },
    ],
  },
  {
    name: '📱 MOBILE MINING',
    channels: [
      { name: 'mobile-mining-chat', type: 'text', topic: 'General discussion about mobile mining apps and setups.' },
      { name: 'mining-guides', type: 'text', topic: 'Step-by-step guides for mobile mining.' },
      { name: 'mining-support', type: 'text', topic: 'Troubleshooting and support for mobile mining.' },
    ],
  },
  {
    name: '🎉 COMMUNITY',
    channels: [
      { name: 'general', type: 'text', topic: 'Off-topic and general chat.' },
      { name: 'introductions', type: 'text', topic: 'Introduce yourself to the community.' },
      { name: 'memes', type: 'text', topic: 'Post your crypto and mining memes here.' },
      { name: 'community-voice', type: 'voice' },
    ],
  },
  {
    name: '🔧 SUPPORT',
    channels: [
      { name: 'help-desk', type: 'text', topic: 'Ask for help with anything server related.' },
      { name: 'suggestions', type: 'text', topic: 'Suggest new features or improvements for the server.' },
      { name: 'bot-commands', type: 'text', topic: 'Use bot commands here.' },
    ],
  },
];

module.exports = { ROLES, CATEGORIES };
