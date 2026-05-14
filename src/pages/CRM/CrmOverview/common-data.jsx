import { useDrag } from 'react-dnd';

export const newFieldsData = [
  {
    titletext: "New Fields",
    items: [
      { label: "Single line", value: "single_line", icon: "single-line.png" },
      { label: "Multi line", value: "multi_line", icon: "multi-line.png" },
      { label: "Email", value: "email", icon: "email.png" },
      { label: "Phone", value: "phone", icon: "phone.png" },
      { label: "Pick List", value: "pick_list", icon: "pick-list.png" },
      { label: "Multi-Select", value: "multi_select", icon: "multi-select.png" },
      { label: "Date", value: "date", icon: "date.png" },
      { label: "Date/Time", value: "date_time", icon: "date-time.png" },
      { label: "Number", value: "number", icon: "number.png" },
      { label: "Auto-Number", value: "auto_number", icon: "auto-number.png" },
      { label: "Currency", value: "currency", icon: "currency.png" },
      { label: "Decimal", value: "decimal", icon: "decimal.png" },
      { label: "Percent", value: "percent", icon: "percent.png" },
      { label: "Long Integer", value: "long_integer", icon: "long-integer.png" },
      { label: "Checkbox", value: "checkbox", icon: "checkbox.png" },
      { label: "URL", value: "url", icon: "url.png" },
      { label: "Lookup", value: "lookup", icon: "lookup.png" },
      { label: "Formula", value: "formula", icon: "formula.png" },
      { label: "File Upload", value: "file_upload", icon: "file-upload.png" },
      { label: "Image Upload", value: "image_upload", icon: "image-upload.png" },
      { label: "New Section", value: "new_section", icon: "new-section.png" },
    ]
  }, {
    titletext: "Unused Fields",
    items: [
      { label: "Annual Revenue", value: "annual_revenue", icon: "single-line.png" },
      { label: "City", value: "city", icon: "single-line.png" },
      { label: "Country", value: "country", icon: "single-line.png" },
      { label: "Created by", value: "created_by", icon: "single-line.png" },
      { label: "Currency", value: "currency", icon: "single-line.png" },
      { label: "Email Opt Out", value: "email_opt_out", icon: "single-line.png" },
      { label: "Exchange Rate", value: "exchange_rate", icon: "single-line.png" },
      { label: "Fax", value: "fax", icon: "single-line.png" },
      { label: "Modified By", value: "modified_by", icon: "single-line.png" },
      { label: "No. of Employees", value: "no_of_employees", icon: "single-line.png" },
      { label: "Phone", value: "phone", icon: "single-line.png" },
      { label: "Rating", value: "rating", icon: "single-line.png" },
      { label: "Secondary Email", value: "secondary_email", icon: "single-line.png" },
      { label: "Skype ID", value: "skype_id", icon: "single-line.png" },
      { label: "State", value: "state", icon: "single-line.png" },
      { label: "Street", value: "street", icon: "single-line.png" },
      { label: "Title", value: "title", icon: "single-line.png" },
      { label: "Twitter", value: "twitter", icon: "single-line.png" },
      { label: "Zip Code", value: "zip_code", icon: "single-line.png" }
    ]
  }
];

export const FieldSelectMenu = () => {
  return (
    <>
      <select className="form-select form-select-sm" aria-label="Default select example" disabled>
        <option selected hidden>Optine 1</option>
        <option value="1">Optine 1</option>
      </select>
    </>
  )
}

export const FieldList = [
  { label: "Lead Name", defaultName: "Single Line" },
  { label: "Email", defaultName: "Email" },
  { label: "Number", defaultName: "Number" },
  { label: "Website", defaultName: "URL" },
  { label: "Instagram", defaultName: "URL" },
  { label: "Facebook", defaultName: "URL" },
  { label: "Facebook", defaultName: "URL" },
  { label: "Lead Source", defaultName: <FieldSelectMenu /> },
  { label: "Location", defaultName: <FieldSelectMenu /> },
  { label: "Lead Owner", defaultName: "Single Line" },
  { label: "Industry", defaultName: <FieldSelectMenu /> },
  { label: "Service", defaultName: <FieldSelectMenu /> },
  { label: "Lead Status", defaultName: <FieldSelectMenu /> },
  { label: "Lead Created", defaultName: "Date" },
  { label: "Company", defaultName: "Single Line" },
  { label: "Client Description", defaultName: "Multi Line" },
  { label: "Client Description", defaultName: "Multi Line" },
  { label: "Client Description", defaultName: "Multi Line" },
  { label: "Lead Status", defaultName: <FieldSelectMenu /> },
  { label: "Lead Created", defaultName: "Date" },
  { label: "Lead Source", defaultName: "Single Line" },
];

export const RoundingOptions = [
  { label: "Normal", value: "normal" }
];

export const LookupOptions = [
  { label: "Related list label 1", value: "label_1" }
];

export const MultiPickOptions = [
  { label: "None", value: "none" },
  { label: "Option 1", value: "option1" },
  { label: "Option 2", value: "option2" }
];

export const PickChoicesList = [
  { label: "Days of the week", value: "days_of_week" },
  { label: "Month of the year", value: "month_of_year" },
  { label: "Time Zones", value: "time_zones" },
  { label: "US State", value: "us_state" },
  { label: "Continents", value: "continents" },
  { label: "Countries / Regions", value: "countries_regions" },
];

export const DaysList = [
  { label: "Sunday", value: "sunday" },
  { label: "Monday", value: "monday" },
  { label: "Tuesday", value: "tuesday" },
  { label: "Wednesday", value: "wednesday" },
  { label: "Thursday", value: "thursday" },
  { label: "Friday", value: "friday" },
  { label: "Saturday", value: "saturday" },
  { label: "Sunday", value: "sunday" }
];

export const FieldsDragItem = ({ item, index, handleOnClick, parent_key }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'form-item',
    item: { ...item, parent_key },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));
  return (
    <>
      <div ref={drag} style={{ opacity: isDragging ? 0.5 : 1 }} className="field-item" key={index} onClick={() => handleOnClick(item)}>
        <span><img src={require(`../../../assets/images/crm/${item?.icon}`)} /></span>
        <span>{item?.label}</span>
      </div>
    </>
  );
};