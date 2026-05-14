import { useState } from 'react'
import { LoadingMessage } from '../../helper';

const TableCustom = ({ columns, data, loading = false, nodata }) => {
  const [sortField, setSortField] = useState("");
  const [order, setOrder] = useState("asc");

  const handleSortingChange = (ele) => {
    if (ele.sortable) {
      const sortOrder = ele.dataField === sortField && order === "asc" ? "desc" : "asc";
      ele?.onHeadClick(ele.dataField, sortOrder)
      setOrder(sortOrder);
      setSortField(ele.dataField);
    }
  }
  return (
    <table className='table custom-table customize-table'>
      <thead className='custom-table-header'>
        <tr>
          {columns && columns.length > 0 && columns.map((ele, i) => {
            return (
              <th
                key={i}
                className={"custom-table-head " + (ele.headerClass ? ele.headerClass : '')}
                onClick={() => handleSortingChange(ele)}
                style={ele.headerStyle ? ele.headerStyle : {}}
              >
                <div style={{ display: 'flex', whiteSpace: 'nowrap', alignItems: 'center', cursor: ele.sortable ? 'pointer' : 'text' }} className='custom-table-head-name'>
                  {ele.text}
                  {ele.sortable ? ele.dataField === sortField && order === "asc" ? <span className="caret-4-asc"></span> : <span className="caret-4-desc"></span> : ''}
                </div>
              </th>
            )
          })}
        </tr>
      </thead>
      <tbody className='table-content'>
        {loading && <tr>
          <td colSpan={columns.length}>
            <LoadingMessage className="table-content-loader"/>
          </td>
        </tr>}
        
        {!loading && data && data.length > 0 && data.map((ele, i) => {
          return (
            <tr key={i} className='custom-table-row'>
              {columns && columns.length > 0 && columns.map((item, index) => {
                if (item?.formatter) {
                  return <td className={item?.className ? item?.className : null} key={index}>{item?.formatter(ele[item.dataField], ele, i)}</td>;
                }
                return (
                  <td key={index} className={item?.className ? item?.className : null}>{ele[item.dataField]}</td>
                )
              })}
            </tr>
          )
        })}
        {!loading && data && data.length === 0 ? nodata ?
          nodata
          :
          <tr>
            <td colSpan={columns.length} className='custom-table-row'>
              <div className='no-data google-loading'>No Data Found</div>
            </td>
          </tr>
          : ''
        }
      </tbody>
    </table>
  )
}

export default TableCustom