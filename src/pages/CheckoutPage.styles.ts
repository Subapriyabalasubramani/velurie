import styled from "styled-components";

export const Wrapper = styled.div`
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 0;
  background: #fafafa;
`;

export const Box = styled.div`
  background: #fff;
  width: 650px; /* wider card */
  padding: 2.5rem;
  border-radius: 14px;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.08);
  position: relative;
`;

export const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.95rem;
  color: #333;
  margin-bottom: 1rem;
  transition: 0.2s;

  &:hover {
    color: #000;
  }
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 2rem;
  font-size: 1.7rem;
  color: #111;
`;

export const Label = styled.label`
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 0.3rem;
  color: #333;
  display: block;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.9rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  margin-bottom: 1.5rem;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #111;
  }
`;

export const PaymentNote = styled.p`
  margin-top: 0.5rem;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
  color: #555;
`;

export const Button = styled.button`
  background: #111;
  color: white;
  padding: 0.95rem;
  width: 100%;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 1.2rem;
  transition: background 0.2s;

  &:hover {
    background: #333;
  }
`;
