import { useEffect, useState } from "react";
import { BacklinkIcons } from "../../../components/icons/icons";
import CustomTable from "../../../components/table";
import TablePagination from "../../../components/table/table-pagination";
import { errorToast, getPagination, isArrayValid, UrlTooltip } from "../../../helper";
import { ProjectProgressCard } from "../data";
import { GetTeamBacklink } from "../../../services/manager-dashboard";

const BacklinkCard = ({ dateList, selectedTeam, handleShowProject }) => {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dateList && selectedTeam?.id) {
      GetTeamBacklinkList();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateList, selectedTeam]);

  const GetTeamBacklinkList = async () => {
    setDataList([])
    try {
      setLoading(true);
      const { data, status } = await GetTeamBacklink(selectedTeam?.id);
      if (status === 200) {
        const arrList = isArrayValid(data?.data?.projects)?.map(item => {
          let toxicData = {};
          if (item?.backlink_summary?.backlink_spam_score_count) {
            toxicData = JSON.parse(item.backlink_summary.backlink_spam_score_count);
          }
          return {
            ...item,
            avg_backlink_spam_score: item?.backlink_summary?.avg_backlink_spam_score ?? 0,
            non_toxic_0: toxicData?.non_toxic_0 ?? 0,
          };
        });

        setDataList({
          ...data?.data,
          projects: arrList,
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  const columns = [
    {
      dataField: "url",
      text: "website",
      formatter: (_, item) => {
        return (
          <>
            <UrlTooltip value={item?.url} title={item?.title} />
          </>
        );
      },
    },
    {
      dataField: "avg_backlink_spam_score",
      text: "Toxic",
      headerStyle: () => {
        return { minWidth: '120px' };
      },
      formatter: (_, item) => <span style={{ "--color": "#EA544D" }}>{item?.avg_backlink_spam_score ?? 0}%</span>,
    },
    // {
    //   dataField: "potential_toxic",
    //   text: "Potential Toxic",
    //   headerStyle: () => {
    //     return { minWidth: '120px' };
    //   },
    //   formatter: (_, item) => <span style={{ "--color": "#FF9B31" }}>{item?.potential_toxic ?? 0}%</span>,
    // },
    {
      dataField: "non_toxic_0",
      text: "Non-Toxic",
      headerStyle: () => {
        return { minWidth: '120px' };
      },
      formatter: (_, item) => <span style={{ "--color": "#87E6A9" }}>{item?.non_toxic_0 ?? 0}%</span>,
    },
  ];

  const tableId = 'backlink_audit';
  const { pagination } = TablePagination(dataList?.projects, tableId, 10);
  return (
    <>
      <div className='card card-body'>
        <div className='card-title-block'>
          <h6><BacklinkIcons fill="#2D023D" />Backlink Audit</h6>
        </div>
        <div className="row g-3">
          <div className="col-md-6">
            <ProjectProgressCard
              title="Total Projects"
              totalCount={(dataList?.connected ?? 0) + (dataList?.pending ?? 0)}
              legendTitle="Backlink Audit Status"
              progressData={[
                { label: 'Connected', value: dataList?.connected ?? 0, color: '#8D8AEB', data: dataList?.projects },
                { label: 'Pending', value: dataList?.pending ?? 0, color: '#DFDFDF', data: dataList?.projects },
              ]}
              handleShow={handleShowProject}
            />
          </div>
          <div className="col-md-6">
            <div className="card-table-block manager-card-table sm-table-scroll">
              <CustomTable
                bootstrap4
                keyField="id"
                data={dataList?.projects || []}
                columns={columns}
                pagination={getPagination(dataList?.projects, pagination)}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BacklinkCard
