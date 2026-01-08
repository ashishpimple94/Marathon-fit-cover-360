import React, { useState, useRef, useEffect } from 'react';
import { FaChevronDown, FaCheck } from 'react-icons/fa';

const CustomSelect = ({ 
  id, 
  name, 
  value, 
  onChange, 
  options, 
  placeholder = "Select...", 
  required = false,
  className = "" 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const selectRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  const handleSelect = (optionValue) => {
    onChange({ target: { name, value: optionValue } });
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < options.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0) {
          handleSelect(options[highlightedIndex].value);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
      default:
        break;
    }
  };

  return (
    <div 
      ref={selectRef} 
      className={`relative ${className}`}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`w-full px-5 py-4 border-2 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-gradient-to-br from-white via-gray-50/50 to-white backdrop-blur-sm font-semibold cursor-pointer luxury-input shadow-sm hover:shadow-lg ${
          isOpen 
            ? 'border-primary-500 bg-gradient-to-br from-primary-50/30 via-white to-primary-50/30 shadow-lg' 
            : 'border-gray-300 hover:border-primary-400 hover:bg-gradient-to-br hover:from-primary-50/30 hover:via-white hover:to-primary-50/30'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex items-center justify-between">
          <span className={value ? 'text-gray-900' : 'text-gray-400 italic'}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <FaChevronDown 
            className={`w-4 h-4 text-primary-600 transition-transform duration-300 ${
              isOpen ? 'transform rotate-180' : ''
            }`}
          />
        </div>
      </div>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-300 rounded-none shadow-2xl max-h-64 overflow-y-auto custom-dropdown-list"
        >
          {options.map((option, index) => (
            <div
              key={option.value}
              className={`px-5 py-4 cursor-pointer transition-all duration-200 font-semibold border-b border-gray-100 last:border-b-0 ${
                value === option.value
                  ? 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white'
                  : highlightedIndex === index
                  ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-700 border-l-4 border-primary-500'
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-700 hover:border-l-4 hover:border-primary-400'
              }`}
              onClick={() => handleSelect(option.value)}
              onMouseEnter={() => setHighlightedIndex(index)}
            >
              <div className="flex items-center justify-between">
                <span className={value === option.value ? 'font-bold' : ''}>
                  {option.label}
                </span>
                {value === option.value && (
                  <FaCheck className="w-4 h-4 text-white" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hidden select for form submission */}
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="hidden"
      >
        <option value="">{placeholder}</option>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CustomSelect;



