import styled from "styled-components";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
`;

const Flex = styled.div<{
  gap?: string;
  justify?: string;
  align?: string;
}>`
  display: flex;
  gap: ${(p) => p.gap || "1rem"};
  justify-content: ${(p) => p.justify || "flex-start"};
  align-items: ${(p) => p.align || "stretch"};
`;

const Grid = styled.div<{
  min?: string;
}>`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(${(p) => p.min || "200px"}, 1fr)
  );
  gap: 1.2rem;
`;

const Button = styled.button`
  padding: 0.6rem 1rem;
  background-color: #111827;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    opacity: 0.8;
  }
`;

export { Container, Flex, Grid, Button };
