import  { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import SearchSelect from '../../../../../../components/select';
import { LoadingMessage } from '../../../../../../../helper';

const ConversionList = () => {
  const [conversionList, setConversionList] = useState(null);
  const [loading, setLoading] = useState(false);
  const arrayMerged = [].concat(...Object.values(conversionItems));
  const uniqueData = Object.values(arrayMerged?.reduce((acc, obj) => {
    acc[obj.dimensionValue] = obj;
    return acc;
  }, {}));

  const [selectDimension, setSelectDimension] = useState([]);

  useEffect(() => {
    if (selectDimension) {
      const defaultValue = (uniqueData || [])[0] || {};
      setSelectDimension({
        dimensionValue: defaultValue?.dimensionValue ?? 'Select channel group...',
        conversions: defaultValue?.conversions
      });
    }
  }, [conversionList]);

  return (
    <>
      <div className="gtable">
        <Table >
          <thead>
            <tr>
              <th>No.</th>
              <th>Default channel group</th>
              <th>Total Conversion</th>
              <th width={200}>
                <div className='conversion-list-select'>
                  <SearchSelect
                    options={uniqueData || ""}
                    getOptionLabel={(opt) => opt.dimensionValue}
                    getOptionValue={(opt) => opt.dimensionValue}
                    placeholder="Select channel group..."
                    onChange={(obj) => {
                      setSelectDimension(obj);
                    }}
                    value={selectDimension ?? []}
                    formatOptionLabel={uniqueData => (
                      <div className="project-item text-capitalize">
                        <span>{uniqueData?.dimensionValue?.replaceAll('_', ' ')}</span>
                      </div>
                    )}
                  />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {loading !== true && conversionList?.length === 0 && <tr className="text-center">
              <td colSpan={12}>No results found</td>
            </tr>
            }
            {loading ? <tr className="text-center">
              <td colSpan={12}><LoadingMessage/></td>
            </tr> :
              <>
                {conversionList && Object.entries(conversionList).map(([item, conversions], index) => {
                  const totalConversions = conversions?.reduce((sum, el) => sum + parseInt(el?.conversions), 0);
                  const dimensionValue = conversions?.find((el) => el?.dimensionValue === selectDimension?.dimensionValue);
                  return (
                    <tr key={item}>
                      <td width={30}>{index + 1}</td>
                      <td>{item ? item : '-'}</td>
                      <td>{totalConversions ? totalConversions : '0'}</td>
                      <td>{dimensionValue?.conversions ? dimensionValue?.conversions : '0'}</td>
                    </tr>
                  );
                })}
              </>
            }
          </tbody>
        </Table>
      </div>
    </>
  )
}

export default ConversionList
