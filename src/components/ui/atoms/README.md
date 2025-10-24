# Atoms

Basic building blocks of the UI. These are the smallest, most fundamental components.

## Components to Build

- [ ] **Button** - Primary, secondary, outline, ghost variants
- [ ] **Input** - Text, email, password, number inputs
- [ ] **Label** - Form labels
- [ ] **Typography** - Heading, Text, Caption components
- [ ] **Badge** - Status badges and chips
- [ ] **Avatar** - User avatars with fallback
- [ ] **Icon** - Icon wrapper component
- [ ] **Spinner** - Loading spinner
- [ ] **Checkbox** - Checkbox input
- [ ] **Radio** - Radio button input
- [ ] **Switch** - Toggle switch
- [ ] **Divider** - Horizontal/vertical divider

## Component Pattern

Each atom should follow this structure:

```typescript
// Button/Button.tsx
'use client';

import { cn } from '@/lib/utils';
import { ButtonProps } from './Button.types';

export const Button = ({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        'base-button-classes',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
};
```

```typescript
// Button/Button.types.ts
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}
```

```typescript
// Button/index.ts
export { Button } from './Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './Button.types';
```

## Usage Example

```tsx
import { Button } from '@/components/ui/atoms';

<Button variant="primary" size="md" onClick={() => {}}>
  Click Me
</Button>
```

