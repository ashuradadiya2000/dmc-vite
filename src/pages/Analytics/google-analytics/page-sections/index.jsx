import React, { useEffect, useState } from 'react'
import ChannelGroupList from './channel-group'
import CounterUserChart from './components/Charts/countryuser-chart'
import CountryTableList from './country-table'
import LandingTableList from './landing-table'
import { GaCountries } from '../../../../services/google-analytics'
import moment from 'moment'
import DeviceUserChart from './components/Charts/deviceuser-chart'
import BrowserUserChart from './components/Charts/browseruser-chart'
import SourceGroupList from './source-group'
import AdsCampaignList from './ads-campaign'
import ConversionTable from './components/Conversion/conversion-table'
import { useParams } from 'react-router-dom';
import CounterMapChart from './components/Charts/countrymap-chart';
import { CommonChart } from './data'

const TrafficSections = ({ dateList, propertiesId, setConversionsList }) => {
  const { id } = useParams();
  const [chartData, setChartData] = useState([]);
  const [chartDataLoading, setChartDataLoading] = useState(false);
  const [countriesLoading, setCountriesLoading] = useState(false);
  const [countriesList, setCountriesList] = useState([]);
  const google_property_id = localStorage.getItem('google_property_id');
  const [currency, setCurrency] = useState('');
  useEffect(() => {
    if (google_property_id) {
      GoogleCountries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, propertiesId]);

  // ga-countries Api
  const GoogleCountries = async () => {
    setCountriesList([]);
    try {
      if (propertiesId) {
        setCountriesLoading(true);
        const formData = new FormData();
        formData.append('propertyId', propertiesId);
        formData.append('startDate', moment(dateList?.start).format('YYYY-MM-DD'));
        formData.append('endDate', moment(dateList?.end).format('YYYY-MM-DD'));
        formData.append('projectId', atob(id));
        var { data, status } = await GaCountries(formData);
        if (status === 200) {
          // toast.success(data?.message);
          setCurrency(data?.data?.currencyCode)
          const dataList = data?.data?.currentCountries && Object.entries(data?.data?.currentCountries)?.map(([country, values]) => {
            return {
              country,
              ...values
            };
          });
          setCountriesList(dataList);
        }
      }
      setCountriesLoading(false);
    } catch (error) {
      setCountriesLoading(false);
       

    }
  };

  return (
    <>
      <ChannelGroupList
        dateList={dateList}
        propertiesId={propertiesId}
        setChartData={setChartData}
        chartDataLoading={chartDataLoading}
        setChartDataLoading={setChartDataLoading}
      />
      <div className='section-block scroll-block' id='conversion'>
        <div className='title-section'>
          <h2>Conversion</h2>
        </div>
        <ConversionTable
          dateList={dateList}
          propertiesId={propertiesId}
          setConversionsList={setConversionsList}
        />
      </div>
      <div className='section-block'>
        <div className='row g-4'>
          <div className='col-lg-6 col-xxl-4'>
            <div className='chart-metrics-card'>
              <CommonChart
                data={chartData}
                loading={chartDataLoading}
                titleLabel="Sessions"
                chartKey="sessions"
              />
            </div>
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <div className='chart-metrics-card'>
              <CommonChart
                data={chartData}
                loading={chartDataLoading}
                titleLabel="Event Count"
                chartKey="eventCount"
              />
            </div>
          </div>
          <div className='col-lg-6 col-xxl-4'>
            <div className='chart-metrics-card'>
              <CommonChart
                data={chartData}
                loading={chartDataLoading}
                titleLabel="Conversion"
                chartKey="conversions"
              />
            </div>
          </div>
        </div>
      </div>
      <div className='section-block scroll-block' id='country'>
        <div className='title-section'>
          <h2>User By Country</h2>
        </div>
        <div className='row g-4'>
          <div className='col-lg-6'>
            <CounterUserChart
              countriesList={countriesList}
              countriesLoading={countriesLoading}
            />
          </div>
          <div className='col-lg-6'>
            <CounterMapChart
              countriesList={countriesList}
              countriesLoading={countriesLoading}
            />
          </div>
        </div>
      </div>
      <CountryTableList
        data={countriesList}
        countriesLoading={countriesLoading}
        currency={currency}
      />
      <div className='section-block'>
        <div className='row g-4'>
          <div className='col-lg-6'>
            <div className='title-section'>
              <h2>USER BY DEVICE</h2>
            </div>
            <DeviceUserChart
              dateList={dateList}
              propertiesId={propertiesId}
            />
          </div>
          <div className='col-lg-6'>
            <div className='title-section'>
              <h2>USER BY BROWSER</h2>
            </div>
            <BrowserUserChart
              dateList={dateList}
              propertiesId={propertiesId}
            />
          </div>
        </div>
      </div>
      <LandingTableList
        dateList={dateList}
        propertiesId={propertiesId}
      />
      <SourceGroupList
        dateList={dateList}
        propertiesId={propertiesId}
      />
      <AdsCampaignList
        dateList={dateList}
        propertiesId={propertiesId}
      />
    </>
  )
}

export default TrafficSections
