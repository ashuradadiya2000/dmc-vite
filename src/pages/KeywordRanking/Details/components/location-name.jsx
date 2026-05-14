import ReactCountryFlag from 'react-country-flag';
import { useSelector } from 'react-redux';
import { getSearchEngineIcon } from '../../../../helper';

const LocationName = () => {
  const selectedLocation = useSelector((state) => state?.location?.selectLocation);
  return (
    selectedLocation ? <div className='location-name mb-3'>
      <div className='google-icon'>
        {getSearchEngineIcon(selectedLocation?.search_engine)}
      </div>
      <div className='country-flag'>
        <div className="se-flag">
          <ReactCountryFlag countryCode={selectedLocation?.countryCode} svg title={selectedLocation?.countryCode}
            style={{
              width: "18px",
              height: "18px",
            }}
          />
        </div>
      </div>
      <div className='engine-description'>
        {selectedLocation?.search_engine == 1 ? "Google" : selectedLocation?.search_engine == 2 ? "Google Mobile" : selectedLocation?.search_engine == 3 ? "Bing" : selectedLocation?.search_engine == 4 ? "Bing Mobile" : ''} ({selectedLocation?.region?.split(',').join(', ')})
      </div>
    </div> : ''
  )
}

export default LocationName
