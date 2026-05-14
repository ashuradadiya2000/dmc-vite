import { useState } from 'react';
import moment from 'moment';
import CustomTable from '../../../components/table';
import { CheckSubscription, getPagination } from '../../../helper';
import { useSelector } from 'react-redux';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import { Link, useParams } from 'react-router-dom';
import TablePagination from '../../../components/table/table-pagination';
import { RrocketGreenIcon, RrocketRedIcon } from '../../../components/icons/icons';

const UserProjects = () => {
  const { user_id } = useParams();
  const [loginList, setLoginList] = useState();
  const [loading, setLoading] = useState(false);
  const { expired, varified } = CheckSubscription();
  const { userInfo } = useSelector((state) => state);
  const [dateList, setDateList] = useState([new Date(), new Date()]);

  // const getLoginHistory = async () => {
  //   try {
  //     setLoading(true);
  //     const start_date = moment(dateList[0]).format('YYYY-MM-DD') ?? "";
  //     const end_date = moment(dateList?.slice(-1)[0]).format('YYYY-MM-DD') ?? "";
  //     const { data, status } = await UserHistory(user_id, start_date, end_date);
  //     if (status === 200) {
  //       const arrList = isArrayValid(data?.data)?.map(item => ({
  //         email: item?.user?.email,
  //         full_name: `${item?.user?.first_name} ${item?.user?.last_name}`,
  //         ...item
  //       })) || [];
  //       setLoginList(arrList);
  //     }
  //     setLoading(false);
  //   } catch (error) {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   if (expired && varified && userInfo?.userInfo?.is_active == 1) {
  //     getLoginHistory();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [expired, varified, dateList]);

  const dataList = [
    {
      "id": "e7d9db7b-e4ba-410b-a5d0-d0da8233fbd1",
      "title": "gbim demo test",
      "keyword": 45,
      "ai_message": "10/100",
      "is_ranking_setup": 0,
      "seo_status": 1,
      "is_g_ads": 1,
      "is_ga4": 1,
      "is_gsc": 1,
      "is_fb_ads": 1,
      "is_insight_fb": 1,
      "is_insight_insta": 0,
      "is_linkedin": 1,
      "is_youtube": 1,
      "backlink_status": 0,
      "is_active": 0
    },
    {
      "id": "e7d9db7b-e4ba-saf-a5d0-d0da8233fbd1",
      "title": "Alps",
      "keyword": 14,
      "ai_message": "10/100",
      "is_ranking_setup": 0,
      "seo_status": 0,
      "is_g_ads": 1,
      "is_ga4": 0,
      "is_gsc": 1,
      "is_fb_ads": 0,
      "is_insight_fb": 1,
      "is_insight_insta": 0,
      "is_linkedin": 1,
      "is_youtube": 0,
      "backlink_status": 0,
      "is_active": 1
    },
    {
      "id": "e7d9db7b-e4ba-dfdd-a5d0-d0da8233fbd1",
      "title": "Project 1",
      "keyword": 59,
      "ai_message": "10/100",
      "is_ranking_setup": 0,
      "seo_status": 1,
      "is_g_ads": 0,
      "is_ga4": 0,
      "is_gsc": 1,
      "is_fb_ads": 0,
      "is_insight_fb": 1,
      "is_insight_insta": 0,
      "is_linkedin": 1,
      "is_youtube": 1,
      "backlink_status": 0,
      "is_active": 0
    }
  ]


  const columns = [
    {
      keyField: 'title',
      text: 'Project Name',
      formatter: (_, item) => {
        return item?.title ? item?.title : '-'
      },
    },
    {
      dataField: 'keyword',
      text: 'Keywords',
      formatter: (_, item) => {
        return (
          <>{item?.keyword ? item?.keyword : '-'}</>
        );
      },
    },
    {
      dataField: 'ai_message',
      text: 'AI Message',
      formatter: (_, item) => {
        return (
          <>{item?.ai_message ? item?.ai_message : '-'}</>
        );
      },
    },
    {
      dataField: 'is_g_ads',
      text: 'Google Ads',
      formatter: (_, item) => {
        return (
          <>{item?.is_g_ads ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_fb_ads',
      text: 'Meta Ads',
      formatter: (_, item) => {
        return (
          <>{item?.is_fb_ads ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_insight_fb',
      text: 'Facebook',
      formatter: (_, item) => {
        return (
          <>{item?.is_insight_fb ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_insight_insta',
      text: 'Instagram',
      formatter: (_, item) => {
        return (
          <>{item?.is_insight_insta ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_linkedin',
      text: 'Linkedin',
      formatter: (_, item) => {
        return (
          <>{item?.is_linkedin ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_youtube',
      text: 'YouTube',
      formatter: (_, item) => {
        return (
          <>{item?.is_youtube ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_ga4',
      text: 'Analytics',
      formatter: (_, item) => {
        return (
          <>{item?.is_ga4 ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_gsc',
      text: 'GSC',
      formatter: (_, item) => {
        return (
          <>{item?.is_gsc ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'seo_status',
      text: 'Audit',
      formatter: (_, item) => {
        return (
          <>{item?.seo_status ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'backlink_status',
      text: 'Backlinks',
      formatter: (_, item) => {
        return (
          <>{item?.backlink_status ? <RrocketGreenIcon /> : <RrocketRedIcon />}</>
        );
      },
    },
    {
      dataField: 'is_active',
      text: 'Status',
      formatter: (_, item) => {
        return (
          <>
            <span className={`table-status-btn ${item?.is_active === 0 ? 'active' : item?.is_active === 3 ? 'pending' : 'deactived'}`}>
              {item?.is_active === 0 ? 'Active' : item?.is_active === 3 ? 'Pending' : 'Deactived'}
            </span>
          </>
        );
      },
    },
  ];

  const tableId = 'userproject';
  const { pagination } = TablePagination(dataList, tableId, 10);
  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={dataList || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className='title-list-block mb-0 card-title-list'>
                <h5 className='text-capitalize mb-0'>Projects</h5>
              </div>
              <div className="gtable card-table-block">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(dataList, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  );
};

export default UserProjects;
