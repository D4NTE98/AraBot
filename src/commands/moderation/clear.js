import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class ClearCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('clear')
      .setDescription('Usuwa wiadomości')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
      .addIntegerOption(option => option.setName('amount').setDescription('Ilość').setRequired(true).setMinValue(1).setMaxValue(100))
    );
  }

  async execute(client, interaction, t) {
    const amount = interaction.options.getInteger('amount', true);
    const deleted = await interaction.channel.bulkDelete(amount, true);

    await interaction.reply({ content: t('moderation.cleared', { count: deleted.size }), ephemeral: true });
  }
}
