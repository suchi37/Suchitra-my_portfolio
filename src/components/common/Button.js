import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick,
  disabled = false,
  type = 'button',
  fullWidth = false,
  icon,
  ...props 
}) => {
  return (
    <StyledButton
      as={motion.button}
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      type={type}
      fullWidth={fullWidth}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {icon && <IconWrapper>{icon}</IconWrapper>}
      {children}
    </StyledButton>
  );
};

const StyledButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  font-weight: 600;
  transition: ${({ theme }) => theme.animations.transition};
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  opacity: ${({ disabled }) => disabled ? 0.6 : 1};
  width: ${({ fullWidth }) => fullWidth ? '100%' : 'auto'};

  /* Variants */
  ${({ variant, theme }) => {
    switch (variant) {
      case 'primary':
        return `
          background: ${theme.colors.gradient};
          color: ${theme.colors.text};
          border: none;
          &:hover:not(:disabled) {
            background: ${theme.colors.gradientHover};
            box-shadow: ${theme.shadows.glow};
          }
        `;
      case 'secondary':
        return `
          background: transparent;
          color: ${theme.colors.text};
          border: 2px solid ${theme.colors.primary};
          &:hover:not(:disabled) {
            background: ${theme.colors.primary};
            color: ${theme.colors.text};
          }
        `;
      case 'outline':
        return `
          background: transparent;
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.surfaceHover};
          &:hover:not(:disabled) {
            background: ${theme.colors.surface};
          }
        `;
      default:
        return '';
    }
  }}

  /* Sizes */
  ${({ size, theme }) => {
    switch (size) {
      case 'sm':
        return `
          padding: ${theme.spacing.xs} ${theme.spacing.md};
          font-size: 0.875rem;
        `;
      case 'md':
        return `
          padding: ${theme.spacing.sm} ${theme.spacing.lg};
          font-size: 1rem;
        `;
      case 'lg':
        return `
          padding: ${theme.spacing.md} ${theme.spacing.xl};
          font-size: 1.125rem;
        `;
      default:
        return '';
    }
  }}
`;

const IconWrapper = styled.span`
  display: flex;
  align-items: center;
  font-size: 1.2em;
`;

export default Button;