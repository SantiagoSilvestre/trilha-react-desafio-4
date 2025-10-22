import styled from 'styled-components';
import { IButtonStyledDisabled } from './types';

export const ButtonContainer = styled.button<IButtonStyledDisabled>`
  background-color: #81259D;
  border: 1px solid #81259D;
  border-radius: 22px;
  color: #fff;
  padding: 10px 20px;
  font-size: 18px;
  font-weight: 700;
  width: 100%;
  margin: 20px 0px;
  cursor: pointer;
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
`;