import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { ReceiptPrinter, type Memory } from "./components/ui/receipt-printer";
import "./index.css";

type MemoryState = { status: "loading" } | { status: "ready"; memories: Memory[] } | { status: "error"; message: string };

function isMemory(value: unknown): value is Memory {
  if (!value || typeof value !== "object") return false;
  if (!("year" in value) || typeof value.year !== "number" ||
      !("month" in value) || typeof value.month !== "string" ||
      !("title" in value) || typeof value.title !== "string" ||
      !("message" in value) || typeof value.message !== "string" ||
      !("photo" in value) || typeof value.photo !== "string" ||
      !("photoAlt" in value) || typeof value.photoAlt !== "string") return false;
  if (!("lettering" in value) || value.lettering === undefined) return true;
  const letters = value.lettering;
  return Boolean(letters && typeof letters === "object" &&
    "date" in letters && typeof letters.date === "string" &&
    "dateLabel" in letters && typeof letters.dateLabel === "string" &&
    "title" in letters && typeof letters.title === "string" &&
    "message" in letters && typeof letters.message === "string" &&
    "footer" in letters && typeof letters.footer === "string");
}

export function PrivateMwml() {
  const [state, setState] = useState<MemoryState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    void (async () => {
      try {
        const response = await fetch("/mwml?memories=1", { credentials: "same-origin", cache: "no-store", signal: controller.signal });
        if (response.status === 401) throw new Error("Your session has expired. Lock the page, then unlock it again.");
        if (!response.ok) throw new Error("Our memories could not load. Please try again.");
        const data: unknown = await response.json();
        if (!data || typeof data !== "object" || !("memories" in data) ||
            !Array.isArray(data.memories) || data.memories.length === 0 || !data.memories.every(isMemory)) {
          throw new Error("The memory collection is not configured correctly.");
        }
        if (!controller.signal.aborted) setState({ status: "ready", memories: data.memories });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("MWML memories could not load:", error);
        setState({ status: "error", message: error instanceof Error ? error.message : "Our memories could not load." });
      }
    })();
    return () => controller.abort();
  }, [attempt]);

  return <>
    {state.status === "ready" ? <ReceiptPrinter memories={state.memories} welcomePhoto="/mwml?image=cover" /> :
      <main className="grid min-h-dvh place-content-center gap-4 bg-[#090d14] p-8 text-center text-[#f0e8d5]">
        {state.status === "loading" ? <p role="status">Opening our little story…</p> :
          <><p role="alert">{state.message}</p><button type="button" className="rounded-xl bg-[#242936] p-3" onClick={() => setAttempt(value => value + 1)}>Try again</button></>}
      </main>}
    <form method="post" action="/mwml" className="fixed left-5 top-4 z-40">
      <input type="hidden" name="action" value="logout" />
      <button type="submit" className="rounded-lg bg-[#242936] px-3 py-2 text-xs text-[#f0e8d5]">Lock page</button>
    </form>
  </>;
}

const root = document.getElementById("root");
if (!root) throw new Error("MWML mount point is missing");
ReactDOM.createRoot(root).render(<React.StrictMode><PrivateMwml /></React.StrictMode>);
