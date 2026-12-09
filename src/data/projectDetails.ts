/**
 * Long-form detail-page content per project, keyed by `projectSlug(title)`.
 * Written from each project's GitHub repository (and live site, where no
 * public source exists); facts here mirror what the source actually says.
 */

export interface ProjectDetailsSection {
  heading: string;
  body?: string;
  points?: string[];
}

export const projectDetails: Record<string, ProjectDetailsSection[]> = {
  "ai-cloud-cost-detective": [
    {
      heading: "What it is",
      body:
        "AI Cloud Cost Detective is an AI-powered tool that investigates AWS cloud costs and misconfigurations. Instead of letting a language model guess where money is going, it runs deterministic boto3 scans across your account, applies hard-coded rules, calculates savings in code, stores findings, and uses Google Gemini only to explain, prioritize, and summarize.",
    },
    {
      heading: "The core rule",
      body:
        "boto3 scans → rules decide → DB stores → Gemini explains → UI/Slack delivers.",
      points: [
        "Code finds problems and calculates savings.",
        "Gemini only explains, prioritizes, and summarizes.",
        "If Gemini outputs a dollar figure the code didn't compute, it's a bug.",
      ],
    },
    {
      heading: "What it finds",
      points: [
        "Unattached EBS volumes",
        "Unused Elastic IPs",
        "Idle EC2 instances",
        "Idle NAT gateways",
        "Log groups without retention",
        "Idle / unused load balancers",
        "Orphaned snapshots",
        "RDS checks and waste",
      ],
      body:
        "Savings are computed in code, never by the model. Scans report per-region progress and skipped checks instead of silently dropping them.",
    },
    {
      heading: "How it's built",
      points: [
        "FastAPI backend with Pydantic validation shared with LLM output",
        "PostgreSQL + SQLAlchemy + Alembic for findings and trends",
        "Redis + ARQ background scans",
        "React + Vite + Tailwind dashboard with scan-status polling",
        "Google OAuth + JWT sessions; no password handling",
        "Gemini via the google-genai SDK, model name kept in an env var",
      ],
    },
    {
      heading: "Security & trust",
      points: [
        "AWS access via boto3 + STS AssumeRole + ExternalId — no customer AWS keys stored",
        "Findings sanitized before anything is sent to Gemini",
        "Google OAuth / JWT session handling",
        "Opt-in weekly email / Slack delivery; cached Cost Explorer history",
      ],
    },
  ],

  "upi-offline-mesh-payment-system": [
    {
      heading: "What it is",
      body:
        "MeshPay keeps UPI alive when connectivity drops. Online, two phones pay each other by QR code in about four seconds. Offline, the payer creates an encrypted payment packet, it hops device-to-device over Google Nearby Connections, and the server settles it as soon as any phone in the chain gets back online — exactly once, no matter how many times the packet is uploaded.",
    },
    {
      heading: "Online payment",
      points: [
        "Phone B shows a Receive QR containing paymentId + QR payload",
        "Phone A scans it and confirms; backend checks balance, settles once",
        "Apps poll every 4s and refresh after writes; both balances update in ~4 seconds",
        "Sender identity comes from the JWT, not the request body",
      ],
    },
    {
      heading: "Offline payment",
      points: [
        "Payer caches the server public key in advance",
        "Payload is AES-GCM encrypted; the AES key is wrapped with RSA-OAEP",
        "packetHash (SHA-256 of ciphertext) is saved to local storage",
        "Packet relays phone-to-phone; any relay can forward it without reading or tampering",
        "A bridge phone later uploads it to /api/public/bridge/ingest",
        "Backend decrypts, validates, settles; duplicates are dropped atomically",
      ],
    },
    {
      heading: "Crypto & guarantees",
      points: [
        "RSA-2048-OAEP + AES-256-GCM hybrid encryption",
        "Only the server can decrypt; relay nodes can't read or tamper",
        "Atomic check-and-set + idempotency keys settle each payment exactly once",
        "Same packet format across Android, backend, and web — a packet made anywhere can settle anywhere",
      ],
    },
    {
      heading: "Stack",
      points: [
        "Android: Kotlin + Jetpack Compose, Room, Nearby Connections, WorkManager retrying uploads",
        "Backend: Spring Boot 4 on Java 25, MySQL 8 + Flyway migrations",
        "Auth: JWT for users, HTTP Basic for the admin dashboard",
        "React admin dashboard: accounts, transactions, bridge uploads",
      ],
      body:
        "Every Google account gets one wallet with ₹10,000 seeded for the demo.",
    },
  ],

  "git-clone-python-implementation": [
    {
      heading: "What it is",
      body:
        "PyGit is a small Git implementation in Python whose goal is to make Git's on-disk format legible. You can read main.py end to end, run it, and inspect every byte it writes under .git. It uses no dependencies beyond the standard library. It is a learning tool, not a Git replacement.",
    },
    {
      heading: "What it implements",
      points: [
        "init — repository skeleton on a branch; fails cleanly if .git exists",
        "add <path>... — stage files or directories recursively; .git skipped; content-addressed blobs",
        "commit -m <message> [--author ...] — write tree + commit, advance branch; no-op on empty or unchanged trees",
        "status — staged changes, unstaged modifications, untracked files, deletions",
        "log [-n <count>] — commit metadata, first-parent history",
        "branch [name] [-d] — list / create / delete branches",
        "checkout <branch> [-b] — switch branch and materialize its tree; -b creates it first",
      ],
    },
    {
      heading: "On-disk format",
      points: [
        "Objects stored as <type> <content-length>\\0<content>, SHA-1 id, zlib-compressed",
        "Loose objects at .git/objects/<first two hex>/<remaining 38> — real Git's format",
        "Types: blob (raw bytes), tree (sorted name/mode/hash entries; 100644 files, 40000 dirs), commit",
        "Index: staging area mapping path → blob hash",
        "HEAD points at a ref; refs/heads/ holds branch tips",
      ],
    },
    {
      heading: "Honest limitations",
      points: [
        "No remotes: no clone, fetch, pull or push",
        "No merges or rebases; history is linear",
        "No diff or reset; no .gitignore",
        "Checkout doesn't stash, merge, or refuse on a dirty tree — commit first",
        "No index locking; concurrent operations can corrupt the index",
        "SHA-1 only; limited file modes; no symlinks; +0000 timestamps",
      ],
    },
  ],

  "alvrn-developer-resource-library": [
    {
      heading: "What it is",
      body:
        "alvrn is a small, hand-checked library for developers. Fewer picks. Deeper learning. Every course, tool, book and channel in it is read end to end, scored out of ten, and kept only while it still earns its place. No feed, no sponsors, no dead links, no paid placements — scores are published beside the reasoning.",
    },
    {
      heading: "Shelves",
      body:
        "290 hand-checked picks organized into sixteen topic shelves, grouped into three tracks.",
      points: [
        "Foundations: DSA & Problem Solving, CS Core, System Design, Tools & Workflow",
        "Build: Frontend, Backend, Design, AI Engineering, Agent Skills, AI & ML, Mobile, Data, Cloud & DevOps, Security",
        "Career: Jobs & Interviews, Open Source & Programs",
      ],
    },
    {
      heading: "Beyond the library",
      points: [
        "Just in — what landed this week; every entry read end-to-end before it lands",
        "YouTube shelf — channels watched to the last episode",
        "Sites shelf — docs, practice, design references, small tools",
        "Brain games — short games for memory, logic, numbers, attention",
        "Hackathons & programmes with live application windows, ordered by deadline",
        "Merit board — scored on depth, freshness and payoff, number printed next to the reasoning",
        "Pick of the week; placement route; suggest a resource with one honest line",
      ],
    },
    {
      heading: "Under the hood",
      points: [
        "Next.js + TypeScript + Tailwind CSS",
        "Server-rendered pages over curated, hand-checked content",
        "⌘K search across the library",
      ],
    },
  ],
};
