export interface IButtonProps {
    title: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    disabled?: boolean
}

export interface IButtonStyledDisabled extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  disabled?: boolean;
}