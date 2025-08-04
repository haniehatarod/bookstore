import React from "react";
import styled from "styled-components";
const StyledSearch = styled.form`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem;
`;
const Input = styled.input`
  width: 50%;
  padding: 0.5rem 1.3rem;
  border-radius: 25px;
  border: 2px solid var(--color-sky-700);
  &::placeholder {
    font-size: 1.5rem;
    font-weight: 500;
    font-family: monospace;
    padding-left: 1rem;
    align-self: center;
  }
  @media (max-width: 768px) {
    padding: 0.5rem 1rem;
    &::placeholder {
      font-size: 1.1rem;
      font-weight: 400;
      padding-left: 0.2rem;
    }
  }
`;
export default function Search({ search, onChange }) {
  return (
    <StyledSearch onSubmit={(e) => e.preventDefault()}>
      <Input
        type="search"
        id="search"
        placeholder="Search Books,authors..."
        value={search}
        onChange={onChange}
      />
    </StyledSearch>
  );
}
