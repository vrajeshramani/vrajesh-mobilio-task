import React from "react";

const  SearchBar = ({ value, onChange }) => {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="search-bar">
      <label className="search-label" htmlFor="user-search">
        <span className="search-title">Search</span>
        <span className="search-subtitle">
          Filter users by <strong>name</strong>, <strong>email</strong>, or <strong>company</strong>
        </span>
      </label>

      <div className="search-input-wrapper">
        <span className="search-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </span>
        <input
          id="user-search"
          type="text"
          placeholder="Type to search…"
          value={value}
          onChange={handleChange}
          aria-describedby="search-helper"
        />
        {value && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClear}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <small id="search-helper" className="search-helper">
        Search results are debounced by the parent component.
      </small>
    </div>
  );
}

export default React.memo(SearchBar);
