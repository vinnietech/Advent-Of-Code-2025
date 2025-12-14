const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

const getIds = (input: string) => {
  return input.split(',').flatMap((segment) => {
    const [start, end] = segment.split('-').map(Number);
    return range(start, end);
  });
};

const first = (input: string) => {
  const ids = getIds(input);

  const isInvalid = (id: number) => {
    const text = String(id);
    const mid = Math.floor(text.length / 2);
    return text.slice(0, mid) === text.slice(mid);
  };

  return ids.filter(isInvalid).reduce((sum, id) => sum + id, 0);
};

const expectedFirstSolution = '1227775554';

const second = (input: string) => {
  const ids = getIds(input);

  function isInvalid(n: number): boolean {
    const s = String(n);
    const L = s.length;

    for (let baseLen = 1; baseLen <= Math.floor(L / 2); baseLen++) {
      if (L % baseLen !== 0) continue;

      const block = s.slice(0, baseLen);
      const repeats = L / baseLen;

      if (repeats >= 2 && block.repeat(repeats) === s) {
        return true;
      }
    }
    return false;
  }

  return ids.filter(isInvalid).reduce((sum, id) => sum + id, 0);
};

const expectedSecondSolution = '4174379265';

export { expectedFirstSolution, expectedSecondSolution, first, second };
