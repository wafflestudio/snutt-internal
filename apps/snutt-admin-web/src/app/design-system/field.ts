let counter = 0;
export const uid = (prefix: string) => `${prefix}-${++counter}`;
