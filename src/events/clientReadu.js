import { Events } from 'discord.js';
import { Event } from '../classes/Event.js';

export default class ReadyEvent extends Event {
  constructor() {
    super(Events.ClientReady, true);
  }

  async execute(client) {
    console.log(`Zalogowano jako ${client.user.tag}`);
  }
}
