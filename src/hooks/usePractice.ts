'use client';

import { useState, useEffect, useCallback } from 'react';
import type { PracticeElement, Arrival, ElementType, ElementConfig } from '@/lib/types';
import {
  getActiveElements,
  addElement,
  removeElement,
  recordArrival,
  getTodayArrivals,
} from '@/lib/practices';

export function usePractice() {
  const [elements, setElements] = useState<PracticeElement[]>([]);
  const [todayArrivals, setTodayArrivals] = useState<Arrival[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const [els, arrivals] = await Promise.all([
      getActiveElements(),
      getTodayArrivals(),
    ]);
    setElements(els);
    setTodayArrivals(arrivals);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const dropPebble = useCallback(
    async (type: ElementType, config?: ElementConfig, customName?: string) => {
      await addElement(type, config, customName);
      await refresh();
    },
    [refresh]
  );

  const liftPebble = useCallback(
    async (id: string) => {
      await removeElement(id);
      await refresh();
    },
    [refresh]
  );

  const arrive = useCallback(
    async (elementId: string, note?: string) => {
      await recordArrival(elementId, note);
      await refresh();
    },
    [refresh]
  );

  const hasArrivedToday = useCallback(
    (elementId: string): boolean => {
      return todayArrivals.some((a) => a.element_id === elementId);
    },
    [todayArrivals]
  );

  return {
    elements,
    todayArrivals,
    loading,
    dropPebble,
    liftPebble,
    arrive,
    hasArrivedToday,
    refresh,
  };
}
