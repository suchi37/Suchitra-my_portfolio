import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaArrowDown } from 'react-icons/fa';
import Button from '../common/Button';
import { fadeInUp, fadeInLeft, fadeInRight } from '../../utils/animations';
import profileImage from '../../assets/images/profile.jpg';

const Hero = () => {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <HeroSection id="home">
      <HeroContainer className="container">
        <HeroContent>
          <motion.div
            variants={fadeInLeft}
            initial="initial"
            animate="animate"
          >
            <Greeting>Hello, I'm</Greeting>
            <Name>
              Suchitra <Highlight>Bander</Highlight>
            </Name>
            <Title>Full Stack Developer</Title>
            <Description>
              I create beautiful, responsive websites and applications
              with modern technologies and best practices. Specialized in
              React.js, Node.js.
            </Description>
          </motion.div>

          <ButtonGroup
            as={motion.div}
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              Hire Me
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            >
              View Work
            </Button>
          </ButtonGroup>

          <SocialLinks
            as={motion.div}
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <SocialLink
              href="https://github.com/suchi37"
              target="_blank"
              rel="noopener noreferrer"
              as={motion.a}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub />
            </SocialLink>
            <SocialLink
              href="https://linkedin.com/in/suchitra-bander-030236314"
              target="_blank"
              rel="noopener noreferrer"
              as={motion.a}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaLinkedin />
            </SocialLink>
          </SocialLinks>
        </HeroContent>

        <HeroImage
          as={motion.div}
          variants={fadeInRight}
          initial="initial"
          animate="animate"
        >
          <ImageWrapper
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img src={profileImage} alt="suchitra" />
            <ImageGlow />
          </ImageWrapper>
        </HeroImage>
      </HeroContainer>

      <ScrollIndicator
        as={motion.div}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={scrollToNext}
      >
        <FaArrowDown />
      </ScrollIndicator>
    </HeroSection>
  );
};

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
`;

const HeroContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: center;
  width: 100%;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const HeroContent = styled.div`
  color: ${({ theme }) => theme.colors.text};
`;

const Greeting = styled.p`
  font-size: 1.2rem;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
  letter-spacing: 2px;
`;

const Name = styled.h1`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const Highlight = styled.span`
  background: ${({ theme }) => theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Title = styled.h2`
  font-size: clamp(1.5rem, 3vw, 2rem);
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Description = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 500px;
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    margin: 0 auto ${({ theme }) => theme.spacing.xl};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: center;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    justify-content: center;
  }
`;

const SocialLink = styled.a`
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.8rem;
  transition: ${({ theme }) => theme.animations.transition};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const HeroImage = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ImageWrapper = styled(motion.div)`
  width: 100%;
  max-width: 400px;
  position: relative;
  cursor: pointer;

  img {
    width: 100%;
    height: auto;
    border-radius: ${({ theme }) => theme.borderRadius.xl};
    box-shadow: ${({ theme }) => theme.shadows.xl};
    position: relative;
    z-index: 1;
  }
`;

const ImageGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: ${({ theme }) => theme.colors.gradient};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  filter: blur(30px);
  opacity: 0.5;
  z-index: 0;
  animation: pulse 3s ease infinite;

  @keyframes pulse {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.05); }
  }
`;

const ScrollIndicator = styled(motion.div)`
  position: absolute;
  bottom: ${({ theme }) => theme.spacing.xl};
  left: 50%;
  transform: translateX(-50%);
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.5rem;
  cursor: pointer;
  animation: bounce 2s ease infinite;
  z-index: 2;

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
    40% { transform: translateY(-20px) translateX(-50%); }
    60% { transform: translateY(-10px) translateX(-50%); }
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export default Hero;