import getSymbolFromCurrency from 'currency-symbol-map';
import { Spinner } from 'react-bootstrap';
import { formatCash, isArrayValid } from '../../../../helper';

const imageMapping = {
  reach: 'reach.webp',
  impressions: 'impression.webp',
  link_clicks: 'link-click.webp',
  clicks: 'clicks-all.webp',
  ctr: 'ctr.webp',
  cpc: 'cpc.webp',
  cost_per_link_clicks: 'cpc-all.webp',
  cpp: 'click.webp',
  spend: 'spent.webp',
};

const renderChartData = (label, value, currency) => {
  if (label === "CTR") {
    return <>{value ? value?.toFixed(2) : 0} {value ? value && "%" : ''}</>;
  } else if (label === "CPC" || label === "Spend") {
    return <>{getSymbolFromCurrency(currency)}{value ? formatCash(value?.toFixed(2)) : 0}</>;
  } else {
    return <>{formatCash(value ? value?.toFixed(2) : 0)}</>;
  }
};

const MatixCards = ({ data, currentItem, loading }) => {
  const tabsList = currentItem?.tabs || [];

  return (
    <div className="fb-meta-ads-data">
      {isArrayValid(tabsList)?.map((el, index) => {
        const valueKey = el?.value;
        const label = el?.label;
        const value = data?.[0]?.[valueKey];
        const currency = data?.[0]?.account_currency;
        const imageFile = imageMapping[valueKey];
        return (
          <div className="account-items" key={index}>
            <div className="items-image">
              <img src={require(`../../../../assets/images/meta-ads-icon/${imageFile}`)} alt={label} />
            </div>
            {loading ? (<Spinner animation="grow" size="sm" variant="secondary" />) : (
              <div className="items-content">
                <div className='items-label'>{label}</div>
                <h6>{renderChartData(label, value, currency)}</h6>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MatixCards;
