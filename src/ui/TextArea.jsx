import styled from "styled-components";

const Textarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  font-size: 1.4rem;
  padding: 1rem;
  border-radius: var(--border-radius-sm);
  border: 1px solid var(--color-slate-300);
  resize: vertical;
`;
export default Textarea;