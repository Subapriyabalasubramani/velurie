import styled from "styled-components";

export const Wrapper = styled.div`
  padding: 4rem 0;
  min-height: 70vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const EmptyState = styled.div`
  text-align: center;

  h2 {
    font-size: 2.5rem;
    color: #222;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1.2rem;
    color: #555;
    margin-bottom: 1.5rem;
  }

  button {
    background: #111;
    color: #fff;
    border: none;
    padding: 0.9rem 2rem;
    font-size: 1rem;
    border-radius: 8px;
    cursor: pointer;
    transition: 0.2s;

    &:hover {
      background: #333;
    }
  }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 2rem;
  justify-content: space-between;
`;

export const Left = styled.div`
  flex: 2.2;
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
`;

export const Right = styled.div`
  flex: 1;
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  height: fit-content;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
`;

export const Title = styled.h2`
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  color: #111;
`;
