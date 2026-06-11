export const streamDefaults = {
  bufferSize: 100,
  maxEventSize: 1024 * 1024, // 1MB
  bufferTTL: 10 * 60 * 1000, // 10 minutes
  heartbeatInterval: 10 * 1000, // 10 seconds
  maxActiveStreams: 1000, // 1000 streams
  disconnectGraceMs: 15_000, // 15 seconds
} as const;
