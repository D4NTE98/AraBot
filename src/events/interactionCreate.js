import { Events } from 'discord.js';
import { Event } from '../classes/Event.js';

export default class InteractionCreateEvent extends Event {
  constructor() {
    super(Events.InteractionCreate);
  }

  async execute(client, interaction) {
    if (!interaction.isChatInputCommand()) {
      return;
    }

    const command = client.commands.get(interaction.commandName);

    if (!command) {
      return;
    }

    const config = client.guildConfig.get(interaction.guildId);
    const t = (key, variables = {}) => client.language.get(config.language, key, variables);

    try {
      await command.execute(client, interaction, t, config);
    } catch (error) {
      console.error(error);

      const payload = {
        content: t('error.generic'),
        ephemeral: true
      };

      if (interaction.deferred || interaction.replied) {
        await interaction.followUp(payload);
      } else {
        await interaction.reply(payload);
      }
    }
  }
}
