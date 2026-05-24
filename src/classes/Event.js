export class Event {
  constructor(name, once = false) {
    this.name = name;
    this.once = once;
  }

  async execute() {
    throw new Error('Event execute method is missing.');
  }
}
