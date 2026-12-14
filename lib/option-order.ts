// Every question bank here was written with the correct answer first, which
// teaches a learner to pick the first option and makes a placement test
// meaningless. The order is rotated by a hash of the question id, so the
// correct answer is spread over the positions while the bank stays stable
// between visits.
export interface HasOptions {
  id: string;
  options: string[];
  correctIndex: number;
}

function hash(text: string): number {
  let value = 0;
  for (let i = 0; i < text.length; i += 1) value = (value * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(value);
}

export function spreadOptions<T extends HasOptions>(items: T[]): T[] {
  return items.map((item) => {
    const count = item.options.length;
    if (count < 2) return item;
    const shift = hash(item.id) % count;
    const options = item.options.map((_, index) => item.options[(index + shift) % count]);
    const correctIndex = (item.correctIndex - shift + count) % count;
    return { ...item, options, correctIndex };
  });
}
