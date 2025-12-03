import styled from "styled-components";

const FooterWrapper = styled.footer`
  width: 100%;
  background-color: #ffffff;
  border-top: 1px solid #e5e7eb;
  margin-top: 2rem;
`;

const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 1rem;

  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;

  gap: 1rem;
  font-size: 0.85rem;
  color: #4b5563;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
`;

export { FooterWrapper, FooterContainer, Section };