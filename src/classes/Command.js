export class Command {
  constructor(data) {
    this.data = data;
  }

  async execute() {
    throw new Error('Command execute method is missing.');
  }
}
