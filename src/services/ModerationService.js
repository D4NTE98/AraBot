export class ModerationService {
  constructor(guildConfig) {
    this.guildConfig = guildConfig;
  }

  async warn(guildId, userId, moderatorId, reason) {
    return this.guildConfig.addWarning(guildId, userId, moderatorId, reason);
  }
}
