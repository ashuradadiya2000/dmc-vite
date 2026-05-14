import React from "react";
import { ToggleButton, ToggleButtonGroup } from "react-bootstrap";


const ToggleButtonGroups = ({onChange,value,defaultValue,list, className, type, name,variant,keyName,chart}) => {
  return (
    <ToggleButtonGroup
      type={type}
      name={name}
      defaultValue={defaultValue}
      value={value}
      className={className}
      onChange={onChange}
      variant={variant}
    >
    {list && list?.length > 0 && list.map((el,i)=>{
      return (
      //   chart ? <ToggleButton key={i} id={`tgb-${name + i + keyName}`} variant="link" value={el.value} checked={el.checked == el.value}>
      //   {el.label}
      // </ToggleButton>
      // :
        <ToggleButton key={i} id={`tgb-${name + i}`} variant="link" value={el.value} checked={el.checked == el.value}>
          {el.label}
        </ToggleButton>
      )
    })}
    </ToggleButtonGroup>
  );
};

export default ToggleButtonGroups;
