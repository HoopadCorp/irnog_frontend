// Draw without replacement from the first slot of every round.
export function* rotatePaths(paths, random = Math.random) {
  while (true) {
    const pending = paths.slice();
    while (pending.length) {
      const i = Math.floor(random() * pending.length);
      yield pending.splice(i, 1)[0];
    }
  }
}
