export interface DocSection {
  id: string;
  title: string;
  summary: string;
  content: string;
  codeBlocks?: {
    title?: string;
    language: string;
    code: string;
  }[];
}

export interface DocCategory {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  sections: DocSection[];
}

export const DOC_CATEGORIES: DocCategory[] = [
  {
    id: 'getting-started',
    slug: 'getting-started',
    title: 'Getting Started',
    subtitle: 'Installation, quick start, and identity setup',
    description: 'Learn how to install Kairos, generate cryptographic identities, connect to peer nodes, and establish your first real-time session.',
    icon: 'book',
    sections: [
      {
        id: 'introduction',
        title: 'Introduction',
        summary: 'Understand what Kairos is and how permission-based peer communication works.',
        content: `Kairos is a permission-first, peer-to-peer file sharing and real-time communication platform designed to eliminate centralized cloud storage friction. 

Instead of uploading your files to third-party cloud servers, Kairos operates under a strict philosophy: **"There is no upload. There is only permission."** Data flows directly between connected peers in isolated room contexts authenticated via Ed25519 asymmetric cryptography.`
      },
      {
        id: 'installation',
        title: 'Installation',
        summary: 'Prerequisites and setup steps for Kairos CLI and server.',
        content: `Kairos requires **Node.js (v18+)** or **Bun (v1.1+)**. Clone the repository and install dependencies for both the core node and the web frontend.`,
        codeBlocks: [
          {
            title: 'Terminal - Install Dependencies',
            language: 'bash',
            code: `# Clone repository
git clone https://github.com/cynicalmindset/Kairos.git
cd Kairos

# Install core node dependencies
npm install

# Install web frontend dependencies
cd frontend
npm install`
          }
        ]
      },
      {
        id: 'quick-start',
        title: 'Quick Start',
        summary: 'Run the Kairos server and launch your interactive terminal interface.',
        content: `Start the backend Socket.IO authentication server on port 3400, then launch the interactive Ink terminal client.`,
        codeBlocks: [
          {
            title: 'Terminal 1 - Backend Server',
            language: 'bash',
            code: `# In root directory
npm run dev
# -> Server is running on port 3400`
          },
          {
            title: 'Terminal 2 - Kairos Interactive CLI',
            language: 'bash',
            code: `# In root directory
npm run kairos`
          }
        ]
      },
      {
        id: 'first-setup',
        title: 'First Setup & Config',
        summary: 'Automatic node initialization and credential storage.',
        content: `When running Kairos for the first time, the CLI automatically initializes your local node directory at \`~/.kairos/\`. 

A configuration file \`~/.kairos/config.json\` is generated containing your private keys and session tokens with strict file permissions (\`0o600\`).`,
        codeBlocks: [
          {
            title: '~/.kairos/config.json structure',
            language: 'json',
            code: `{
  "publicKey": "-----BEGIN PUBLIC KEY-----\\nMCowBQYDK2VwAyEA...",
  "privateKey": "-----BEGIN PRIVATE KEY-----\\nMC4CAQAwBQYDK2Vw...",
  "username": "anon_peer",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}`
          }
        ]
      },
      {
        id: 'identity',
        title: 'Identity Initialization',
        summary: 'Ed25519 asymmetric cryptographic keypair generation.',
        content: `Kairos uses Ed25519 elliptic-curve public-key cryptography to verify client identities. During initial registration, your keypair is created locally using Node's native \`crypto.generateKeyPairSync('ed25519')\`. Your private key never leaves your device.`,
        codeBlocks: [
          {
            title: 'src/cli/keys.ts',
            language: 'typescript',
            code: `import { generateKeyPairSync } from 'node:crypto';

export function generatekeys() {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  return {
    publicKey: publicKey.export({ type: 'spki', format: 'pem' }),
    privateKey: privateKey.export({ type: 'pkcs8', format: 'pem' })
  };
}`
          }
        ]
      },
      {
        id: 'connecting-to-peers',
        title: 'Connecting to Peers',
        summary: 'Establishing WebSocket channels authenticated via JWT.',
        content: `The CLI connects to the Kairos server via Socket.IO. Handshakes require a valid JWT token signed by the server after successfully solving a cryptographic challenge.`,
        codeBlocks: [
          {
            title: 'Socket Handshake',
            language: 'typescript',
            code: `const socket = io("http://localhost:3400", {
  auth: {
    token: configData.token
  }
});`
          }
        ]
      },
      {
        id: 'first-sync',
        title: 'First Room & Data Sync',
        summary: 'Creating room codes and picking room codenames.',
        content: `Once authenticated, you can create a new peer room or join an existing one by code. Each participant selects a unique \`codename\` per room to ensure peer privacy during room activity.`
      }
    ]
  },
  {
    id: 'cli',
    slug: 'cli',
    title: 'CLI Reference',
    subtitle: 'Command-line interface scripts and interactive commands',
    description: 'Explore the full terminal command suite, CLI scripts, and in-app commands for managing your Kairos node.',
    icon: 'api',
    sections: [
      {
        id: 'overview',
        title: 'CLI Overview',
        summary: 'Interactive Ink terminal application built with React.',
        content: `Kairos features a rich terminal interface built using React for Ink (\`ink\`, \`ink-text-input\`, \`chalk\`, \`figlet\`, \`gradient-string\`, and \`ora\`). It combines automated registration scripts with an interactive chat and file transfer shell.`
      },
      {
        id: 'kairos',
        title: 'kairos (Interactive Shell)',
        summary: 'Main interactive CLI command to start the Kairos terminal.',
        content: `Launches the main interactive terminal application. On boot, it verifies your local config or automatically prompts for user registration.`,
        codeBlocks: [
          {
            title: 'Command',
            language: 'bash',
            code: `npm run kairos`
          },
          {
            title: 'Expected Terminal Banner Output',
            language: 'text',
            code: `██╗  ██╗ █████╗ ██╗██████╗  ██████╗ ███████╗
██║ ██╔╝██╔══██╗██║██╔══██╗██╔═══██╗██╔════╝
█████═╝ ███████║██║██████╔╝██║   ██║███████╗
██╔═██╗ ██╔══██║██║██╔══██╗██║   ██║╚════██║
██║  ██╗██║  ██║██║██║  ██║╚██████╔╝███████║
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝
we're working together until you die.
version @1.1.0`
          }
        ]
      },
      {
        id: 'register',
        title: 'register',
        summary: 'Script to register public key and perform challenge authentication.',
        content: `Executes identity registration and nonced challenge verification against the backend server. Saves returned JWT to local config.`,
        codeBlocks: [
          {
            title: 'Command',
            language: 'bash',
            code: `npm run register`
          },
          {
            title: 'Workflow',
            language: 'text',
            code: `1. Reads or creates Ed25519 keypair in ~/.kairos/config.json
2. POST /auth/register -> { publicKey, username }
3. POST /auth/challenge -> receives { nonce }
4. Signs nonce using privateKey: signnonce(nonce, privateKey)
5. POST /auth/verify -> returns { token }
6. Saves JWT token to config.json`
          }
        ]
      },
      {
        id: 'logout',
        title: 'logout',
        summary: 'Clear stored node credentials and local session config.',
        content: `Safely unlinks and removes your local \`~/.kairos/config.json\` keypair and session tokens.`,
        codeBlocks: [
          {
            title: 'Command',
            language: 'bash',
            code: `npm run logout`
          },
          {
            title: 'Output',
            language: 'text',
            code: `Logged out successfully.`
          }
        ]
      },
      {
        id: 'interactive-commands',
        title: 'In-App Terminal Commands',
        summary: 'Slash commands available inside the active Kairos shell.',
        content: `While inside the interactive shell (\`npm run kairos\`), use the following built-in slash commands:`,
        codeBlocks: [
          {
            title: 'Slash Commands Reference',
            language: 'bash',
            code: `# Open the interactive options menu (Join room, Create room, List rooms, Exit)
/menu

# Leave the current active room
/leave

# Clear the current terminal message buffer
/clear

# Immediately exit the Kairos application
/quit`
          }
        ]
      }
    ]
  },
  {
    id: 'architecture',
    slug: 'architecture',
    title: 'Architecture',
    subtitle: 'Security model, Socket protocol, and data schema',
    description: 'Deep dive into Kairos peer-to-peer architecture, Ed25519 cryptographic authentication, Socket.IO event schema, and MongoDB Prisma layer.',
    icon: 'architecture',
    sections: [
      {
        id: 'overview',
        title: 'System Overview',
        summary: 'High-level topology of Kairos peers and authentication broker.',
        content: `Kairos utilizes a hybrid architecture: an HTTP/WebSocket authentication & discovery server manages zero-knowledge challenge handshakes and room signaling, while peers interact directly through isolated room channels.`
      },
      {
        id: 'identity-authentication',
        title: 'Identity & Challenge Auth',
        summary: 'Zero-password authentication using signed cryptographic nonces.',
        content: `Traditional passwords and auth providers are replaced by Ed25519 signatures. The backend server verifies signatures using Node's \`crypto.verify\` without ever touching private key data.`,
        codeBlocks: [
          {
            title: 'Challenge Verification (src/routes/auth.ts)',
            language: 'typescript',
            code: `// Server verifies challenge signature
const isvalid = verifysign(nonce, signature, publicKey);

if (!isvalid) {
  return res.status(401).json({ error: 'invalid signature' });
}

// Issue 30-day JWT session token
const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' });`
          }
        ]
      },
      {
        id: 'p2p-rooms',
        title: 'P2P Rooms & Presence',
        summary: 'Ephemeral rooms with codename-masked peer identity.',
        content: `Peers join rooms via room codes. Every user registers an in-room \`codename\` unique to that specific room. Presence events (\`room:presence\`) notify members when peers enter or exit.`
      },
      {
        id: 'socket-protocol',
        title: 'Socket.IO Event Protocol',
        summary: 'Complete event specification for messages and file streams.',
        content: `The Socket.IO transport layer handles room creation, presence, real-time messaging, and binary file buffer streams up to **15MB** per payload.`,
        codeBlocks: [
          {
            title: 'Server Socket Events (server.ts)',
            language: 'typescript',
            code: `// Room Creation & Joining
socket.on("room:create", async ({ code, codename }, callback) => ...);
socket.on("room:join", async ({ roomcode }, callback) => ...);
socket.on("room:join-new", async ({ roomcode, codename }, callback) => ...);
socket.on("room:leave", (callback) => ...);

// Real-Time Messaging
socket.on("message:send", (text, callback) => {
  io.to(roomcode).emit("message:new", {
    codename,
    text,
    sentAt: new Date().toISOString()
  });
});

// Binary File Transfers (Max 15MB)
socket.on("file:send", (file, callback) => {
  if (file.data.byteLength > 15 * 1024 * 1024) {
    return callback({ error: "file too large" });
  }
  io.to(roomcode).emit("file:new", { codename, name, mimeType, size, data, sentAt });
});`
          }
        ]
      },
      {
        id: 'data-model',
        title: 'Prisma Data Schema',
        summary: 'MongoDB database schema for users, rooms, and memberships.',
        content: `Kairos uses Prisma ORM with MongoDB to manage unique public key identity registration and room memberships.`,
        codeBlocks: [
          {
            title: 'prisma/schema.prisma',
            language: 'prisma',
            code: `model User {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  publicKey String   @unique
  username  String?
  createdAt DateTime @default(now())
}

model Room {
  id        String       @id @default(auto()) @map("_id") @db.ObjectId
  code      String       @unique
  createdAt DateTime     @default(now())
  members   Membership[]
}

model Membership {
  id       String   @id @default(auto()) @map("_id") @db.ObjectId
  userId   String
  roomId   String   @db.ObjectId
  codename String
  joinedAt DateTime @default(now())

  room     Room     @relation(fields: [roomId], references: [id])

  @@unique([userId, roomId])
  @@unique([roomId, codename])
}`
          }
        ]
      }
    ]
  }
];

export interface SearchResult {
  categoryId: string;
  categoryTitle: string;
  sectionId: string;
  sectionTitle: string;
  summary: string;
  matchSnippet?: string;
}

export function searchDocs(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const cat of DOC_CATEGORIES) {
    for (const sec of cat.sections) {
      const titleMatch = sec.title.toLowerCase().includes(q);
      const summaryMatch = sec.summary.toLowerCase().includes(q);
      const contentMatch = sec.content.toLowerCase().includes(q);

      let codeMatch = false;
      if (sec.codeBlocks) {
        codeMatch = sec.codeBlocks.some(
          (cb) =>
            cb.code.toLowerCase().includes(q) ||
            (cb.title && cb.title.toLowerCase().includes(q))
        );
      }

      if (titleMatch || summaryMatch || contentMatch || codeMatch) {
        results.push({
          categoryId: cat.slug,
          categoryTitle: cat.title,
          sectionId: sec.id,
          sectionTitle: sec.title,
          summary: sec.summary
        });
      }
    }
  }

  return results;
}
