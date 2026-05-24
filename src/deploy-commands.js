import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import { Bot } from './classes/Bot.js';

const bot = new Bot(false);
await bot.loadCommands();

const commands = bot.commands.map(command => command.data.toJSON());
const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
const route = process.env.GUILD_ID
  ? Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID)
  : Routes.applicationCommands(process.env.CLIENT_ID);

await rest.put(route, { body: commands });

console.log(`Zarejestrowano ${commands.length} komend.`);
