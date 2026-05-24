import { ChannelType, SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class WelcomeCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('welcome')
      .setDescription('Konfiguruje powitania')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
      .addBooleanOption(option => option.setName('enabled').setDescription('Czy włączyć').setRequired(true))
      .addChannelOption(option => option.setName('channel').setDescription('Kanał').addChannelTypes(ChannelType.GuildText).setRequired(false))
      .addStringOption(option => option.setName('message_key').setDescription('Klucz tekstu językowego').setRequired(false))
    );
  }

  async execute(client, interaction, t) {
    const enabled = interaction.options.getBoolean('enabled', true);
    const channel = interaction.options.getChannel('channel');
    const message = interaction.options.getString('message_key') || 'welcome.default';

    await client.guildConfig.setWelcome(interaction.guildId, enabled, channel?.id || null, message);
    await interaction.reply({ content: t('welcome.configured'), ephemeral: true });
  }
}
