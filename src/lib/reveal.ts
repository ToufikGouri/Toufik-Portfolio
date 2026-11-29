/** Marks an element to be revealed by <Reveal>, staggered by its index. */
export const r = (i: number) => ({ "data-r": "", style: { "--i": i } as React.CSSProperties });
