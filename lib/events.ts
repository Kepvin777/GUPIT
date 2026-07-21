import { promises as fs } from "fs";
import path from "path";

export type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  status: "published" | "draft";
};

const filePath = path.join(process.cwd(), "data", "events.json");

export async function getEvents(): Promise<EventItem[]> {
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    return [];
  }
}

export async function saveEvents(events: EventItem[]) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(events, null, 2), "utf8");
}
