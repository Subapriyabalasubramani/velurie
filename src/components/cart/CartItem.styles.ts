import styled from "styled-components";

const ItemCard = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr 20px;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid #eee;
  border-radius: 10px;
  position: relative;
`;

const Image = styled.div`
  img {
    width: 100%;
    border-radius: 10px;
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Brand = styled.p`
  font-size: 0.85rem;
  color: #666;
  margin: 0;
`;

const Title = styled.h4`
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
`;

const Price = styled.div`
  font-size: 1rem;
  font-weight: bold;
`;

const Remove = styled.button`
  border: none;
  background: none;
  font-size: 1.1rem;
  cursor: pointer;
  opacity: 0.5;

  &:hover {
    opacity: 1;
  }
`;

const Box = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
  border: 1px solid #ddd;
  width: fit-content;
  border-radius: 8px;
  padding: 0.3rem 0.6rem;
`;

const Btn = styled.button`
  border: none;
  background: transparent;
  font-size: 1.2rem;
  cursor: pointer;
`;

const Value = styled.div`
  min-width: 20px;
  text-align: center;
  font-size: 1rem;
`;

const PriceBox = styled.div`
  padding: 1.2rem;
  border: 1px solid #eee;
  border-radius: 12px;
`;

const PriceTitle = styled.h3`
  margin-bottom: 1rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 0.5rem 0;
`;

const Total = styled(Row)`
  font-weight: bold;
  margin-top: 1rem;
`;

const CheckoutBtn = styled.button`
  width: 100%;
  margin-top: 1.5rem;
  padding: 0.8rem;
  background: #000;
  color: white;
  border-radius: 8px;
  border: none;
  cursor: pointer;
`;

export {
    ItemCard,
    Image,
    Info,
    Brand,
    Title,
    Price,
    Remove,
    Box,
    Btn,
    Value,
    PriceBox,
    PriceTitle,
    Row,
    Total,
    CheckoutBtn 
}