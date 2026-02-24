import { css } from 'styled-components';

export const flexCenter = css`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const flexBetween = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const flexColumn = css`
  display: flex;
  flex-direction: column;
`;

export const gridCenter = css`
  display: grid;
  place-items: center;
`;

export const absoluteCover = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;

export const glassMorphism = css`
  background: ${({ theme }) => theme.colors.surface};
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

export const textGradient = css`
  background: ${({ theme }) => theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const hoverLift = css`
  transition: ${({ theme }) => theme.animations.transition};
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

export const hoverGlow = css`
  transition: ${({ theme }) => theme.animations.transition};
  &:hover {
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }
`;

export const sectionPadding = css`
  padding: ${({ theme }) => theme.spacing.xxxl} 0;
`;

export const responsiveFont = (desktop, tablet, mobile) => css`
  font-size: ${desktop};
  @media screen and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: ${tablet};
  }
  @media screen and (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: ${mobile};
  }
`;