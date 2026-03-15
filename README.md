# FastMCP Server Starter 🚀

A clean **starter template for building MCP (Model Context Protocol) servers** using **TypeScript** and FastMCP.

This template focuses on **good architecture from the beginning**, separating server bootstrap, application logic, configuration, tools, and shared interfaces so your MCP server can scale easily.

---

# ✨ Features

- ⚡ Clean **FastMCP server setup**
- 🧩 Modular **MCP tool structure**
- 🧱 Separation of **server bootstrap** and **application logic**
- ⚙️ Centralized **environment configuration**
- 📝 Simple logging utilities

---

# 🧰 Tech Stack

- TypeScript
- Node.js
- FastMCP
- Zod (schema validation)

---

# 📁 Project Structure

```
.
├── src
│   ├── app.ts                # Main FastMCP application logic
│   ├── server.ts             # Entry point that starts the server
│
│   ├── config
│   │   └── index.ts          # Environment configuration loader
│
│   ├── interfaces
│   │   └── common.interface.ts
│
│   ├── tools                 # MCP tools exposed to LLMs
│   │   └── exampleTool.ts
│
│   └── utils
│       └── logger.ts         # Logging utility
│       └── validateEnv.ts    # Env variables validation utility
│
├── client.js                 # Test code to connect to MCP server.
├── package.json
├── package-lock.json
├── tsconfig.json
├── example.env               # Env file with required variables
└── README.md
```

---

# 🚀 Getting Started

## 1️⃣ Clone the repository

```
git clone https://github.com/your-org/fastmcp-mcp-starter.git
cd fastmcp-mcp-starter
```

---

## 2️⃣ Install dependencies

```
npm install
```

---

## 3️⃣ Run in development

```
npm run dev
```

---

## 4️⃣ Build the project

```
npm run build
```

Compiled files will be generated in:

```
dist/
```

---

# 📜 Scripts

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Compile TypeScript       |
| `npm start`     | Run compiled server      |

---

⭐ If you find this starter helpful, consider giving the repository a star.
