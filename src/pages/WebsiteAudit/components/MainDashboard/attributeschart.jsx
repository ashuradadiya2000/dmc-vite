import React, { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts';
import { isArrayValid } from '../../../../helper';
import { useParams } from 'react-router-dom';
import { AuditLinkAttributeList } from '../../../../services/website-audit';
import { Spinner } from 'react-bootstrap';

const AttributesChart = () => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [attributeList, setAttributeList] = useState(null);
  const GetDashboardList = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditLinkAttributeList(atob(id));
      if (status === 200) {
        setAttributeList(data?.data);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };
  useEffect(() => {
    GetDashboardList();
  }, [id]);

  const generateArray = (frequencies) => {
    const roundedFrequencies = isArrayValid(frequencies)?.map(freq => Math.round(freq));
    const result = [];
    const newResult = [];
    roundedFrequencies.forEach((freq, index) => {
      for (let i = 0; i < freq; i++) {
        result.push(index + 1);
        result.push(0);
        newResult.push(1);
        newResult.push(1);
      }
    });

    return [result, newResult];
  };
  const mainColorCode = ['#ffffff', '#5bd982', '#fad148', '#fd6257', '#ad2023']

  const countSum = attributeList?.doFollowIntCount + attributeList?.noFollowIntCount + attributeList?.doFollowExtCount + attributeList?.noFollowExtCount

  const doFollowIntPar = attributeList?.doFollowIntCount * 25 / countSum;
  const noFollowIntPar = attributeList?.noFollowIntCount * 25 / countSum;
  const doFollowExtPar = attributeList?.doFollowExtCount * 25 / countSum;
  const noFollowExtPar = attributeList?.noFollowExtCount * 25 / countSum;

  const doFollowIntArr = generateArray([doFollowExtPar, doFollowIntPar, noFollowExtPar, noFollowIntPar]);

  const colorArr = doFollowIntArr[0]?.map((item) => {
    if (item === 0) {
      return mainColorCode[0]
    } else if (item === 1) {
      return mainColorCode[1]
    } else if (item === 2) {
      return mainColorCode[2]
    } else if (item === 3) {
      return mainColorCode[3]
    } else if (item === 4) {
      return mainColorCode[4]
    }
  })

  const series = isArrayValid(doFollowIntArr[1])?.map((item) => item);

  const options = {
    chart: {
      toolbar: {
        show: false
      },
      zoom: {
        enabled: false
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: '60%',
        },
      },
    },
    grid: {
      show: true,
      padding: { top: 0, bottom: -5, left: 0, right: 0 },
    },
    dataLabels: {
      enabled: false,
    },
    fill: {
      // type: 'gradient',
      colors: isArrayValid(colorArr)?.map((item) => item),
    },
    stroke: {
      show: true,
      width: 0,
    },
    legend: {
      show: false,
    },
    tooltip: {
      enabled: false,
    },
  };

  return (
    <>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='attributes-chart'>
          <div className='row align-items-center g-4'>
            <div className='col-md-5 text-center'>
              <div id="chart" className='chart-list-wrapper'>
                <ReactApexChart options={options} series={series} type="donut" height={144} width={144} />
              </div>
            </div>
            <div className='col-md-7'>
              <div className='coreweb-legend d-block'>
                <div className='coreweb-legend-series'>
                  <span className='coreweb-legend-marker' style={{ "--color": `#5bd982` }}></span>
                  <span className='coreweb-legend-text'>External Dofollow <span>{attributeList?.doFollowExtCount ?? 0} <strong>{Math.round(doFollowExtPar * 4)}%</strong></span></span>
                </div>
                <div className='coreweb-legend-series'>
                  <span className='coreweb-legend-marker' style={{ "--color": `#fad148` }}></span>
                  <span className='coreweb-legend-text'>Internal Dofollow <span>{attributeList?.doFollowIntCount ?? 0} <strong>{Math.round(doFollowIntPar * 4)}%</strong></span></span>
                </div>
                <div className='coreweb-legend-series'>
                  <span className='coreweb-legend-marker' style={{ "--color": `#fd6257` }}></span>
                  <span className='coreweb-legend-text'>External Nofollow <span>{attributeList?.noFollowExtCount ?? 0} <strong>{Math.round(noFollowExtPar * 4)}%</strong></span></span>
                </div>
                <div className='coreweb-legend-series'>
                  <span className='coreweb-legend-marker' style={{ "--color": `#ad2023` }}></span>
                  <span className='coreweb-legend-text'>Internal Nofollow <span>{attributeList?.noFollowIntCount ?? 0} <strong>{Math.round(noFollowIntPar * 4)}%</strong></span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default AttributesChart
