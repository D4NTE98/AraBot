# Ara Discord Bot

Modern Discord moderation bot built with **discord.js v14** and **Node.js 22+**.

Ara is designed with a scalable object-oriented architecture using:
- Slash Commands
- Event Modules
- Language System
- Moderation Utilities
- Welcome System
- Config-Based Customization

---

# Features

## Moderation
- `/ban`
- `/kick`
- `/timeout`
- `/untimeout`
- `/clear`
- `/warn`

## Welcome System
- Custom welcome messages
- Embed support
- Join logs
- Language-aware greetings

## Language System
- Full localization support
- Easy language switching
- Multi-language JSON structure

Supported example languages:
- English
- Polish

## Architecture
- Class-based structure
- Dynamic event loader
- Dynamic slash command loader
- Config system
- Clean scalable structure

---

# Requirements

- Node.js `22.12.0+`
- Discord Bot Token
- Discord Application Client ID

---

# Installation

```bash
git clone https://github.com/D4NTE98/AraBot.git
cd AraBot
npm install
```

---

# Environment Setup

Create `.env`

```env
TOKEN=YOUR_BOT_TOKEN
CLIENT_ID=YOUR_CLIENT_ID
GUILD_ID=YOUR_TEST_SERVER_ID
BOT_NAME=Ara
```

---

# Start Bot

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

---

# Project Structure

```txt
src/
│
├── commands/
│   ├── moderation/
│   └── utility/
│
├── events/
│
├── handlers/
│
├── languages/
│   ├── en.json
│   └── pl.json
│
├── structures/
│
├── utils/
│
├── config/
│
└── index.js
```

---

# Example Language File

## `languages/en.json`

```json
{
    "WELCOME_MESSAGE": "Welcome {user} to the server!",
    "BAN_SUCCESS": "{user} has been banned.",
    "KICK_SUCCESS": "{user} has been kicked."
}
```

---

# Register Slash Commands

```bash
node deploy-commands.js
```

---

# Permissions

Recommended bot permissions:
- Administrator

or minimum:
- Ban Members
- Kick Members
- Moderate Members
- Manage Messages
- Send Messages
- Embed Links
- Read Message History

---

# Customization

## Bot Name

Edit:

```env
BOT_NAME=Ara
```

---

## Presence

Example:

```js
client.user.setPresence({
    activities: [
        {
            name: "Ara Moderation",
            type: 0
        }
    ],
    status: "online"
});
```

---

# Technologies

- Node.js
- discord.js v14
- dotenv

---

# Recommended Extensions

- Database support
- Economy system
- Ticket system
- Verification system
- Anti-spam
- Dashboard panel

---

# License

MIT License

---

# Credits

Created by D4NTE

Created for scalable Discord server management using modern Discord.js architecture.
