import { db } from './db';
import type { PracticeElement, Arrival, ElementType, ElementConfig } from './types';

function generateId(): string {
  return crypto.randomUUID();
}

function startOfToday(): string {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString();
}

// --- Elements (pebbles in the pond) ---

export async function getActiveElements(): Promise<PracticeElement[]> {
  return db.practiceElements
    .filter((el) => !el.removed_at)
    .sortBy('sort_order');
}

export async function addElement(
  type: ElementType,
  config: ElementConfig = {},
  customName?: string
): Promise<PracticeElement> {
  const existing = await getActiveElements();
  const element: PracticeElement = {
    id: generateId(),
    element_type: type,
    custom_name: customName,
    config,
    added_at: new Date().toISOString(),
    sort_order: existing.length,
  };
  await db.practiceElements.add(element);
  return element;
}

export async function removeElement(id: string): Promise<void> {
  await db.practiceElements.update(id, {
    removed_at: new Date().toISOString(),
  });
}

// --- Arrivals (daily "I'm here") ---

export async function recordArrival(
  elementId: string,
  note?: string
): Promise<Arrival> {
  const arrival: Arrival = {
    id: generateId(),
    element_id: elementId,
    arrived_at: new Date().toISOString(),
    note,
  };
  await db.arrivals.add(arrival);
  return arrival;
}

export async function getTodayArrivals(): Promise<Arrival[]> {
  const todayStart = startOfToday();
  return db.arrivals
    .where('arrived_at')
    .aboveOrEqual(todayStart)
    .toArray();
}

export async function getWeekArrivals(): Promise<Arrival[]> {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  weekAgo.setHours(0, 0, 0, 0);
  return db.arrivals
    .where('arrived_at')
    .aboveOrEqual(weekAgo.toISOString())
    .toArray();
}
