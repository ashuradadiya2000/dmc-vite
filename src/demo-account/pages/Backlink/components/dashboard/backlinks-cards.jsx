import React, { useEffect, useState } from 'react'
import { formatCash } from '../../../../../helper'
import { BacklinksIcons, DomainTrustIcons, IPSIcons, NofollowIcons, PlaneGreenIcons, PlaneRedIcons, ReferringIcons, ToxicScoreIcons } from '../../../../../components/icons/icons';
import SearchSelect from '../../../../../components/select';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import moment from 'moment';
import { useNavigate, useParams } from 'react-router-dom';
import CustomTooltip from '../../../../../pages/Backlink/components/custom-tooltip';

const BacklinksCards = ({ data, compareItem, setStatus }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectFollow, setSelectFollow] = useState("");
  useEffect(() => {
    if (data?.dofollow_counts) {
      setSelectFollow({ value: data?.dofollow_counts, label: 'Dofollow' })
    }
  }, [data]);

  const dofollowData = [
    { value: data?.dofollow_counts ?? 0, label: 'Dofollow' },
    { value: (data?.backlink_count ?? 0) - (data?.dofollow_counts ?? 0), label: 'Nofollow' }
  ]
  const CardItem = ({ title, icon, value, className = '', tooltip, upDownCount, tabname, cardName }) => {
    const upDownData = <sup className={value - upDownCount >= 0 ? 'text-green' : 'text-red'}>{value - upDownCount >= 0 ? <PlaneGreenIcons /> : <PlaneRedIcons />}{title === 'Domain Trust' ? (value - upDownCount)?.toFixed(2) : value - upDownCount}</sup>
    const progressValue = ((value - upDownCount) / upDownCount) * 100
    const progressCount = progressValue >= 0 ? progressValue : (progressValue * -1);

    const handleChangePage = () => {
      if (tabname) {
        setStatus("details");
        navigate(`/demo/project/${id}/backlink?mode=${tabname}`)
      } else if (cardName) {
        setStatus("details");
        if (selectFollow?.label === 'Dofollow') {
          localStorage.setItem("dofollow_nofollow", 'Dofollow');
        } else {
          localStorage.setItem("dofollow_nofollow", 'Nofollow');
        }
      }
    }
    return (
      <div className={`col-sm-6 col-md-4 col-xxl-2`}>
        <div className='card-items' onClick={handleChangePage}>
          <div className='card-title'>
            {cardName === 'dofollow_card' ? <h5 onClick={(e) => e.stopPropagation()}>{title}</h5> : <h5>{title}</h5>}
            <div className='card-icons'>{icon}</div>
          </div>
          <div className={`card-content ${className}`}>
            <div className='left-content'>
              <h3>
                {(title === 'Domain Trust' || title === 'Toxic Score') ? value : formatCash(value)}
                <OverlayTrigger
                  key="tooltip"
                  overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">{moment(compareItem?.date)?.format("DD MMM YYYY")}</Tooltip>}
                >
                  <span>{upDownCount ? upDownData : ''}</span>
                </OverlayTrigger>
                {tooltip}</h3>
            </div>

            {upDownCount ? <div className={`progresss-content ${progressValue >= 0 ? 'success-progress' : 'danger-progress'}`}>
              <span>{progressValue?.toFixed(2)}%</span>
              <div className="progress">
                <div className="progress-bar custom-tooltip" role="progressbar"
                  style={{ width: `${progressCount}%` }}
                  aria-valuenow={progressCount}
                  aria-valuemin="0"
                  aria-valuemax="100">
                </div>
              </div>
            </div>
              : ''}
          </div>
        </div>
      </div>
    )
  };
  return (
    <>
      <div className='backlinks-card-items row mb-4 g-3 g-lg-4'>
        <CardItem
          title="Domain Trust"
          icon={<DomainTrustIcons />}
          value={data?.avg_domain_from_rank?.toFixed(2) ?? 0}
          upDownCount={compareItem?.rank / 10}
          tabname='referring'
        />

        <CardItem
          title="Toxic Score"
          icon={<ToxicScoreIcons />}
          value={data?.avg_backlink_spam_score?.toFixed(2) ?? 0}
          className="error-content"
          tabname='toxic'
        />

        <CardItem
          title="Referring Domain"
          icon={<ReferringIcons />}
          value={data?.referring_domain_count ?? 0}
          upDownCount={compareItem?.referring_domains}
          tabname='referring'
        />

        <CardItem
          title="Backlinks"
          icon={<BacklinksIcons />}
          value={data?.backlink_count ?? 0}
          upDownCount={compareItem?.referring_pages}
          tabname='backlinks'
          tooltip={
            <CustomTooltip
              homeCount={formatCash(data?.home_page_link_count) ?? 0}
              homeDec="Links to Home page"
              pagesCount={formatCash(data?.inner_page_link_count) ?? 0}
              pagesDec="Links to other pages"
            />
          }
        />

        <CardItem
          title={
            <SearchSelect
              options={dofollowData || []}
              getOptionLabel={(opt) => opt?.label}
              getOptionValue={(opt) => opt.value}
              value={selectFollow ?? ''}
              onChange={(value) => setSelectFollow(value)}
              placeholder="follow"
              maxMenuHeight={100}
              className="follow-dropdown"
              isSearchable={false}
            />
          }
          cardName='dofollow_card'
          icon={<NofollowIcons />}
          tabname='backlinks'
          value={selectFollow?.value ?? 0}
          upDownCount={selectFollow?.label === 'Dofollow' ? (compareItem?.referring_pages - compareItem?.referring_pages_nofollow) : compareItem?.referring_pages_nofollow}
        />

        <CardItem
          title="IP's"
          icon={<IPSIcons />}
          value={data?.ip_count ?? 0}
          upDownCount={compareItem?.referring_ips}
          tabname='referring'
        />
      </div>
    </>
  )
}

export default BacklinksCards