export async function withRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let attempt = 0;

  while (attempt <= retries) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === retries) throw error;
      // Exponential backoff: 1s for attempt 0 -> 1 (+1) = 1s, next is 2s... wait, attempt+1 logic means 1s then 2s
      await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
      attempt++;
    }
  }
  
  // This will never be reached given the try/catch logic above, but TypeScript needs it
  throw new Error('Unreachable retry block');
}
