"use client";

import { useSyncExternalStore } from "react";
import {
  calculateExperience,
  DEFAULT_EXPERIENCE,
  ExperienceMetrics,
} from "./experience";

let cachedMetrics: ExperienceMetrics | null = null;

function getClientSnapshot(): ExperienceMetrics {
  const next = calculateExperience(new Date());
  if (!cachedMetrics || cachedMetrics.activeDays !== next.activeDays) {
    cachedMetrics = next;
  }
  return cachedMetrics;
}

function getServerSnapshot(): ExperienceMetrics {
  return DEFAULT_EXPERIENCE;
}

function subscribe(callback: () => void): () => void {
  // Recheck hourly in case the tab stays open across midnight
  const interval = setInterval(callback, 60 * 60 * 1000);
  return () => clearInterval(interval);
}

export function useLiveExperience(): ExperienceMetrics {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
