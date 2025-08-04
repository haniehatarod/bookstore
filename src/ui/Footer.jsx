import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaInstagram, FaTwitter } from "react-icons/fa";

const FooterContainer = styled.footer`
  background-color: var(--color-slate-50);
  padding: 2rem 3rem;
  font-size: 1.4rem;
  color: var(--color-slate-600);
  margin-top: auto;
  min-height: 20rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  a {
    color: var(--color-sky-600);
    text-decoration: none;
    margin: 0 0.5rem;
  }

  a:hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    font-size: 1.2rem;
    padding: 2rem 1rem;
  }
`;

export default function Footer() {
  return (
    <FooterContainer>
      <p>© {new Date().getFullYear()} BookStore. All rights reserved.</p>
      <p>
        Contact us at <a href="mailto:support@Test.com">support@Test.com</a>
      </p>
      <p>
        Follow us :
        <Link to="https://twitter.com">
          <FaTwitter />
        </Link>
        |
        <Link to="https://instagram.com">
          <FaInstagram />
        </Link>
      </p>
    </FooterContainer>
  );
}
