import { cloneElement, createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import useOutsideClick from "../hooks/useOutsideClick";
import { HiXCircle, HiXMark } from "react-icons/hi2";
import styled from "styled-components";
import Button from "./Button";

const StyledDialog = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  background-color: var(--color-sky-0);
  box-shadow: var(--shadow-sm);
  display: flex;
  justify-content: center;
  align-items: center;
  backdrop-filter: rgba(0, 0, 0, 0.2);
  transform: translate(-50%, -50%);
  transition: all 0.5s ease-in-out;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;
  transition: all 0.5s;
`;

const StyledContent = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: end;
`;
const ModalContext = createContext();
function Modal({ children }) {
  const [modalName, setModalName] = useState("");
  const open = (modal) => setModalName(modal);
  const close = () => setModalName("");

  return (
    <ModalContext.Provider value={{ open, close, modalName }}>
      {children}
    </ModalContext.Provider>
  );
}
function Open({ children, modal }) {
  const { open } = useContext(ModalContext);
  return cloneElement(children, { onClick: () => open(modal) });
}
function Close({ children }) {
  const { close } = useContext(ModalContext);
  return cloneElement(children, { onClick: close });
}

function Dialog({ children, name }) {
  const { close, modalName } = useContext(ModalContext);
  const ref = useOutsideClick(close);
  if (name !== modalName) return null;
  return createPortal(
    <Overlay>
      <StyledDialog ref={ref}>
        <StyledContent>
          <Button onClick={close} $variation="glass">
            <HiXMark size={24} />
          </Button>
          {children}
        </StyledContent>
      </StyledDialog>
    </Overlay>,
    document.querySelector("#modal")
  );
}

Modal.Open = Open;
Modal.Close = Close;
Modal.Window = Dialog;
export default Modal;
