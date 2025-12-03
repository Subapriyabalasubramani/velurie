import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  gap: 2rem;
  padding: 2rem 3rem;
  width: 100%;
`;

const ImageBox = styled.div`
  flex: 1;
  max-width: 420px;
  background: #f4f4f4;
  border-radius: 12px;
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const Info = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Brand = styled.p`
  font-size: 1rem;
  font-weight: 600;
  color: #444;
  margin: 0;
`;

const Title = styled.h2`
  font-size: 1.6rem;
  margin: 0;
  color: #111;
`;

const PriceBox = styled.div`
  font-size: 1.2rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const OldPrice = styled.span`
  text-decoration: line-through;
  color: #888;
  font-size: 1rem;
`;

const Rating = styled.div`
  font-size: 1rem;
  position: relative;
  padding-left: 22px;
  color: #333;

  &::before {
    content: "⭐";
    position: absolute;
    left: 0;
    top: 0;
    color: #f5b400;
  }
`;

const Description = styled.p`
  color: #444;
  font-size: 0.95rem;
  line-height: 1.5;
`;

const DetailsList = styled.ul`
  padding-left: 18px;

  li {
    margin-bottom: 0.4rem;
    color: #444;
  }
`;

const AddBtn = styled.button`
  background: #121212;
  color: #fff;
  border: none;
  padding: 0.9rem 2rem;
  font-size: 1rem;
  border-radius: 8px;
  width: fit-content;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    background: #333;
  }
`;

const QuantityBox = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const QtyBtn = styled.button`
  background: #000;
  color: #fff;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #333;
  }
`;

const QtyValue = styled.span`
  font-size: 1.1rem;
  font-weight: 600;
  min-width: 24px;
  text-align: center;
`;
export const GoCartBtn = styled.button`
  background: #111;
  color: #fff;
  border: none;
  padding: 0.9rem 2rem;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    background: #333;
  }
`;


export {
    Wrapper,
    ImageBox,
    Info,
    Brand,
    Title,
    PriceBox,
    OldPrice,
    Rating,
    Description,
    DetailsList,
    AddBtn,
    QuantityBox,
    QtyBtn,
    QtyValue
}