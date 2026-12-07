import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function ServiceSelect({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption =
    options.find((opt) => opt.title === value) || options[0];

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="custom-select" ref={containerRef}>
      <button
        type="button"
        id="service"
        className={`custom-select-trigger ${open ? 'open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="custom-select-value">
          <span className="custom-select-dot" />
          <span className="custom-select-text">
            {selectedOption ? selectedOption.title : 'Select an area'}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`custom-select-chevron ${open ? 'rotated' : ''}`}
        />
      </button>

      <div
        className={`custom-select-menu ${open ? 'open' : ''}`}
        role="listbox"
        aria-label="Area of Operation"
      >
        <div className="custom-select-scroll">
          {options.map((opt) => {
            const isSelected = opt.title === value;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`custom-select-option ${isSelected ? 'selected' : ''}`}
                onClick={() => {
                  onChange(opt.title);
                  setOpen(false);
                }}
              >
                <span className="custom-select-option-main">
                  <span className="custom-select-option-title">
                    {opt.title}
                  </span>
                  <span className="custom-select-option-cat">
                    {opt.category}
                  </span>
                </span>
                {isSelected && (
                  <Check size={15} className="custom-select-check" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
