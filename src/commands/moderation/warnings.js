import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class WarningsCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('warnings')
      .setDescription('Pokazuje ostrzeżenia użytkownika')
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
      .addUserOption(option => option.setName('user').setDescription('Użytkownik').setRequired(true))
    );
  }

  async execute(client, interaction, t) {
    const user = interaction.options.getUser('user', true);
    const warnings = client.guildConfig.getWarnings(interaction.guildId, user.id);

    if (!warnings.length) {
      await interaction.reply({ content: t('moderation.no_warnings', { user: user.tag }), ephemeral: true });
      return;
    }

    const lines = warnings.map((warning, index) => `${index + 1}. ${warning.reason} — <@${warning.moderatorId}> — ${warning.createdAt}`);

    await interaction.reply({ content: t('moderation.warnings', { user: user.tag, list: lines.join('\n') }), ephemeral: true });
  }
}
