import { isArrayValid } from '../../../../helper';

const TableContents = ({ selectedItem, activeSections }) => {
  const tableKeyList = Array.isArray(activeSections) ? activeSections.filter(item => !['table_contents']?.includes(item?.key))?.map(item => ({ key: item?.key, title: item?.items?.title ?? null })) : [];
  return (
    <div className='report-contents-list'>
      <h5>{selectedItem?.label ? selectedItem?.label : 'Table of Contents'}</h5>
      <ul>
        {isArrayValid(tableKeyList)?.map((el, i) => {
          return (
            <li key={i}>
              <a href={`#${el?.key}${i + 1}`}>
                <span>{el?.title ? el?.title : el?.key?.replaceAll('_', ' ')}</span>
                <div className="separator-line"></div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  )
}

export default TableContents
