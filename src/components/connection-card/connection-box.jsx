import { OverlayTrigger, Spinner, Tooltip } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { LimitCard } from '../icons/icons';
import { useSelector } from 'react-redux';
import ConnectAdminModal from '../../pages/SubscriptionPlanList/ConnectAdmin-modal';

const ConnectionCards = ({iconSrc, imageSrc, title, recrawlBtn, connectAction, role, loadingToken, limit_status, limit_close, noPermissions }) => {
  const { id } = useParams();
  const { userInfo } = useSelector((state) => state?.userInfo);
  const handleConnectClose = () => limit_close(false);

  return (
    <div className='connection-item'>
      {iconSrc && <div className='connection-icon'>
        <img src={iconSrc} alt={title} />
      </div>
      }
      <div className='content-block'>
        <div className='connection-image'>
          <img src={imageSrc} alt={title} />
        </div>
        <div className='connection-text'>
          <h5>{title}</h5>
          {role === 'super_admin' ? (
            recrawlBtn ? recrawlBtn :
              <div className="alert alert-warning justify-content-center mb-0" role="alert">
                The {title} accounts are still awaiting integration. Let's Connect
              </div>
          ) : (<div className='action-btn-block'>
            <div className="action-btn">
              {window.location.pathname === `/project/${id}/detail` || window.location.pathname === `/project/${id}/report` || window.location.pathname === `/project/${id}/summary` || window.location.pathname === `/project/${id}/competitor` ?
                noPermissions ? <OverlayTrigger
                  key="tooltip"
                  overlay={<Tooltip className="url-tooltip custom-tooltip" id="tooltip">You have no access. Please contact your admin.</Tooltip>}
                >
                  <button className="btn btn-green btn-sm" type="button">
                    Connect {loadingToken ? <Spinner className="ms-2" size="sm" /> : <i className="ri-add-line"></i>}
                  </button>
                </OverlayTrigger> :
                  <button className="btn btn-green btn-sm" disabled={loadingToken || noPermissions} type="button" onClick={connectAction}>
                    Connect {loadingToken ? <Spinner className="ms-2" size="sm" /> : <i className="ri-add-line"></i>}
                  </button> :
                <button className="btn btn-green btn-sm" disabled={loadingToken || noPermissions} type="button" onClick={connectAction}>
                  Connect {loadingToken ? <Spinner className="ms-2" size="sm" /> : <i className="ri-add-line"></i>}
                </button>
              }
            </div>
            {userInfo?.parent_id ?
              <ConnectAdminModal
                show={limit_status}
                onHide={handleConnectClose}
              /> :
              limit_status ? <LimitCard onClose={limit_close} /> : ''
            }
          </div>
          )}

        </div>
      </div>
    </div>
  )
};

export default ConnectionCards;
