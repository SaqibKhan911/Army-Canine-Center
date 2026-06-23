import { useCallback } from "react";

export function usePrint() {
  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return { handlePrint };
}
