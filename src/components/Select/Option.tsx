import type { OptionProps } from './types';
import { cn } from '../../utils/classNames';

export const Option = ({
  option,
  selected = false,
  focused = false,
  multiple = false,
  render,
  onClick,
  className,
}: OptionProps) => {
  const handleClick = () => {
    if (!option.disabled) {
      onClick?.();
    }
  };

  const optionClasses = cn(
    'flex items-center px-md py-sm text-base text-md-on-surface cursor-pointer transition-all duration-200',
    'hover:bg-md-surface-variant',
    selected && 'bg-md-primary-container text-md-on-primary-container',
    focused && 'bg-md-surface-variant',
    option.disabled && 'opacity-60 cursor-not-allowed hover:bg-transparent',
    className,
  );

  const content = render ? render(option) : option.label;

  return (
    <div
      className={optionClasses}
      onClick={handleClick}
      role="option"
      aria-selected={selected}
      aria-disabled={option.disabled}
      data-value={option.value}
    >
      {multiple && (
        <div className="mr-sm">
          <input
            type="checkbox"
            checked={selected}
            onChange={() => {}} // Handled by parent onClick
            tabIndex={-1}
            aria-hidden="true"
            className="w-4 h-4 accent-md-primary"
          />
        </div>
      )}
      <div className="flex-1">{content}</div>
    </div>
  );
};
