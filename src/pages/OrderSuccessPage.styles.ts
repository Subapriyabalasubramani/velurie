import styled from "styled-components";

export const Wrapper = styled.div`
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
`;

export const Box = styled.div`
  padding: 2rem;
  background: #fff;
  width: 500px;
  border-radius: 12px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.12);
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 1rem;
  color: #111;
  font-size: 1.8rem;
`;

export const ItemCard = styled.div`
  display: flex;
  gap: 1rem;
  margin: 1rem 0;
  padding-bottom: 1rem;
  border-bottom: 1px solid #eee;

  img {
    width: 70px;
    height: 70px;
    border-radius: 8px;
    object-fit: cover;
    border: 1px solid #ddd;
  }

  h4 {
    margin: 0;
    font-size: 1rem;
  }

  p {
    margin: 0.3rem 0 0;
    color: #555;
  }
`;

export const Button = styled.button`
  background: #111;
  color: white;
  padding: 0.9rem;
  width: 100%;
  border: none;
  border-radius: 8px;
  margin-top: 1.5rem;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.2s;

  &:hover {
    background: #333;
  }
`;
