import { Option } from './Option';
import type { OptionGroupProps } from './types';
import { cn } from '../../utils/classNames';

export const OptionGroup = ({
  group,
  selectedValues = [],
  focusedValue,
  multiple = false,
  renderOption,
  onOptionClick,
  className,
}: OptionGroupProps) => {
  const groupClasses = cn(className);

  return (
    <div className={groupClasses}>
      <div className="px-md py-sm text-sm font-medium text-md-on-surface-variant bg-md-surface-variant border-b border-md-outline-variant">{group.label}</div>
      <div>
        {group.options.map((option) => (
          <Option
            key={option.value}
            option={option}
            selected={selectedValues.includes(option.value)}
            focused={option.value === focusedValue}
            multiple={multiple}
            render={renderOption}
            onClick={() => onOptionClick?.(option)}
            className="pl-lg"
          />
        ))}
      </div>
    </div>
  );
};
