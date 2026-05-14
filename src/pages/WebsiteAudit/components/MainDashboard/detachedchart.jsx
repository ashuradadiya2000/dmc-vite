import { Spinner } from 'react-bootstrap';
import CustomProgressBar from '../../../../components/custom-progressbar';

const DetachedChart = ({ data, loading }) => {

  return (
    <div className='indexability-chart'>
      <div className='coreweb-legend'>
        <div className='coreweb-legend-series'>
          <span className='coreweb-legend-marker' style={{ "--color": `#36b37e` }}></span>
          <span className='coreweb-legend-text'>Indexed Pages</span>
        </div>
        <div className='coreweb-legend-series'>
          <span className='coreweb-legend-marker' style={{ "--color": `#e9ecef` }}></span>
          <span className='coreweb-legend-text'>Non-Indexed Pages</span>
        </div>
      </div>
      {loading ?
        <div className='page-loading'><Spinner animation="border" variant="secondary" className='ms-2' /></div> :
        <div className='progress'>
          {data?.indexedPagesPR > 0 && <CustomProgressBar progress={data?.indexedPagesPR} label={`${Math.round(data?.indexedPagesPR)}%`} />}
          {data?.nonIndexedPagesPR > 0 && <CustomProgressBar progress={data?.nonIndexedPagesPR} label={`${Math.round(data?.nonIndexedPagesPR)}%`} />}
        </div>
      }
    </div>
  )
}

export default DetachedChart
