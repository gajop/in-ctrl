import EventsWorker from "./events.worker.ts?sharedworker";

// A stream per tab can occupy every HTTP/1.1 connection to the server,
// leaving even a new page waiting for another tab to close.
export function watchEvents(url: string, refresh: () => void) {
  function poll() {
    setInterval(() => {
      if (!document.hidden) refresh();
    }, 5000);
  }

  try {
    const channel = new BroadcastChannel(url);
    const worker = new EventsWorker({ name: url });
    channel.onmessage = refresh;
    worker.addEventListener("error", () => {
      channel.close();
      poll();
    }, { once: true });
  } catch {
    // Shared workers may be unavailable or blocked by browser policy.
    poll();
  }
}
