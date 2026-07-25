interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'green';
  size?: 'sm' | 'md' | 'lg';
}

export default function CTAButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
}: CTAButtonProps) {
  const baseStyles =
    'inline-block rounded font-semibold transition-colors no-underline';

  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    green: 'bg-green-600 text-white hover:bg-green-700',
  };

  const sizeStyles = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {children}
    </a>
  );
}
