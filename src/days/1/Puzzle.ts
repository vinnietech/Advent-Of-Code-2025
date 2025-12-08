function modulo(n: number, m: number) {
  return ((n % m) + m) % m;
}

const DIAL_SIZE = 100;

const first = (input: string) => {
  const rotations = input.split('\n').map((line) => {
    return [line[0], Number(line.slice(1))] as const;
  });

  let dialPosition: number = 50;
  let timesPointingZero: number = 0;

  for (const [direction, steps] of rotations) {
    if (direction === 'R') {
      dialPosition = modulo(dialPosition + steps, DIAL_SIZE);
    } else if (direction === 'L') {
      dialPosition = modulo(dialPosition - steps, DIAL_SIZE);
    }

    if (dialPosition === 0) {
      timesPointingZero++;
    }
  }

  return timesPointingZero;
};

const expectedFirstSolution = 3;

const countRightZeros = (p: number, s: number) => {
  let first = (DIAL_SIZE - p) % DIAL_SIZE;
  if (first === 0) first = DIAL_SIZE;
  if (first > s) return 0;
  return 1 + Math.floor((s - first) / DIAL_SIZE);
};

const countLeftZeros = (p: number, s: number) => {
  let first = p % DIAL_SIZE;
  if (first === 0) first = DIAL_SIZE;
  if (first > s) return 0;
  return 1 + Math.floor((s - first) / DIAL_SIZE);
};

const second = (input: string) => {
  const rotations = input.split('\n').map((line) => {
    return [line[0], Number(line.slice(1))] as const;
  });

  let dialPosition: number = 50;
  let timesPointingZero: number = 0;

  for (const [direction, steps] of rotations) {
    if (direction === 'R') {
      timesPointingZero += countRightZeros(dialPosition, steps);
      dialPosition = modulo(dialPosition + steps, DIAL_SIZE);
    } else if (direction === 'L') {
      timesPointingZero += countLeftZeros(dialPosition, steps);
      dialPosition = modulo(dialPosition - steps, DIAL_SIZE);
    }
  }

  return timesPointingZero;
};

const expectedSecondSolution = 6;

export { expectedFirstSolution, expectedSecondSolution, first, second };
