import styled from "styled-components";

const Card = styled.div`
  background: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  transition: 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 240px;
  overflow: hidden;
  background: #f4f4f4;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Info = styled.div`
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: #111;
`;

const Brand = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: #555;
`;

const Price = styled.p`
  margin: 0;
  font-weight: 600;
  font-size: 1rem;
  color: #111;
`;

const OldPrice = styled.span`
  text-decoration: line-through;
  color: #777;
  margin-left: 6px;
  font-size: 0.85rem;
`;

const Rating = styled.span`
  font-size: 0.85rem;
  color: #f59e0b;
`;

const Wrapper = styled.div`
  width: 100%;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);  /* 4 per row */
  gap: 1.5rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export {
    Card,
    ImageWrapper,
    Info,
    Title,
    Brand,
    Price,
    OldPrice,
    Rating,
    Wrapper,
    Grid
}
