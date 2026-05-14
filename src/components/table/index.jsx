import BootstrapTable from 'react-bootstrap-table-next';
import 'react-bootstrap-table-next/dist/react-bootstrap-table2.min.css';
import { LoadingMessage } from '../../helper';

const CustomTable = (props) => {
  const rowClasses = (row) => {
    if (props.selectedRowKeys?.includes(row[props.keyField])) {
      return 'row-selected';
    }
    return '';
  };
  
  return (
    <BootstrapTable
      bootstrap4={props.bootstrap4}
      keyField={props.keyField}
      data={props.data || []}
      columns={props.columns}
      expandRow={props.expandRow}
      defaultSorted={props.defaultSorted}
      pagination={props.pagination}
      onTableChange={props.onTableChange}
      rowClasses={rowClasses}
      selectRow={props.selectRow}
      hidden={props.hidden}
      noDataIndication={props.loading ? <LoadingMessage /> : 'No Data Found'}
      {...props}
    />
  )
}

export default CustomTable
