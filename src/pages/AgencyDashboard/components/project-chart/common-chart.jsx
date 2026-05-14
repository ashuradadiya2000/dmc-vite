import moment from 'moment';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCustomTooltip, formatCash, getFaviconUrl } from '../../../../helper';
import SearchSelect from '../../../../components/select';

export const CommonChart = ({ chartData = [], selectMatrix = null }) => {
  return (
    <>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" tickFormatter={(date) => moment(date).format("DD MMM YYYY")} />
          <YAxis label={{ value: `${selectMatrix?.label}`, angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }} tickFormatter={formatCash} />
          <Tooltip content={<ChartCustomTooltip filterName={selectMatrix} />} />
          <defs>
            <linearGradient
              id="chartGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor="#2D023D" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#8971FE" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="count"
            stroke="#45025e"
            fill="url(#chartGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </>
  )
}

export const ProjectDropdown = ({ projectData, onChange, value, isLoading, components }) => {
  return (
    <>
      <SearchSelect
        options={projectData || ""}
        getOptionLabel={(opt) => opt?.title}
        getOptionValue={(opt) => opt?.id}
        onChange={onChange}
        formatOptionLabel={projectList => (
          <div className="project-item">
            <img src={getFaviconUrl(projectList?.url)} title={projectList?.url} width={16} alt={projectList?.url} />
            <span className='text-capitalize'>{projectList?.title}</span>
          </div>
        )}
        value={value ?? ''}
        placeholder="Select Project"
        className="project-dropdown-menu"
        isLoading={isLoading}
        components={components ? components : ''}
      />
    </>
  )
}

export const MatrixChartDropdown = ({ matrixData, value, onChange }) => {
  return (
    <>
      <SearchSelect
        options={matrixData || []}
        getOptionLabel={(opt) => opt.label}
        getOptionValue={(opt) => opt.value}
        onChange={onChange}
        value={value ?? ''}
        placeholder="Select Matrix"
        className="chart-dropdown-range ms-auto"
      />
    </>
  )
}

export const TimeRangeDropdown = ({ value, onChange, className }) => {
  const timeRange = [
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
    { label: "Annually", value: "annually" }
  ];
  return (
    <>
      <SearchSelect
        options={timeRange || []}
        getOptionLabel={(opt) => opt.label}
        getOptionValue={(opt) => opt.value}
        onChange={onChange}
        value={value ?? ''}
        placeholder="Select TimeRange"
        className={`chart-dropdown-range ${className ? className : ''}`}
      />
    </>
  )
}
