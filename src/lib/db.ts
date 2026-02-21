import Dexie, { type EntityTable } from 'dexie';
import type { PracticeElement, Arrival, BellConfig } from './types';

const db = new Dexie('ASimplePracticeDB') as Dexie & {
  practiceElements: EntityTable<PracticeElement, 'id'>;
  arrivals: EntityTable<Arrival, 'id'>;
  bellConfigs: EntityTable<BellConfig, 'id'>;
};

db.version(1).stores({
  practiceElements: 'id, element_type, added_at, removed_at, sort_order',
  arrivals: 'id, element_id, arrived_at',
  bellConfigs: 'id, element_id',
});

export { db };
