
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The content of the button. This can be text, other React components, etc.
   */
  children: React.ReactNode;
  /**
   * Optional click handler.
   */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * The type of the button (e.g., 'button', 'submit', 'reset'). Defaults to 'button'.
   */
  type?: 'button' | 'submit' | 'reset';
  /**
   * If true, the button will be disabled.
   */
  disabled?: boolean;
  /**
   * Optional CSS class name for custom styling.
   */
  className?: string;
  /**
   * Optional inline style for the button.
   */
  style?: React.CSSProperties;
}

/**
 * A reusable Button component.
 * It supports standard HTML button attributes and can be customized via props.
 */
const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  style = {},
  ...rest
}) => {
  const baseStyle: React.CSSProperties = {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    backgroundColor: disabled ? '#cccccc' : '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    outline: 'none',
    transition: 'background-color 0.2s ease-in-out',
    ...style, // Allow overriding base styles with passed style prop
  };

  const hoverStyle: React.CSSProperties = disabled ? {} : {
    ':hover': {
      backgroundColor: '#0056b3',
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`react-bits-button ${className}`}
      style={baseStyle}
      {...rest} // Spread any other standard button props
    >
      {children}
    </button>
  );
};

export default Button;
