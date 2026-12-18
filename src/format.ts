/**
 * The global that holds the formatter for console messages. The logger in
 * prepare.ts reads it, so each message looks as it does in Node's console.
 */
export const FORMAT = Symbol.for(
  "exercism.javascript-browser-test-runner.format",
);

/**
 * The global that holds a function for each logger that has replaced the
 * console's methods. Calling it puts the methods back. A worker ends with its
 * run, but on the main thread the console belongs to the page.
 */
export const RELEASE_CONSOLE = Symbol.for(
  "exercism.javascript-browser-test-runner.release-console",
);
