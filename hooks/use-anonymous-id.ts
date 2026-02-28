'use client';

import { useSyncExternalStore } from 'react';

function generateId(): string {
  return (
    'anon_' + Math.random().toString(36).substring(2) + Date.now().toString(36)
  );
}

// Store for the anonymous ID - used with useSyncExternalStore
let anonymousIdStore = '';
const subscribers: Set<() => void> = new Set();

function getId(): string {
  return anonymousIdStore;
}

function setId(newId: string): void {
  anonymousIdStore = newId;
  subscribers.forEach(callback => callback());
}

function subscribe(callback: () => void): () => void {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

// Initialize the ID outside of React's render cycle
function initializeId(): string {
  // Check if we're in the browser (client-side)
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('voicelearn_anonymous_id');
    if (stored) {
      setId(stored);
      return stored;
    }

    const newId = generateId();
    localStorage.setItem('voicelearn_anonymous_id', newId);
    setId(newId);
    return newId;
  }

  // Server-side: return empty string (will be updated on client via useSyncExternalStore)
  return '';
}

// Pre-initialize on module load
initializeId();

export function useAnonymousId(): string {
  // Use useSyncExternalStore to subscribe to the external store
  // This works correctly with SSR and avoids the setState-in-effect warning
  // because useSyncExternalStore handles subscriptions without calling setState
  return useSyncExternalStore(subscribe, getId, () => '');
}
