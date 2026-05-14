import React from 'react';
import { Spinner } from 'react-bootstrap';

const ConnectionsCard = ({ iconSrc, title, btnName, role, loadingToken, connectAction }) => (
  <>
    <div className="card connections-card mb-0">
      <div className="card-body">
        <div className="card-icon">
          <div className="icons">
            <img src={iconSrc} alt={title} title={title} />
          </div>
          <span>{title}</span>
        </div>
        <div className="card-content">
          {role === 'super_admin' ? (
            <div className="alert alert-warning justify-content-center mb-0" role="alert">
              The {title} accounts are still awaiting integration. Let's Connect
            </div>
          ) : (
            <div className="action-btn">
              <button className="btn btn-primary btn-sm" disabled={loadingToken} type="button" onClick={connectAction}>
                Connect with {btnName}
                {loadingToken && <Spinner className="ms-2" size="sm" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  </>
);

export default ConnectionsCard;
