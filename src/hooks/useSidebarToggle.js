import { useState } from "react";

export default function useSidebarToggle() {
  const [toggle, setToggle] = useState(false);
  function handleToggle() {
    setToggle((state) => !state);
  }
  return {
    handleToggle,
    toggle,
  };
}
