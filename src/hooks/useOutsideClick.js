import React, { useEffect, useRef } from "react";

export default function useOutsideClick(close ) {
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        close();
      }
    }
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [close]);
  return ref;
}
//  const ref = useRef();
//   useEffect(() => {
//     const dialog = ref.current;
//     if (name === modalName) {
//       if (dialog && !dialog.open) {
//         dialog.showModal();
//       }
//     }
//      else {
//         if (dialog?.open) dialog.close();
//       }
//   }, [modalName, name]);