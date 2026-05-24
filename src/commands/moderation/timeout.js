import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class TimeoutCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('timeout')
      .setDescription('Wycisza użytkownika czasowo')
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
      .addUserOption(option => option.setName('user').setDescription('Użytkownik').setRequired(true))
      .addIntegerOption(option => option.setName('minutes').setDescription('Liczba minut').setRequired(true).setMinValue(1).setMaxValue(40320))
      .addStringOption(option => option.setName('reason').setDescription('Powód').setRequired(false))
    );
  }

  async execute(client, interaction, t) {
    const user = interaction.options.getUser('user', true);
    const minutes = interaction.options.getInteger('minutes', true);
    const reason = interaction.options.getString('reason') || t('moderation.no_reason');
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (!member) {
      await interaction.reply({ content: t('moderation.user_not_found'), ephemeral: true });
      return;
    }

    if (!member.moderatable) {
      await interaction.reply({ content: t('moderation.cannot_timeout'), ephemeral: true });
      return;
    }

    await member.timeout(minutes * 60 * 1000, reason);
    await interaction.reply(t('moderation.timeout', { user: user.tag, minutes, reason }));
  }
}
