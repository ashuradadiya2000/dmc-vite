import { useEffect, useState } from 'react';
import TablePagination from '../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import CustomTable from '../../components/table';
import { CommonSearchBar, errorToast, getPagination } from '../../helper';
import { getCompetitiveFailedApis } from '../../services/competitive-failed-apis';
import { RrocketGreenIcon, RrocketRedIcon } from '../../components/icons/icons';
import moment from 'moment';

const CompetitiveFailedApis = () => {
  const [loading, setLoading] = useState(false);
  const [failedData, setFailedData] = useState([]);

  useEffect(() => {
    fetchFailedApis();
  }, []);

  const fetchFailedApis = async () => {
    setLoading(true);
    try {
      const { data, status } = await getCompetitiveFailedApis();
      if (status === 200 && data?.status) {
        setFailedData(data.data || []);
      }
    } catch (error) {
      errorToast(error);
      setLoading(false);
    }
  };

  const columns = [
    {
      dataField: 'id',
      text: 'No.',
      formatter: (e, item, index) => {
        return index + 1;
      },
    },
    {
      dataField: 'domain',
      text: 'Domain',
    },
    {
      dataField: 'user_email',
      text: 'User Email',
      formatter: (cell) => cell || 'N/A',
    },
    {
      dataField: 'location_name',
      text: 'Location',
    },
    {
      dataField: 'language',
      text: 'Language',
    },
    {
      dataField: 'backlink_api',
      text: 'Backlink API',
      formatter: (_, item) => item?.backlink_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    // {
    //   dataField: 'is_g_ads',
    //   text: 'Google Ads',
    //   formatter: (_, item) => {
    //     return (
    //       <>{item?.is_g_ads ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
    //     );
    //   },
    // },
    {
      dataField: 'ranked_keywords_api',
      text: 'Ranked Keywords API',
      formatter: (_, item) => item?.ranked_keywords_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    {
      dataField: 'page_intersection_api',
      text: 'Page Intersection API',
      formatter: (_, item) => item?.page_intersection_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    {
      dataField: 'bulk_traffic_api',
      text: 'Bulk Traffic API',
      formatter: (_, item) => item?.bulk_traffic_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    {
      dataField: 'traffic_cost_api',
      text: 'Traffic Cost API',
      formatter: (_, item) => item?.traffic_cost_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    {
      dataField: 'ads_search_api',
      text: 'Ads Search API',
      formatter: (_, item) => item?.ads_search_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    {
      dataField: 'competitors_domain_api',
      text: 'Competitors Domain API',
      formatter: (_, item) => item?.competitors_domain_api ? <RrocketGreenIcon /> : <RrocketRedIcon />,
    },
    {
      dataField: 'created_at',
      text: 'Created At',
      sort: true,
      formatter: (_, item) => {
        return (
          <span>
            {item?.created_at ? moment(item?.created_at).format("DD/MM/YYYY, HH:mm:ss") : "-"}
          </span>
        );
      },
    },
    // {
    //   text: 'Action',
    //   formatter: (_, row) => {
    //     return (
    //       <button className='btn btn-orange btn-sm'>
    //         Re-audit
    //       </button>
    //     );
    //   },
    // },
  ];

  const tableId = 'competitive_failed_api_table';
  const { pagination } = TablePagination(failedData, tableId, 10);

  return (
    <ToolkitProvider
      bootstrap4
      keyField="id"
      data={failedData}
      columns={columns}
      search
    >
      {
        props => (
          <>
            <div className='title-list-block mb-0 card-title-list'>
              <h5 className='text-capitalize mb-0'>Competitive Research DataForSEO Failed API's</h5>
              <CommonSearchBar searchProps={props.searchProps} />
            </div>
            <div className="gtable mb-4 card-table-block">
              <CustomTable
                {...props.baseProps}
                pagination={getPagination(failedData, pagination)}
                loading={loading}
              />
            </div>
          </>
        )
      }
    </ToolkitProvider>
  );
};

export default CompetitiveFailedApis;
