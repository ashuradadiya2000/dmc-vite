import { Modal } from "react-bootstrap";
import { isArrayValid } from "../../../helper";

const SearchableModal = ({
  show,
  onHide,
  title,
  searchValue,
  setSearchValue,
  selectedItem,
  searchKeys = [], // e.g., ['title', 'url']
  renderItem,
  renderFooter,
  allLabel,
  className,
  backdropClassName,
  nodataMessage = "No Data Found"
}) => {
  const filteredItems = isArrayValid(
    selectedItem?.filter((item) => {
      const query = searchValue?.toLowerCase();
      return searchKeys.some((key) => {
        const value = key.split(".").reduce((obj, k) => obj?.[k], item)?.toLowerCase?.();
        return value?.includes(query);
      });
    }) || []
  );

  return (
    <Modal
      backdropClassName={backdropClassName}
      backdrop="static"
      keyboard={false}
      className={className}
      size="md"
      show={show}
      onHide={onHide}
      centered
    >
      <>
        <div className="modal-header ghead">
          <h5 className="modal-title">{title}</h5>
          <button type="button" className="btn-close" onClick={onHide}></button>
        </div>
        <div className="modal-body">
          <div className="searchbar-block mb-3">
            <input
              type="search"
              className="form-control"
              placeholder="Search"
              value={searchValue?.trimStart()}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
          <div className="projects-list">
            {filteredItems?.length > 0 ? <>
              <div className="project-list-item selectall-project">
                <div className="project-item">
                  <i className="ri-stack-line me-2"></i>
                  {allLabel}
                  <div className="project-item-count">
                    {selectedItem?.length || 0}
                  </div>
                </div>
              </div>
              {isArrayValid(filteredItems)?.map((item, i) => (
                <div className="project-list-item" key={i}>
                  {renderItem(item)}
                </div>
              ))}
            </> : <div className="text-danger google-loading" style={{ height: '100%' }}>{nodataMessage}</div>}
          </div>
        </div>
        {renderFooter ? <div className="modal-footer"> {renderFooter} </div> : ''}
      </>
    </Modal>
  );
};

export default SearchableModal;
