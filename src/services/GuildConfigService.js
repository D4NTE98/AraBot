import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JsonStore } from './JsonStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class GuildConfigService extends JsonStore {
  constructor() {
    super(path.resolve(__dirname, '..', 'data', 'guilds.json'), {});
  }

  get(guildId) {
    if (!this.data[guildId]) {
      this.data[guildId] = {
        language: process.env.DEFAULT_LANGUAGE || 'pl',
        welcome: {
          enabled: false,
          channelId: null,
          message: 'welcome.default'
        },
        moderation: {
          warnings: {}
        }
      };
    }

    return this.data[guildId];
  }

  async setLanguage(guildId, language) {
    this.get(guildId).language = language;
    await this.save();
  }

  async setWelcome(guildId, enabled, channelId, message) {
    const config = this.get(guildId);
    config.welcome.enabled = enabled;
    config.welcome.channelId = channelId;
    config.welcome.message = message || config.welcome.message;
    await this.save();
  }

  async addWarning(guildId, userId, moderatorId, reason) {
    const moderation = this.get(guildId).moderation;

    if (!moderation.warnings[userId]) {
      moderation.warnings[userId] = [];
    }

    moderation.warnings[userId].push({
      moderatorId,
      reason,
      createdAt: new Date().toISOString()
    });

    await this.save();

    return moderation.warnings[userId].length;
  }

  getWarnings(guildId, userId) {
    return this.get(guildId).moderation.warnings[userId] || [];
  }
}
