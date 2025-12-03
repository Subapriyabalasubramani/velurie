import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const LoaderWrapper = styled.div`
  width: 100%;
  height: 250px;

  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Spinner = styled.div`
  width: 45px;
  height: 45px;
  border: 4px solid #eee;
  border-top-color: #111;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;
