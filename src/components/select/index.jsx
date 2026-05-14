import Select from 'react-select';

const SearchSelect = ({ optionPadding, optionFontSize, ...props }) => {
  const customStyles = {
    menuPortal: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (defaultStyles, state) => {
      return {
        ...defaultStyles,
        cursor: state.isDisabled ? "not-allowed" : "pointer",
        padding: optionPadding || "7px 10px",
        fontSize: optionFontSize || "13px",
        // Background color logic
        backgroundColor: state.isDisabled ? "#f5f5f5" : state.isSelected ? "#45025e" : state.isFocused ? "#45025e2e" : "#ffffff",
        // Text color logic
        color: state.isDisabled ? "#999" : state.isSelected ? "#ffffff" : "#222222",
        // Hover override
        "&:hover": !state.isDisabled ? { backgroundColor: state.isSelected ? "#45025e" : "#45025e2e", color: state.isSelected ? "#ffffff" : "#222222", } : {},
      };
    },
  };

  return (
    <>
      <Select
        defaultValue={props?.defaultValue}
        components={props?.components}
        options={props?.options}
        onChange={props?.onChange}
        value={props?.value}
        onInputChange={props.onInputChange}
        getOptionLabel={props?.getOptionLabel}
        getOptionValue={props?.getOptionValue}
        isDisabled={props?.isDisabled}
        isMulti={props?.isMulti}
        isSearchable={props?.isSearchable}
        styles={customStyles}
        hideSelectedOptions={props.hideSelectedOptions}
        isLoading={props.isLoading}
        // menuPlacement="auto"
        // menuPortalTarget={document.body}
        {...props}
        maxMenuHeight={props?.maxMenuHeight ? props?.maxMenuHeight : 150}
      />
    </>
  )
}

export default SearchSelect