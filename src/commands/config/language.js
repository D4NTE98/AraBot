import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { Command } from '../../classes/Command.js';

export default class LanguageCommand extends Command {
  constructor() {
    super(new SlashCommandBuilder()
      .setName('language')
      .setDescription('Zmienia język bota')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
      .addStringOption(option => option.setName('language').setDescription('Język').setRequired(true))
    );
  }

  async execute(client, interaction, t) {
    const language = interaction.options.getString('language', true);

    if (!client.language.list().includes(language)) {
      await interaction.reply({ content: t('language.invalid', { languages: client.language.list().join(', ') }), ephemeral: true });
      return;
    }

    await client.guildConfig.setLanguage(interaction.guildId, language);
    const nextT = (key, variables = {}) => client.language.get(language, key, variables);

    await interaction.reply({ content: nextT('language.changed', { language }), ephemeral: true });
  }
}
