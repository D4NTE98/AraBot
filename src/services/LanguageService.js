import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class LanguageService {
  constructor() {
    this.locales = new Map();
    this.defaultLanguage = process.env.DEFAULT_LANGUAGE || 'pl';
  }

  async load() {
    const localesPath = path.resolve(__dirname, '..', 'locales');
    const files = (await readdir(localesPath)).filter(file => file.endsWith('.json'));

    for (const file of files) {
      const language = path.basename(file, '.json');
      const content = await readFile(path.join(localesPath, file), 'utf8');
      this.locales.set(language, JSON.parse(content));
    }
  }

  get(language, key, variables = {}) {
    const locale = this.locales.get(language) || this.locales.get(this.defaultLanguage);
    const fallback = this.locales.get(this.defaultLanguage);
    let text = locale?.[key] || fallback?.[key] || key;

    for (const [name, value] of Object.entries(variables)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }

    return text;
  }

  list() {
    return [...this.locales.keys()];
  }
}
