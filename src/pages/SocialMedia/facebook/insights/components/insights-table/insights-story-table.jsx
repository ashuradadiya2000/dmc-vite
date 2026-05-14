import React, { useEffect, useState } from 'react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { FbStoryData } from '../../../../../../services/facebook-meta';
import CustomTable from '../../../../../../components/table';
import TablePagination from '../../../../../../components/table/table-pagination';
import ToolkitProvider from 'react-bootstrap-table2-toolkit/dist/react-bootstrap-table2-toolkit';
import moment from 'moment-timezone';
import { getPagination } from '../../../../../../helper';

const InsightsStoryTable = ({ fbPageId, fbInsightsToken, storyData, setStoryData }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (fbPageId && fbInsightsToken) {
      FbGetPostData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fbPageId]);

  const FbGetPostData = async () => {
    setStoryData([]);
    try {
      setLoading(true);
      const payload = {
        project_id: atob(id),
        access_token: fbInsightsToken,
        page_id: fbPageId,
        // date_range:selectChartStatus?.selectCustomDate == false ? selectChartStatus?.periodvalue : "CUSTOM" + ' ' + moment(selectCustomDate ?.start).format('YYYY-MM-DD') + ' ' + moment(selectCustomDate ?.end).format('YYYY-MM-DD'),
      }
      var { data, status } = await FbStoryData(payload);
      if (status === 200) {
        const sortedData = data?.data && data?.data?.sort((a, b) => new Date(b?.created_time) - new Date(a?.created_time));
        setStoryData(sortedData);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);

    }
  };

  const columns = [
    {
      dataField: 'media_type',
      text: 'type',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        return (
          item?.media_type ? <sapn className="text-capitalize">{item?.media_type}</sapn> : '-'
        );
      },
    },
    {
      dataField: 'creation_time',
      text: 'create time',
      classes: 'ps-4',
      headerClasses: 'ps-4',
      formatter: (_, item) => {
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        return (
          item?.creation_time ? moment.utc(item?.creation_time).tz(timeZone).format('DD MMM YYYY hh:mm A') : '-'
        );
      },
    },
    {
      text: 'Actions',
      formatter: (_, item) => {
        return (
          <div className="d-flex">
            <button className='me-2 text-danger p-1' style={{ border: 0 }}>
              <OverlayTrigger key="tooltip" overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">Story Link</Tooltip>}>
                <Link to={item?.url} target='_blank'>
                  <i className="ri-external-link-line font-size-16"></i>
                </Link>
              </OverlayTrigger>
            </button>
          </div>
        );
      },
      headerStyle: () => {
        return { width: 150, minWidth: 150 };
      },
    }
  ];

  const tableId = 'fbInsightsstory';
  const { pagination } = TablePagination(storyData, tableId, 10);

  return (
    <>
      <ToolkitProvider
        bootstrap4
        keyField="id"
        data={storyData || []}
        columns={columns}
        search
      >
        {
          props => (
            <>
              <div className="gtable">
                <CustomTable
                  {...props.baseProps}
                  pagination={getPagination(storyData, pagination)}
                  loading={loading}
                />
              </div>
            </>
          )
        }
      </ToolkitProvider>
    </>
  )
}

export default InsightsStoryTable
