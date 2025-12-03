import styled from "styled-components";

export const PageWrapper = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 2rem;
  min-height: 70vh;
`;

export const PageTitle = styled.h2`
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  text-transform: uppercase;
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  justify-content: center;
  align-items: start;
  gap: 2rem;
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
`;


export const EmptyMessage = styled.p`
  font-size: 1.1rem;
  color: #777;
`;
