import { Events } from 'discord.js';
import { Event } from '../classes/Event.js';

export default class GuildMemberAddEvent extends Event {
  constructor() {
    super(Events.GuildMemberAdd);
  }

  async execute(client, member) {
    const config = client.guildConfig.get(member.guild.id);

    if (!config.welcome.enabled || !config.welcome.channelId) {
      return;
    }

    const channel = await member.guild.channels.fetch(config.welcome.channelId).catch(() => null);

    if (!channel || !channel.isTextBased()) {
      return;
    }

    const text = client.language.get(config.language, config.welcome.message, {
      user: member.toString(),
      server: member.guild.name,
      count: member.guild.memberCount
    });

    await channel.send(text);
  }
}
