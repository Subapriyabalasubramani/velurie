import {
  HeaderWrapper,
  HeaderContainer,
  Logo,
  Nav,
  NavItem,
  Right,
  AuthBtn,
  CartIcon,
  UserMenuWrapper,
  UserMenu,
  SearchBox,
  SearchIconWrapper,
} from "./Header.styles";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, User, LogOut, Search } from "lucide-react";
import { useCart } from "../../../context/cart/useCart";
import { useAuth } from "../../../context/auth/useAuth";
import { useState } from "react";
import { useSearch } from "../../../context/search/useSearch";

const Header = () => {
  const { state: cartState } = useCart();
  const { state: authState, dispatch } = useAuth();
  const [openMenu, setOpenMenu] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { state: searchState, setQuery } = useSearch();

  const totalItems = cartState.items.reduce((sum, i) => sum + i.quantity, 0);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/");
  };

  const hideSearch =
    location.pathname.includes("cart") ||
    location.pathname.includes("checkout") ||
    location.pathname.includes("order-success");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    navigate("/"); // always search on homepage
  };

  const categories = [
    { label: "Makeup", path: "/category/makeup" },
    { label: "Skin", path: "/category/skin" },
    { label: "Hair", path: "/category/hair" },
    { label: "Fragrance", path: "/category/fragrance" },
    { label: "Bath & Body", path: "/category/bath-body" },
    { label: "Tools & Appliances", path: "/category/tools" },
  ];

  return (
    <HeaderWrapper>
      <HeaderContainer>
        <Logo onClick={() => navigate("/")}>Velurie</Logo>
        {!hideSearch && (
          <SearchBox>
            <input
              type="text"
              placeholder="Search products"
              value={searchState.query}
              onChange={handleSearch}
            />
            <SearchIconWrapper>
              <Search size={18} />
            </SearchIconWrapper>
          </SearchBox>
        )}

        <Nav>
          {categories.map((cat) => (
            <NavItem key={cat.path} onClick={() => navigate(cat.path)}>
              {cat.label}
            </NavItem>
          ))}
        </Nav>

        <Right>
          {!authState.isAuthenticated ? (
            <Link to="/signup">
              <AuthBtn>
                <User size={20} strokeWidth={1.75} />
                Sign Up
              </AuthBtn>
            </Link>
          ) : (
            <UserMenuWrapper>
              <span
                className="user-name"
                onClick={() => setOpenMenu((prev) => !prev)}
              >
                <User size={20} /> Hello, {authState.user?.name}
              </span>

              {openMenu && (
                <UserMenu>
                  <button onClick={handleLogout}>
                    <LogOut size={18} />
                    Logout
                  </button>
                </UserMenu>
              )}
            </UserMenuWrapper>
          )}

          <Link to="/cart">
            <CartIcon>
              <ShoppingCart size={22} strokeWidth={1.75} />
              {totalItems > 0 && <span className="count">{totalItems}</span>}
            </CartIcon>
          </Link>
        </Right>
      </HeaderContainer>
    </HeaderWrapper>
  );
};

export default Header;
