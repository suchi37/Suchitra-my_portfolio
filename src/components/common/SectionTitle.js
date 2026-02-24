import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const SectionTitle = ({ 
  title, 
  subtitle,
  align = 'center',
  light = false,
  ...props 
}) => {
  return (
    <TitleContainer
      as={motion.div}
      align={align}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      {...props}
    >
      {subtitle && <Subtitle light={light}>{subtitle}</Subtitle>}
      <Title light={light}>{title}</Title>
      <TitleUnderline />
    </TitleContainer>
  );
};

const TitleContainer = styled.div`
  text-align: ${({ align }) => align};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  position: relative;
`;

const Subtitle = styled.span`
  display: block;
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme, light }) => 
    light ? theme.colors.textSecondary : theme.colors.primary};
`;

const Title = styled.h2`
  font-size: clamp(2rem, 5vw, 2.5rem);
  font-weight: 700;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  color: ${({ theme, light }) => 
    light ? theme.colors.text : theme.colors.text};
  position: relative;
  display: inline-block;
`;

const TitleUnderline = styled.div`
  width: 80px;
  height: 4px;
  background: ${({ theme }) => theme.colors.gradient};
  margin: ${({ align }) => align === 'center' ? '0 auto' : '0'};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.5),
      transparent
    );
    animation: shimmer 2s infinite;
  }

  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;

export default SectionTitle;