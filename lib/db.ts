import path from "node:path";
import type { Low } from "lowdb";
import { JSONFilePreset } from "lowdb/node";
import type { TourDatabase } from "@/types/tour";

const defaultDatabase: TourDatabase = {
  tours: [],
  bookings: []
};

export async function getDatabase(): Promise<Low<TourDatabase>> {
  const filePath = path.join(process.cwd(), "data", "db.json");

  return JSONFilePreset<TourDatabase>(filePath, defaultDatabase);
}
