import { Link } from "react-router-dom";
import { BannerWrapper, BannerImage } from "./Banner.styles";

const Banner = () => {
  return (
    <BannerWrapper>
      <Link to="/category/skin">
        <BannerImage
          src="/productImages/banner/plum.jpg" 
          alt="Shop Skin Category"
        />
      </Link>
    </BannerWrapper>
  );
};

export default Banner;
