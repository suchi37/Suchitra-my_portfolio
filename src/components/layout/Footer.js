import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/suchi37', label: 'GitHub' },
    { icon: FaLinkedin, url: 'https://linkedin.com/in/suchitra-bander-030236314', label: 'LinkedIn' },
    { icon: FaEnvelope, url: 'mailto:suchitrabander@gmail.com', label: 'Email' }
  ];

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <FooterContainer
      as={motion.footer}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <FooterWave>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="currentColor" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </FooterWave>

      <FooterContent>
        <FooterGrid>
          <FooterSection>
            <FooterLogo>Portfolio</FooterLogo>
            <FooterDescription>
              Creating amazing digital experiences with modern web technologies.
              Let's build something great together!
            </FooterDescription>
            <SocialLinks>
              {socialLinks.map((social, index) => (
                <SocialLink
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  as={motion.a}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon />
                </SocialLink>
              ))}
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Quick Links</FooterTitle>
            <QuickLinks>
              {quickLinks.map((link, index) => (
                <QuickLink
                  key={index}
                  href={`#${link.id}`}
                  as={motion.a}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.name}
                </QuickLink>
              ))}
            </QuickLinks>
          </FooterSection>

          <FooterSection>
            <FooterTitle>Contact Info</FooterTitle>
            <ContactInfo>
              <ContactItem
                as={motion.div}
                whileHover={{ x: 5 }}
              >
                <FaEnvelope />
                <span>suchitrabander@gmail.com</span>
              </ContactItem>
              <ContactItem
                as={motion.div}
                whileHover={{ x: 5 }}
              >
                <FaPhone />
                <span>+91 6366035810</span>
              </ContactItem>
              <ContactItem
                as={motion.div}
                whileHover={{ x: 5 }}
              >
                <FaMapMarkerAlt />
                <span>Hebbal, Bengaluru</span>
              </ContactItem>
            </ContactInfo>
          </FooterSection>
        </FooterGrid>

        <FooterBottom>
          <Copyright>
            &copy; {currentYear} Your Name. All rights reserved.
          </Copyright>
          <MadeWith>
            Made with <FaHeart /> using React.js
          </MadeWith>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

const FooterContainer = styled.footer`
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  position: relative;
  margin-top: ${({ theme }) => theme.spacing.xxxl};
`;

const FooterWave = styled.div`
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  line-height: 0;
  transform: rotate(180deg);

  svg {
    position: relative;
    display: block;
    width: calc(100% + 1.3px);
    height: 60px;
    color: ${({ theme }) => theme.colors.surface};
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg};
  position: relative;
  z-index: 1;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const FooterSection = styled.div`
  color: ${({ theme }) => theme.colors.text};
`;

const FooterLogo = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  background: ${({ theme }) => theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const FooterDescription = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: ${({ theme }) => theme.animations.transition};
  font-size: 1.2rem;

  &:hover {
    background: ${({ theme }) => theme.colors.gradient};
    transform: translateY(-3px);
  }
`;

const FooterTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 40px;
    height: 2px;
    background: ${({ theme }) => theme.colors.gradient};
    border-radius: ${({ theme }) => theme.borderRadius.full};
  }
`;

const QuickLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const QuickLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: ${({ theme }) => theme.animations.transition};
  width: fit-content;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateX(5px);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  transition: ${({ theme }) => theme.animations.transition};

  svg {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 1.1rem;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const FooterBottom = styled.div`
  padding-top: ${({ theme }) => theme.spacing.lg};
  border-top: 1px solid ${({ theme }) => theme.colors.surfaceHover};
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Copyright = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  font-size: 0.95rem;
`;

const MadeWith = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 0.9rem;

  svg {
    color: #ff6b6b;
    animation: heartbeat 1.5s ease infinite;
  }

  @keyframes heartbeat {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }
`;

export default Footer;