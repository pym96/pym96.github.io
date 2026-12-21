2026-12-21 | Agent systems

# What should an agent do when the browser disconnects?

The browser has seen event 42. The worker has already written event 43. When the tab reconnects, should it ask the model to run again?

Suppose the agent was editing a file. The new text may already be on disk, even if the browser never received the last line of output. Repeating the request could apply an edit twice. A broken connection tells us very little about what happened to the work.

## Give the reader a cursor

In [Pi Agent Platform](https://github.com/pym96/pi-agent-platform), PostgreSQL keeps the task and its committed events. The Pi SDK manages the model context. The stream is how the browser reads the events. Closing it leaves the task alone.

For the example above, the browser keeps the task ID and the last event it saw. When it reconnects with cursor `42`, the service can read event `43` from storage and continue streaming from there. The model doesn't have to reconstruct the missing output.

## What if the worker disappears too?

Now suppose the worker wrote the file and crashed before recording the result. The event log can tell us what the service committed. It can't tell us whether the file changed. Pi exposes that uncertainty and leaves the decision to retry explicit.

That distinction suggests a useful pair of tests. Disconnect a reader during a run and check that it can catch up. Then interrupt a worker after a side effect and check that recovery doesn't quietly repeat the action.

[Read the service design and recovery notes ↗](https://github.com/pym96/pi-agent-platform/tree/main/service)
