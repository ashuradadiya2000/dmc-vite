import TablePagination from '../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../components/table';
import { CommonSearchBar, getPagination } from '../../helper';

const KeywordRankingModal = ({ handleClose }) => {
  const teamData = [
    { id: 1, "srNo": 1, "website": "https://sproutsocial.com/insights/", "projectManager": "Jyoti Singh", "rankingStatus": "Good", "totalkeywords": 88, "performance": "10/20/15/43" },
    { id: 2, "srNo": 2, "website": "https://www.hubspot.com/", "projectManager": "Abdul Khalid", "rankingStatus": "Poor", "totalkeywords": 20, "performance": "10/10/0/0" },
    { id: 3, "srNo": 3, "website": "https://www.marketermilk.com/", "projectManager": "Vrushali", "rankingStatus": "Average", "totalkeywords": 10, "performance": "10/0/0/0" },
    { id: 4, "srNo": 4, "website": "https://www.hubspot.com/", "projectManager": "Poonam", "rankingStatus": "Very Good", "totalkeywords": 30, "performance": "10/20/0/0" },
    { id: 5, "srNo": 5, "website": "https://sproutsocial.com/insights/", "projectManager": "Bhushan", "rankingStatus": "Excellent", "totalkeywords": 40, "performance": "10/20/10/0" }
  ]

  const columns = [
    {
      dataField: "srNo",
      text: "Sr. No.",
      formatter: (_, item) => (
        <span>{item?.srNo}.</span>
      ),
    },
    {
      dataField: "website",
      text: "website",
      formatter: (_, item) => (
        <span style={{ "--color": "#0f92ef", textDecoration: "underline" }}>{item?.website}</span>
      ),
    },
    {
      dataField: "projectManager",
      text: "Project Manager",
      formatter: (_, item) => (
        <span>{item?.projectManager}</span>
      ),
    },
    {
      dataField: "rankingStatus",
      text: "Ranking Status",
      formatter: (_, item) => item?.rankingStatus ? item?.rankingStatus : '-',
    },
    {
      dataField: "totalkeywords",
      text: 'Total no. of keywords',
      formatter: (_, item) => item?.totalkeywords ? item?.totalkeywords : '-',
    },
    {
      dataField: "performance",
      text: 'Performance',
      formatter: (_, item) => item?.performance ? item?.performance : '-',
    },
  ];

  const tableId = 'keyword_ranking_insight';
  const { pagination } = TablePagination(teamData, tableId, 10);
  return (
    <>
      <div className='modal-body agency-dashboard-overview'>
        <ToolkitProvider
          bootstrap4
          keyField="id"
          data={teamData || []}
          columns={columns}
          search
          columnToggle
        >
          {
            props => (
              <>
                <div className='title-list-block flex-wrap'>
                  <h5 className='mb-0'>Keyword Ranking</h5>
                  <CommonSearchBar searchProps={props.searchProps} className="ms-auto" />
                  <button type="button" className="modal-btn-close" onClick={handleClose}><i className="ri-close-line"></i></button>
                </div>
                <div className="card-table-block">
                  <CustomTable
                    {...props.baseProps}
                    pagination={getPagination(teamData, pagination)}
                  // loading={loading}
                  />
                </div>
              </>
            )
          }
        </ToolkitProvider>
      </div>
    </>
  )
}

export default KeywordRankingModal