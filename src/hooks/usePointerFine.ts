import { useEffect, useState } from "react";

/**
 * True only for precise pointers (mouse / trackpad). Touch devices never get
 * the custom cursor or magnetic hover behaviour.
 */
export const usePointerFine = () => {
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isFine;
};
