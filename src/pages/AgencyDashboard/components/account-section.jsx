import React from 'react'
import ReactApexChart from 'react-apexcharts';
import { Col, Row } from 'react-bootstrap'

const AccountSection = () => {
  const chartDataList = {
    // series: isArrayValid(chartData)?.map((ele) => parseInt(ele?.sessions) ?? []),
    series:[100],
    options: {
      // labels: isArrayValid(chartData)?.map((ele) => ele?.currentData ?? []),
      colors: ['#1F8F3D', '#39D56A', '#4F0F61', '#F06292', '#FF8A65', '#BA68C8', '#F9AB00', '#982BFF', '#1C73E7', '#F57C00', '#A0C334'],
      stroke: {
        show: false,
        width: 0,
        colors: ['transparent']
      },
      legend: {
        position: 'left',
        show: false,
      },
      responsive: [
        {
          breakpoint: 1200,
          options: {
            legend: {
              position: 'bottom',
            },
          },
        },
        {
          breakpoint: 991,
          options: {
            legend: {
              position: 'right',
            },
          },
        },
        {
          breakpoint: 767,
          options: {
            chart: {
              height: 320
            },
            legend: {
              position: 'bottom',
            },
          },
        }
      ]
    },
  };
  return (
    <>
      <div className='account-section'>
        <Row gap={3}>
          <Col md={3} lg={3}>
            <div className='card card-body'>
              <h5>All Accounts</h5>
              {/* {chartDataLoading ?
                <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> : */}
                <div id="chart" className='chart-list-wrapper'>
                  <ReactApexChart options={chartDataList.options} series={chartDataList.series} type='donut' height={400} />
                </div>
              {/* } */}
            </div>
          </Col>
          <Col md={6} lg={6}>
          </Col>
          <Col md={3} lg={3}>
          </Col>
        </Row>
      </div>
    </>
  )
}

export default AccountSection