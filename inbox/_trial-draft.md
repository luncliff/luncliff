# Retry Logic Note

Today I investigated why our worker queue makes an error when we do an experiment with high concurrency. When the shutdown signal arrives, the queue state is dependent to timing, and the log message is not clear because it is hard to know whether the job was dropped or retried. I think we should make a decision to add exponential backoff with jitter so that the system always works under big pressure.
TEST_MARKER
