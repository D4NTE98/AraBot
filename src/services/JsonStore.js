import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

export class JsonStore {
  constructor(filePath, fallback) {
    this.filePath = filePath;
    this.fallback = fallback;
    this.data = fallback;
  }

  async load() {
    try {
      const content = await readFile(this.filePath, 'utf8');
      this.data = JSON.parse(content);
    } catch {
      this.data = this.fallback;
      await this.save();
    }
  }

  async save() {
    await mkdir(path.dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, JSON.stringify(this.data, null, 2));
  }
}
