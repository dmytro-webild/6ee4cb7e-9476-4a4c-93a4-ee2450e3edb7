export function frameBudget() {
  let scale = 1;
  let history: number[] = [];
  return {
    scale: () => scale,
    measure: (dt: number) => {
      history.push(dt);
      if (history.length > 30) history.shift();
      const avg = history.reduce((a, b) => a + b, 0) / history.length;
      if (avg > 35 && scale > 0.5) {
        scale *= 0.85;
        history = [];
        return true;
      }
      return false;
    },
  };
}
