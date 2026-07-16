# ❌ No, Actually

<p align="center">
  <img src="assets/imgs/naas-with-no-logo-bunny.png" width="800" alt="My No-as-a-Service Banner" width="70%"/>
</p>


Ever needed a graceful way to say “no” in a voice that sounds more like you?
This tiny API (plus a black-and-white web page) returns warm, direct, playful, professional, dev-friendly, producer-friendly, chaotic, or dramatic rejection reasons, each one about 10% more out of pocket than it needs to be. Edit `profile.json` to add your own without touching the server code.

Built for humans, excuses, and humor.

## 🚀 API Usage

**Base URL**
```
http://localhost:3000
```

**Method:** `GET`  
**Rate Limit:** `120 requests per minute per IP`

### 🔄 Example Request
```http
GET /no
```

### ✅ Example Response
```json
{
  "reason": "I am keeping my plate intentionally small, so this one is a no from me.",
  "tone": "warm",
  "tags": ["personal", "boundaries"],
  "from": "My No-as-a-Service",
  "signature": "- sent from my tiny boundary API"
}
```

Use it in apps, bots, landing pages, Slack integrations, rejection letters, or wherever you need a polite, witty, or cleanly bounded no.

### Personalization

Edit `profile.json` to make the project yours:

```json
{
  "serviceName": "Personal No-as-a-Service",
  "ownerName": "",
  "vibe": "warm, direct, and lightly funny",
  "defaultTone": "warm",
  "signature": "- sent from my tiny boundary API"
}
```

Add your own reasons under the `reasons` array. Each reason can include a `tone` and `tags`, which lets you filter responses:

```http
GET /no?tone=direct
GET /no?tag=work
GET /no?format=text
GET /tones
```

---

## 🛠️ Self-Hosting

Want to run it yourself? It’s lightweight and simple.

### 1. Open this project
```bash
cd path/to/this-project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the server
```bash
npm start
```

The API will be live at:
```
http://localhost:3000/no
```

You can also change the port using an environment variable:
```bash
PORT=5000 npm start
```

---

## 📁 Project Structure

```
no-as-service/
├── index.js            # Express API
├── profile.json        # Your service name, tone, signature, and custom reasons
├── reasons.json        # 1000+ universal rejection reasons
├── package.json
├── .devcontainer.json  # VS Code / Github devcontainer setup
└── README.md
```

---

## 📦 package.json

For reference, here’s the package config:

```json
{
  "name": "my-no-as-service",
  "version": "1.0.0",
  "description": "A personalized API that returns warm, direct, playful, or developer-friendly ways to say no.",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "author": "You",
  "license": "MIT",
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.18.2",
    "express-rate-limit": "^7.0.0"
  }
}
```

---

## ⚓ Devcontainer

If you open this repo in Github Codespaces, it will automatically use `.devcontainer.json` to set up your environment.  If you open it in VSCode, it will ask you if you want to reopen it in a container.

---
## Make It Yours

Good next edits:

1. Replace `ownerName` and `author` with your name, handle, or brand.
2. Add reasons that match how you actually speak.
3. Rename or add tones such as `gentle`, `firm`, `chaotic`, `client`, or `friend`.
4. Swap the banner in `assets/imgs/` if you want different visuals.

The `reasons.json` file holds the main excuse library, original excuses across tones like `warm`, `direct`, `playful`, `work`, `dev`, `producer`, `chaotic`, and `dramatic`, so your custom reasons in `profile.json` can stay small and intentional.

---

## 👤 Author

Made by **suji_lament**.

Inspired by [no-as-a-service](https://github.com/hotheadhacker/no-as-a-service) by hotheadhacker, same spirit of saying no, but all excuses here were rewritten from scratch with their own (slightly unhinged) voice.

---

## 📄 License

MIT, do whatever, just don’t say yes when you should say no.

---

## 🐧 Testimonials

> "I tried to integrate No-as-a-Service into the Linux kernel to reject bad patches automatically, but it started rejecting my own commits. 10/10, absolutely ruthless."
> 
> **Linus Torvalds** (probably)
