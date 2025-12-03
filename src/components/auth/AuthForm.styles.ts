import styled from "styled-components";

export const FormWrapper = styled.div`
  max-width: 420px;
  margin: 4rem auto;
  padding: 2.5rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  color: #111;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.9rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #333;
  }
`;

export const Button = styled.button`
  width: 100%;
  background: #111;
  color: #fff;
  padding: 0.9rem;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #333;
  }
`;

export const RedirectText = styled.p`
  text-align: center;
  margin-top: 1rem;

  a {
    color: #111;
    font-weight: 600;
  }
`;
