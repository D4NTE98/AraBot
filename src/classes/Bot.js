import { Client, Collection, GatewayIntentBits, Partials } from 'discord.js';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LanguageService } from '../services/LanguageService.js';
import { GuildConfigService } from '../services/GuildConfigService.js';
import { ModerationService } from '../services/ModerationService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

export class Bot extends Client {
  constructor(login = true) {
    super({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
      ],
      partials: [Partials.GuildMember, Partials.Channel, Partials.Message]
    });

    this.loginEnabled = login;
    this.commands = new Collection();
    this.language = new LanguageService();
    this.guildConfig = new GuildConfigService();
    this.moderation = new ModerationService(this.guildConfig);
  }

  async start() {
    await this.language.load();
    await this.guildConfig.load();
    await this.loadCommands();
    await this.loadEvents();

    if (this.loginEnabled) {
      await this.login(process.env.DISCORD_TOKEN);
    }
  }

  async loadCommands() {
    const commandsPath = path.join(root, 'commands');
    const categories = await readdir(commandsPath);

    for (const category of categories) {
      const categoryPath = path.join(commandsPath, category);
      const files = (await readdir(categoryPath)).filter(file => file.endsWith('.js'));

      for (const file of files) {
        const modulePath = pathToFileURL(path.join(categoryPath, file)).href;
        const { default: CommandClass } = await import(modulePath);
        const command = new CommandClass();
        this.commands.set(command.data.name, command);
      }
    }
  }

  async loadEvents() {
    const eventsPath = path.join(root, 'events');
    const files = (await readdir(eventsPath)).filter(file => file.endsWith('.js'));

    for (const file of files) {
      const modulePath = pathToFileURL(path.join(eventsPath, file)).href;
      const { default: EventClass } = await import(modulePath);
      const event = new EventClass();

      if (event.once) {
        this.once(event.name, (...args) => event.execute(this, ...args));
      } else {
        this.on(event.name, (...args) => event.execute(this, ...args));
      }
    }
  }
}
