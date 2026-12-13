// One SharedWorker per event URL. BroadcastChannel lets closed tabs drop
// out without the worker having to keep a list of their ports.
const channel = new BroadcastChannel(self.name);
const events = new EventSource(self.name);
events.onmessage = () => channel.postMessage("changed");
