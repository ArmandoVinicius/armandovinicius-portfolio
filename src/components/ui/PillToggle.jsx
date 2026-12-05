/**
 * Accessible two-option pill toggle rendered as a semantic radiogroup.
 */
export const PillToggle = ({ options, value, onChange, ariaLabel, title, tabIndex = 0 }) => {
  const isFirstActive = value === options[0].value;

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      title={title}
      className="relative flex items-center justify-between bg-gruvbox-card border border-gruvbox-border rounded-full p-1 w-20 h-8 select-none transition-all duration-200 hover:border-gruvbox-yellow/60 shadow-inner"
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 bottom-1 w-8 bg-gruvbox-yellow rounded-full transition-transform duration-300 ease-in-out shadow-sm pointer-events-none ${
          isFirstActive ? 'translate-x-0' : 'translate-x-[36px]'
        }`}
      />

      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={option.ariaLabel}
            tabIndex={tabIndex}
            onClick={() => {
              if (!isSelected) {
                onChange(option.value);
              }
            }}
            className={`relative z-10 flex-1 h-full flex items-center justify-center text-xs font-mono font-bold rounded-full cursor-pointer transition-colors duration-200 focus-visible:outline-none ${
              isSelected ? 'text-gruvbox-nav' : 'text-gruvbox-muted hover:text-gruvbox-fg'
            }`}
          >
            {option.content}
          </button>
        );
      })}
    </div>
  );
};
