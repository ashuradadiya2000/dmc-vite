import React from 'react'
import SearchSelect from '../../../../../components/select';
import { components } from "react-select";

const Selectbox = ({ options, value, placeholder, onChange}) => {
  const OptionWithIcon = ({ isSelected, data, ...props }) => (
    <components.Option {...props}>
      <div className='post-account-option'>
        <input type="checkbox" checked={isSelected} />
        <span>{data?.label}</span>
      </div>
    </components.Option>
  );
  return (
    <>
      <div className='filter-dropdown sm-dropdown' onClick={(e) => e.stopPropagation()}>
        <SearchSelect
          options={options || []}
          components={{ Option: OptionWithIcon }}
          getOptionLabel={(opt) => opt?.label}
          getOptionValue={(opt) => opt.value}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          isMulti
          closeMenuOnSelect={false}
          hideSelectedOptions={false}
          maxMenuHeight={130}
        />
      </div>
    </>
  )
}

export default Selectbox
