import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";

export type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "messages.json");

async function ensureStore(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]\n", "utf8");
  }
}

async function readAll(): Promise<ContactMessage[]> {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw) as ContactMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(messages: ContactMessage[]): Promise<void> {
  await ensureStore();
  await fs.writeFile(DATA_FILE, `${JSON.stringify(messages, null, 2)}\n`, "utf8");
}

export async function addMessage(input: {
  name: string;
  phone: string;
  message: string;
}): Promise<ContactMessage> {
  const entry: ContactMessage = {
    id: randomUUID(),
    name: input.name.trim(),
    phone: input.phone.trim(),
    message: input.message.trim(),
    createdAt: new Date().toISOString(),
  };

  const messages = await readAll();
  messages.unshift(entry);
  await writeAll(messages);
  return entry;
}

export async function listMessages(): Promise<ContactMessage[]> {
  const messages = await readAll();
  return messages.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
