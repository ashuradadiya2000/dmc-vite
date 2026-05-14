import SearchSelect from "../../../components/select";
import { isArrayValid, ReactSelectDropdownIndicator } from "../../../helper";

export const TimeRangeDropdown = ({ value, onChange, className }) => {
  const timeRange = [
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
    { label: "Annually", value: "annually" }
  ];
  return (
    <div className="search-type-dropdown">
      <SearchSelect
        options={timeRange || []}
        getOptionLabel={(opt) => opt.label}
        getOptionValue={(opt) => opt.value}
        onChange={onChange}
        value={value ?? ''}
        placeholder="Select"
        className={className ? className : ''}
        maxMenuHeight={185}
        components={{ DropdownIndicator: ReactSelectDropdownIndicator }}
      />
    </div>
  )
}

export const BrandedList = ({ value, onChange, className }) => {
  const dataOptions = [
    { label: "Branded", key: "branded" },
    { label: "Non-Branded", key: "non_branded" },
  ];
  return (
    <div className="branded-tabs-block">
      <ul className='link-tab-list'>
        {isArrayValid(dataOptions)?.map(item => (
          <li key={item?.key} className={value === item?.key ? 'active' : ''} onClick={()=> onChange(item?.key)}>
            {item?.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export const deviceData = [
  { label: 'Web', value: 'web' },
  { label: 'Image', value: 'image' },
  { label: 'Video', value: 'video' },
  { label: 'News', value: 'news' }
]

export const performanceTabs = [
  { key: '24_hours', label: '24 hours' },
  { key: '7_days', label: '7 days' },
  { key: '28_days', label: '28 days' },
  { key: '3_months', label: '3 months' },
  { key: 'more', label: 'More' },
];