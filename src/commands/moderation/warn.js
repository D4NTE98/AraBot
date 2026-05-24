import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class WarnCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('warn')
      .setDescription('Nadaje ostrzeżenie')
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
      .addUserOption(option => option.setName('user').setDescription('Użytkownik').setRequired(true))
      .addStringOption(option => option.setName('reason').setDescription('Powód').setRequired(true))
    );
  }

  async execute(client, interaction, t) {
    const user = interaction.options.getUser('user', true);
    const reason = interaction.options.getString('reason', true);
    const count = await client.moderation.warn(interaction.guildId, user.id, interaction.user.id, reason);

    await interaction.reply(t('moderation.warned', { user: user.tag, reason, count }));
  }
}
