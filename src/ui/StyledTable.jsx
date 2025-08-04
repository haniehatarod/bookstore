import styled from "styled-components";

export const Table = styled.table`
  width: 100%;
  border-collapse: separate;
  border: 1px solid var(--color-slate-200);
  border-radius: var(--border-radius-sm);
  padding: 1rem;

  td,
  th {
    padding: 8px 10px;
    text-align: center;
    font-size: 1.3rem;
    color: var(--color-slate-700);
  }

  @media (max-width: 767px) {
    thead {
      display: none;
    }

    tr {
      display: block;
      margin-bottom: 1rem;
      border-radius: var(--border-radius-sm);
      border: 1px solid var(--color-slate-300);
      padding: 0.5rem;
    }

    td {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border-bottom: 1px solid var(--color-slate-300);
    }

    td::before {
      content: attr(data-label);
      font-weight: bold;
      color: var(--color-slate-600);
    }

    td:last-child {
      border-bottom: none;
    }
  }
`;

export const TableHead = styled.thead`
  display: table-header-group;

  tr {
    background-color: var(--color-slate-100);
    box-shadow: inset 0 -1px 0 #eee;
  }

  th {
    font-weight: bold;
  }
`;

export const TableBody = styled.tbody``;
