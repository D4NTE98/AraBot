import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class KickCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('kick')
      .setDescription('Wyrzuca użytkownika')
      .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
      .addUserOption(option => option.setName('user').setDescription('Użytkownik').setRequired(true))
      .addStringOption(option => option.setName('reason').setDescription('Powód').setRequired(false))
    );
  }

  async execute(client, interaction, t) {
    const user = interaction.options.getUser('user', true);
    const reason = interaction.options.getString('reason') || t('moderation.no_reason');
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (!member) {
      await interaction.reply({ content: t('moderation.user_not_found'), ephemeral: true });
      return;
    }

    if (!member.kickable) {
      await interaction.reply({ content: t('moderation.cannot_kick'), ephemeral: true });
      return;
    }

    await member.kick(reason);
    await interaction.reply(t('moderation.kicked', { user: user.tag, reason }));
  }
}
