import { useState } from "react";

export function useTestToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((prev) => !prev);

  return { on, toggle };
}
