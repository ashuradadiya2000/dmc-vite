import { Modal, Spinner } from "react-bootstrap";
import { CSVLink } from "react-csv";
import { IconsProvider } from "../../components/icons/icons";
import CustomTable from "../../components/table";
import { formatCash, formatCashNegative } from "../../helper";

export const CustomModal = ({ title, show, onHide, downloadExcel, downloadCsvData, csvFilename, tableData, columns, loading }) => (
  <Modal
    backdropClassName="backdrop-overly"
    className="top-keyword-modal"
    show={show}
    onHide={onHide}
    size={'lg'}
    centered
  >
    <>
      <div className="modal-header ghead">
        <h5 className="modal-title">{title}</h5>
        <button type="button" className="btn-close" onClick={onHide}></button>
      </div>
      <div className="modal-body">
        <div className="btn-group-block">
          <button type="button" onClick={downloadExcel} className="btn btn-primary btn-sm" >
            <i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
            Export Excel
          </button>
          <CSVLink
            data={downloadCsvData}
            filename={csvFilename}
            className="btn btn-primary btn-sm"
            onClick={onHide}
          >
            <i className="align-middle me-2"><DownloadIcon fillColor="#ffffff" /></i>
            Export CSV
          </CSVLink>
        </div>
        <div className='ranking-table-modal' style={{ '--color': '#019F7F' }}>
          <CustomTable
            bootstrap4
            keyField="id"
            data={tableData}
            columns={columns}
            loading={loading}
          />
        </div>
      </div>
    </>
  </Modal>
);

export const CardItem = ({ current, previous, title, totalFollowers, percentage, youtube_watchtime, loading }) => {
  const upDownCount = current - previous == 0 ? '' : <sup className={current - previous >= 0 ? 'success-text' : 'danger-text'}>{current - previous >= 0 ? IconsProvider.PlaneGreenIcons : IconsProvider.PlaneRedIcons}{formatCashNegative(current - previous)}</sup>

  return (
    <div className='card-item'>
      <h4>
        {loading ? <div className='text-center'><Spinner animation="grow" size="sm" variant="secondary" /></div> : <>
          <div className='count-number'>{youtube_watchtime ? current?.toFixed(1) : totalFollowers ? formatCash(totalFollowers) : current ? formatCash(current) : 0}{current > 0 && percentage ? '%' : ''}
            {previous ? upDownCount : ''}
          </div>
        </>}
      </h4>
      <span>{title}</span>
    </div>
  )
};

export const GenerateSliderData = (current, previous, label, dateStatus) => {
  const difference = current - previous;
  const isPositive = difference >= 0;

  return difference !== 0
    ? {
      updownLabel: isPositive ? 'positive' : 'negative',
      count: difference,
      dateLabel: dateStatus,
      label: label
    } : '';
};

export const SliderStatusCard = ({ condition, happyMsg, sadMsg }) => (
  <div className="card-status-block">
    <img
      src={require(`../../assets/images/${condition ? 'extreme-happy.webp' : 'sad.webp'}`)}
      alt={condition ? 'Happy' : 'Sad'}
    />
    <p>{condition ? happyMsg : sadMsg}</p>
  </div>
);