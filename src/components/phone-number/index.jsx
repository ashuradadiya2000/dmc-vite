import PhoneInput from 'react-phone-input-2';
import { useSelector } from 'react-redux';

const PhoneInputBox = (props) => {
  const { ipLocationInfo } = useSelector((state) => state?.ipLocationInfo);
  return (
    <>
      <PhoneInput
        placeholder={props.placeholder ? props.placeholder : 'Enter Number'}
        country={ipLocationInfo?.country_code?.toLowerCase() ?? 'in'}
        value={props.value}
        name={props.name}
        countryCodeEditable={props.countryCodeEditable}
        onChange={props.onChange}
        disabled={props.disabled}
        enableSearch={true}
        searchPlaceholder="Search"
        searchNotFound="No results found"
      />
    </>
  );
};

export default PhoneInputBox;

