import CustomTable from "../../../components/table";
import { formatMoney, isArrayValid } from "../../../helper";

const QuestionTable = ({ data, loading, handleShow }) => {

  const arrList = isArrayValid(data?.people_also_ask_list)?.map(item => ({
    keyword: item,
  }));

  const columns = [
    {
      dataField: "keyword",
      text: <>Keyword</>,
      formatter: (_, item) => {
        return (
          <span style={{ color: "#4180E5" }}>{item?.keyword}</span>
        )
      },
    },
  ];

  return (
    <>
      <div className="card card-body mb-0 h-100">
        <div className="title-block title-list-block">
          <h5 className="icons-title">Question</h5>
          {arrList?.length > 0 && <div className="view-all-btn btn ms-auto" onClick={() => handleShow(arrList, 'question')}>
            View all {arrList?.length > 0 ? formatMoney(arrList?.length) : 0} keywords <i className="ri-arrow-right-line"></i>
          </div>}
        </div>
        <CustomTable
          bootstrap4
          keyField="keyword"
          data={arrList?.slice(0, 5) || []}
          columns={columns}
          loading={loading}
        />
      </div>
    </>
  );
};

export default QuestionTable;
