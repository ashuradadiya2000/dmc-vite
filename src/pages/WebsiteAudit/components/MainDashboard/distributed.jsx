import React, { useEffect, useState } from 'react';
import { ComposedChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { IconsProvider } from '../../../../components/icons/icons';
import { isArrayValid, textCapitalize } from '../../../../helper';
import { useParams } from 'react-router-dom';
import { AuditDistributedList } from '../../../../services/website-audit';
import { Spinner } from 'react-bootstrap';

const DistributedChart = ({ setMetaTitleList, setTitleLoading }) => {

  let { id } = useParams();
  const [totalCount, setTotalCount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [distributedList, setDistributedList] = useState(null);
  const [crawledPages, setCrawledPages] = useState('');
  const GetDashboardList = async () => {
    try {
      setLoading(true);
      setTitleLoading(true);
      const { data, status } = await AuditDistributedList(atob(id));
      if (status === 200) {
        setMetaTitleList(data?.data?.metaTagsChart);
        setCrawledPages(data?.data?.totalCrawledPages);
        const currentList = data?.data && Object.entries(data?.data?.distributeByCat)?.map(([name, values]) => {
          return {
            name,
            ...values
          };
        });
        const transformItem = (item) => {
          return {
            ...item,
            totalError: (item?.totalError * 100) / data?.data?.totalCrawledPages,
            totalWarning: (item?.totalWarning * 100) / data?.data?.totalCrawledPages,
            totalSuggestion: (item?.totalSuggestion * 100) / data?.data?.totalCrawledPages,
            totalNotice: (item?.totalNotice * 100) / data?.data?.totalCrawledPages,
            totalPassed: (item?.totalPassed * 100) / data?.data?.totalCrawledPages
          };
        };
        const dataList = currentList?.map(transformItem);
        ManageListStatus(currentList);
        setDistributedList(currentList);
      }
      setLoading(false);
      setTitleLoading(false);
    } catch (error) {
      setLoading(false);
      setTitleLoading(false);
    }
  };
  useEffect(() => {
    GetDashboardList();
  }, [id]);

  const iconComponents = {
    '0': IconsProvider.MetaTagIcons,
    '1': IconsProvider.MetaDescriptionIcons,
    '2': IconsProvider.H1TagIcons,
    // '3IconsProvider.': StatusCodeIcons,
    '3': IconsProvider.DirectivesIcons,
    '4': IconsProvider.ImageIcons,
    '5': IconsProvider.ContentIcons,
    '6': IconsProvider.ExternalLinkingIcons,
    '7': IconsProvider.InternalLinkingIcons,
    '8': IconsProvider.JavaScriptIcons,
    '9': IconsProvider.CssIcons,
  };

  const CustomImg = (props) => {
    const { x, y, payload } = props;
    const IconComponent = iconComponents[payload?.index];
    return IconComponent ? <IconComponent x={x - 7} y={y} /> : null;
  };
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="default-tooltip">
          <p className='recharts-tooltip-label'>{textCapitalize(payload[0]?.payload?.name)}</p>
          {isArrayValid(payload)?.map((item, i) => {
            return (
              item?.value ? <div className='tooltip-item' key={i}>
                <p className='tooltip-label'>{item?.name?.replace('total', '')} :</p>
                <span className="label-value">{`${item?.value}`}</span>
              </div> : ''
            );
          })}
        </div>
      );
    }
    return null;
  };

  const ManageListStatus = (list) => {
    const obj = {
      totalPassed: list?.reduce((acc, cur) => acc + (cur?.totalPassed ?? 0), 0),
      totalNotice: list?.reduce((acc, cur) => acc + (cur?.totalNotice ?? 0), 0),
      totalSuggestion: list?.reduce((acc, cur) => acc + (cur?.totalSuggestion ?? 0), 0),
      totalWarning: list?.reduce((acc, cur) => acc + (cur?.totalWarning) ?? 0, 0),
      totalError: list?.reduce((acc, cur) => acc + (cur?.totalError ?? 0), 0),
    }
    setTotalCount(obj);
  }
  const CandyBar = (props) => {
    const { x: oX, y: oY, width: oWidth, height: oHeight, value, fill } = props;
    let x = oX;
    let y = oHeight < 0 ? oY + oHeight : oY;
    let width = oWidth;
    let height = Math.abs(oHeight);
    return (
      <rect fill={fill} mask='url(#mask-stripe)' x={x} y={y} width={width} height={height} />
    );
  };
  return (
    <>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='distributed-chart'>
          <div className='coreweb-legend justify-content-end mb-3'>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#5bd982` }}></span>
              <span className='coreweb-legend-text'>Passed ({totalCount?.totalPassed ?? 0})</span>
            </div>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#d5d5d5` }}></span>
              <span className='coreweb-legend-text'>Notices({totalCount?.totalNotice ?? 0})</span>
            </div>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#EEC3FE` }}></span>
              <span className='coreweb-legend-text'>Suggestion({totalCount?.totalSuggestion ?? 0})</span>
            </div>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#fad148` }}></span>
              <span className='coreweb-legend-text'>Warnings({totalCount?.totalWarning ?? 0})</span>
            </div>
            <div className='coreweb-legend-series'>
              <span className='coreweb-legend-marker' style={{ "--color": `#ff6976` }}></span>
              <span className='coreweb-legend-text'>Errors({totalCount?.totalError ?? 0})</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <ComposedChart
              data={distributedList}
              barSize={13}
              margin={{
                top: 0,
                right: 0,
                bottom: 0,
                left: -10,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="xkey" tick={<CustomImg />} tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} domain={[0, crawledPages]} />
              <pattern id="pattern-stripe"
                width="8" height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)">
                <rect width="4" height="8" transform="translate(0,0)" fill="white"></rect>
              </pattern>
              <mask id="mask-stripe">
                <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-stripe)" />
              </mask>
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
              <Bar dataKey="totalPassed" stackId="a" fill="#5bd982" position="center" shape={<CandyBar />} />
              <Bar dataKey="totalNotice" stackId="a" fill="#d5d5d5" position="center" shape={<CandyBar fill="#d5d5d5" />} />
              <Bar dataKey="totalSuggestion" stackId="a" fill="#EEC3FE" position="center" shape={<CandyBar fill="#EEC3FE" />} />
              <Bar dataKey="totalWarning" stackId="a" fill="#fad148" position="center" shape={<CandyBar fill="#fad148" />} />
              <Bar dataKey="totalError" stackId="a" fill="#ff6976" position="center" shape={<CandyBar fill="#ff6976" />} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      }
    </>
  )
}

export default DistributedChart