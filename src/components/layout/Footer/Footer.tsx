import { FooterWrapper, FooterContainer, Section } from "./Footer.styles";

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterContainer>
        <Section>
          <strong>Velurie</strong>
          <span>Everyday beauty in every shade.</span>
        </Section>

        <Section>
          © {new Date().getFullYear()} Velurie. Demo store.
        </Section>
      </FooterContainer>
    </FooterWrapper>
  );
};

export default Footer;
