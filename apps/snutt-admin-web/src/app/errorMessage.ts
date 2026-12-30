/** The backend rejects with the raw JSON body, so read the message from known fields as well as Error. */
export const errorMessage = (error: unknown): string | undefined => {
  if (typeof error === 'string') return error || undefined;
  if (typeof error !== 'object' || error === null) return undefined;
  const body = error as Record<string, unknown>;
  return [body.detail, body.displayMessage, body.message, body.title].find(
    (v): v is string => typeof v === 'string' && v !== '',
  );
};
