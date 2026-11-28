// Joins class names, skipping falsy values:  cn('a', cond && 'b')
export const cn = (...a) => a.filter(Boolean).join(' ');
