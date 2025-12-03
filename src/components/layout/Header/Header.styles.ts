import styled from "styled-components";

const HeaderWrapper = styled.header`
  width: 100%;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
`;

const HeaderContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.75rem 1rem;

  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  font-weight: 700;
  font-size: 1.4rem;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.6rem;
  align-items: center;
`;

export const NavItem = styled.span`
  cursor: pointer;
  font-size: 0.95rem;
  color: #222;
  transition: 0.2s;

  &:hover {
    color: #000;
    font-weight: 600;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const AuthBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    opacity: 0.75;
  }
`;

const CartIcon = styled.div`
  position: relative;
  cursor: pointer;

  svg {
    display: block;
  }

  .count {
    position: absolute;
    top: -8px;
    right: -8px;
    background: #e63946;  
    color: #fff;
    font-size: 0.7rem;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    pointer-events: none;
  }
`;

export const UserMenuWrapper = styled.div`
  position: relative;

  .user-name {
    cursor: pointer;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 6px;
  }
`;

export const UserMenu = styled.div`
  position: absolute;
  right: 0;
  top: 36px;
  background: white;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  box-shadow: 0px 2px 12px rgba(0,0,0,0.12);
  z-index: 20;

  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  button {
    border: none;
    background: transparent;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-size: .95rem;
    padding: 0.3rem 0;
    color: #333;

    &:hover {
      color: #000;
    }
  }
`;
export const SearchBox = styled.div`
  position: relative;
  width: 260px;

  input {
    width: 100%;
    padding: 0.6rem 2.2rem 0.6rem 0.8rem;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 0.9rem;
    outline: none;

    &:focus {
      border-color: #000;
    }
  }
`;

export const SearchIconWrapper = styled.div`
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  color: #666;
  cursor: pointer;

  svg {
    pointer-events: none; 
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  background: #f4f4f4;
  border: none;
  padding: 0.7rem 2.5rem 0.7rem 1rem;
  border-radius: 8px;
  font-size: 0.95rem;
  outline: none;
`;

export {
    HeaderWrapper,
    HeaderContainer,
    Logo,
    Nav,
    Right,
    AuthBtn,
    CartIcon
}
