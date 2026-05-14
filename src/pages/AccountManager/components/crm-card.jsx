import { getFaviconUrl } from "../../../helper";
import { CrmIcon } from "../../../components/icons";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import useMediaQuery from "../../../helper/useMediaQuery";

const CrmCard = () => {
  const isMobile = useMediaQuery(768);

  const data = [
    {
      name: 'yamarkets',
      url: 'https://yamarkets.com',
      value: 101,
      fill: 'url(#colorBlue)',
    },
    {
      name: 'spdigital test',
      url: 'https://www.google.com',
      value: 80,
      fill: 'url(#colorOrange)',
    },
    {
      name: 'gbim Project',
      url: 'https://www.gbim.com',
      value: 90,
      fill: 'url(#colorCyan)',
    },
    {
      name: 'metamorphosis-clinic',
      url: 'https://www.metamorphosis-clinic.com',
      value: 70,
      fill: 'url(#colorPurple)',
    },
    {
      name: 'nishhair test',
      url: 'https://nishhair.com',
      value: 110,
      fill: 'url(#colorRed)',
    },
  ];

  const CustomImg = ({ x, y, payload }) => {
    const domain = payload?.value;
    const iconUrl = getFaviconUrl(domain);
    return (
      <g transform={`translate(${x}, ${y})`}>
        <image href={iconUrl} x={-8} y={0} height={16} width={16} style={{ borderRadius: '50%' }} />
      </g>
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
      const item = payload[0].payload;
      const domain = item?.url && new URL(item?.url).hostname.replace("www.", "");
      return (
        <div className="default-tooltip">
          <strong>{domain}</strong>
          <div><text style={{ color: '#64748B' }}>Inquiries:</text> <span>{item?.value} <i className="ri-arrow-up-line font-size-16" style={{ color: '#5AD681' }}></i></span></div>
        </div>
      );
    }
    return null;
  };
  return (
    <>
      <div className='card card-body ranking-chat-card'>
        <div className='card-title-block'>
          <h6><CrmIcon />CRM</h6>
        </div>
        <div className="manager-project-card mb-4">
          <div className="title-subtitle-block mb-4">
            <div className="sub-title">Total Project CRM Connected</div>
            <h5>6/12</h5>
          </div>
          <ResponsiveContainer width="100%" height={window.innerWidth <= 575 ? 150 : window.innerWidth <= 991 ? 200 : 274}>
            <BarChart
              data={data}
              barSize={isMobile ? 20 : 40}
              margin={{
                top: 0,
                right: 0,
                bottom: 0,
                left: -20,
              }}>
              <defs>
                <linearGradient id="colorPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C084FC" />
                  <stop offset="100%" stopColor="#C084FC" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="colorOrange" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#FB923C" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="colorCyan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3CFBC8" />
                  <stop offset="100%" stopColor="#3CFBC8" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="colorRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d32f2f" />
                  <stop offset="100%" stopColor="#d32f2f" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <YAxis tickLine={false} axisLine={false} />
              <XAxis dataKey="url" tick={<CustomImg />} tickLine={false} axisLine={false} interval={0} />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} background={{ fill: '#F3F4F6' }}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="chart-sub-text">Top 5 project inquiries</div>
        </div>
        <div className="total-inquiries-block">
          <div className="total-inquiries-label">Total No. of Inquiries</div>
          <h6 className="total-inquiries-count">564</h6>
        </div>
      </div>
    </>
  )
}

export default CrmCard
