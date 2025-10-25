export type PillButtonVariant = 'primary' | 'secondary' | 'outline';

export interface PillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PillButtonVariant;
}

