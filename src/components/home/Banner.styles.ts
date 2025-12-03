// HomeHeroBanner.styles.ts
import styled from "styled-components";

export const BannerWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 2rem 0;
`;

export const BannerImage = styled.img`
  width: 100%;
  max-width: 1400px; 
  border-radius: 12px;
  object-fit: cover;
  cursor: pointer;

  @media (max-width: 768px) {
    border-radius: 0;
  }
`;
