import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { AuditWebsiteSecurityList } from '../../../../../services/website-audit';
import moment from 'moment';
import ExportWebsiteSecurityTableData from '../../../../../components/export-audit-table/audit-website-security';
import { LoadingMessage } from '../../../../../helper';

const WebsiteSecurityTableList = ({ setSecurityData, securityData, statusItem }) => {
  let { id } = useParams();
  const [loading, setLoading] = useState(false);

  const GetWordCount = async () => {
    try {
      setLoading(true);
      const { data, status } = await AuditWebsiteSecurityList(atob(id));
      if (status === 200) {
        setSecurityData({
          ...data?.data,
          expiration_date: data?.data?.ssl_cert_expires ? new Date() > new Date(data?.data?.ssl_cert_expires) ? true : false : false
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetWordCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const seo_filter = localStorage.getItem("seo_filter");
  const dataTable = () => {
    return (
      <div className="gtable mb-3">
        <div className="table-responsive">
          <table className='table collapse-table-block'>
            <thead>
              <tr>
                <th width="40px"></th>
                <th width="32%">Website Security</th>
                <th width="210px">Details</th>
                <th width="200px">Discovered</th>
                <th>
                  {seo_filter !== 'passed' && <div className='error-item-block'>
                    <span className='download-icons'>
                      <img src={require('../../../../../assets/images/trello.png')} alt="" />
                      <ExportWebsiteSecurityTableData
                        csvdata={securityData}
                        date={securityData?.updated_at}
                        page_name='website-security'
                      />
                    </span>
                  </div>}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={7}><LoadingMessage /></td></tr> : <>
                {statusItem !== 'error' && statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && seo_filter !== 'passed' && (
                  <>
                    <tr>
                      <td className='number-text' style={{ '--bg-color': `${securityData?.expiration_date === true ? '#F1B306' : ''}` }}>1</td>
                      <td>
                        <span className='titles-tooltip'>
                          SSL certificate expires
                          {/* <CustomTooltip
                            issueDescription="The SSL certificate is nearing its expiration date."
                            resolution="Renew the SSL certificate before it expires."
                          /> */}
                        </span>
                      </td>
                      <td>{securityData?.ssl_cert_expires ? moment(securityData?.ssl_cert_expires).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                      <td className='white-space'>{securityData?.updated_at ? moment(securityData.updated_at).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                      <td></td>
                    </tr>
                  </>
                )}
                {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' && securityData?.ssl_validation === 0 ?
                  <tr>
                    <td className='number-text' style={{ '--bg-color': `${securityData?.ssl_validation === 0 ? '#F1B306' : ''}` }}>2</td>
                    <td>
                      <span className='titles-tooltip'>
                        SSL Validation
                        {/* <CustomTooltip
                          issueDescription="The SSL certificate has validation issues."
                          resolution="Ensure the SSL certificate is correctly configured and valid."
                        /> */}
                      </span>
                    </td>
                    <td>
                      <img src={require(`../../../../../assets/images/${securityData?.ssl_validation === 0 ? 'close-red.png' : 'check-green.png'}`)} width={20} alt="" />
                    </td>
                    <td  className='white-space'>{securityData?.updated_at ? moment(securityData.updated_at).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                    <td></td>
                  </tr> : <tr>
                    <td className='number-text' style={{ '--bg-color': `${securityData?.ssl_validation === 0 ? '#F1B306' : ''}` }}>2</td>
                    <td>
                      <span className='titles-tooltip'>
                        SSL Validation
                        {/* <CustomTooltip
                          issueDescription="The SSL certificate has validation issues."
                          resolution="Ensure the SSL certificate is correctly configured and valid."
                        /> */}
                      </span>
                    </td>
                    <td>
                      <img src={require(`../../../../../assets/images/${securityData?.ssl_validation === 0 ? 'close-red.png' : 'check-green.png'}`)} width={20} alt="" />
                    </td>
                    <td  className='white-space'>{securityData?.updated_at ? moment(securityData.updated_at).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                    <td></td>
                  </tr>}
                {statusItem !== 'error' && statusItem !== 'warnings' && statusItem !== 'notices' && statusItem !== 'suggestion' && seo_filter !== 'passed' && (
                  <>
                    <tr>
                      <td className='number-text'>3</td>
                      <td>
                        <span className='titles-tooltip'>
                          SSL Certificate issuer
                          {/* <CustomTooltip
                            issueDescription="Issues with the SSL certificate issuer."
                            resolution="Ensure the SSL certificate is issued by a trusted Certificate Authority (CA)."
                          /> */}
                        </span>
                      </td>
                      <td className='white-space'>{securityData?.ssl_cert_issuer ? securityData?.ssl_cert_issuer : '-'}</td>
                      <td className='white-space'>{securityData?.updated_at ? moment(securityData.updated_at).format("DD MMM YYYY (hh:mm)") : '-'}</td>
                      <td></td>
                    </tr>
                  </>
                )}
              </>}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  return (
    <>
      {statusItem !== 'error' && statusItem !== 'notices' && statusItem !== 'suggestion' &&
        <>
          {securityData?.ssl_validation === 0 && dataTable()}
          {seo_filter === 'passed' && securityData?.ssl_validation === 1 && dataTable()}
          {seo_filter === 'all_issues' && !statusItem && dataTable()}
        </>
      }
    </>
  )
}

export default WebsiteSecurityTableList
