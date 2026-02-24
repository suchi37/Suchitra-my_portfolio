import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  variant = 'default',
  padding = 'lg',
  onClick,
  hoverable = true,
  ...props 
}) => {
  return (
    <StyledCard
      as={motion.div}
      variant={variant}
      padding={padding}
      onClick={onClick}
      hoverable={hoverable}
      whileHover={hoverable ? { 
        y: -10,
        transition: { duration: 0.3 }
      } : {}}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </StyledCard>
  );
};

const StyledCard = styled(motion.div)`
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  transition: ${({ theme }) => theme.animations.transition};
  cursor: ${({ onClick }) => onClick ? 'pointer' : 'default'};

  /* Variants */
  ${({ variant, theme }) => {
    switch (variant) {
      case 'default':
        return `
          background: ${theme.colors.surface};
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        `;
      case 'gradient':
        return `
          background: ${theme.colors.gradient};
          color: ${theme.colors.text};
        `;
      case 'outlined':
        return `
          background: transparent;
          border: 2px solid ${theme.colors.primary};
        `;
      default:
        return '';
    }
  }}

  /* Padding */
  ${({ padding, theme }) => {
    switch (padding) {
      case 'none':
        return 'padding: 0;';
      case 'sm':
        return `padding: ${theme.spacing.sm};`;
      case 'md':
        return `padding: ${theme.spacing.md};`;
      case 'lg':
        return `padding: ${theme.spacing.lg};`;
      case 'xl':
        return `padding: ${theme.spacing.xl};`;
      default:
        return `padding: ${theme.spacing.lg};`;
    }
  }}

  ${({ hoverable, theme }) => hoverable && `
    &:hover {
      box-shadow: ${theme.shadows.lg};
      background: ${theme.colors.surfaceHover};
    }
  `}
`;

export default Card;