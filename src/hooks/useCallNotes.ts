import { useState, useEffect, useCallback } from "react";

const CALL_NOTES_KEY = "salesflow_call_notes_shared";
const MANAGER_NOTES_KEY = "salesflow_manager_notes_shared";

function loadNotes(key: string, callId: string): string | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const all = JSON.parse(raw);
    return typeof all === "object" && all !== null ? all[callId] ?? null : null;
  } catch {
    return null;
  }
}

function saveNotes(key: string, callId: string, value: string) {
  try {
    const raw = localStorage.getItem(key);
    const all = raw ? JSON.parse(raw) || {} : {};
    all[callId] = value;
    localStorage.setItem(key, JSON.stringify(all));
  } catch {
    // ignore storage errors
  }
}

export function useCallNotes(callId: string, defaultNote = "") {
  const [notes, setNotes] = useState<string>("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadNotes(CALL_NOTES_KEY, callId);
    setNotes(saved ?? defaultNote);
    setReady(true);
  }, [callId, defaultNote]);

  const updateNotes = useCallback(
    (value: string) => {
      setNotes(value);
      saveNotes(CALL_NOTES_KEY, callId, value);
    },
    [callId]
  );

  return { notes, updateNotes, ready };
}

export function useManagerNotes(callId: string) {
  const [notes, setNotes] = useState<string>("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadNotes(MANAGER_NOTES_KEY, callId);
    setNotes(saved ?? "");
    setReady(true);
  }, [callId]);

  const updateNotes = useCallback(
    (value: string) => {
      setNotes(value);
      saveNotes(MANAGER_NOTES_KEY, callId, value);
    },
    [callId]
  );

  return { notes, updateNotes, ready };
}
