import { AiCaptainIcon, AiFlashlightIcon, AiSummaryIcon } from '../icons/icons';
import { Collapse, Spinner } from 'react-bootstrap';
import { htmlDataTag, Skeleton } from '../../helper';

const AISummaryCard = (props) => {
  const { title, openCollapse, collapseKey, handleActionBtn, loading, contentText, errorContent, dataLoading } = props;

  return (
    <div className={`summary-ai-block ${openCollapse === collapseKey ? 'is_open' : ''}`}>
      <div className='summary-ai-header'>
        <div className='title-icon-block'>
          <AiSummaryIcon />
          <h4>{title}</h4>
        </div>
        <div className='ai-btn-block'>
          <AiFlashlightIcon className="flashlight-icon" />
          <button className='btn btn-primary' disabled={loading || dataLoading} onClick={() => handleActionBtn(collapseKey)}>
            <AiCaptainIcon />Ask DM Captain! {loading && <Spinner size='sm' />}
          </button>
        </div>
      </div>
      <Collapse in={openCollapse === collapseKey} timeout={300}>
        <div className="summary-collapse-block">
          <div className="summary-dec-block">
            {errorContent ? <div className="ai-api-error">{errorContent}</div> : loading ? (
              <>
                <Skeleton width="25%" height="18px" />
                <Skeleton width="83%" height="18px" />
                <Skeleton width="93%" height="18px" />
                <Skeleton width="90%" height="18px" />
                <Skeleton width="95%" height="18px" />
              </>
            ) : (
              <>
                {contentText ? <div className="message-text" dangerouslySetInnerHTML={{ __html: htmlDataTag(contentText) }}></div> : <div className="text-center text-danger">We weren’t able to retrieve a valid response at the moment.</div>}
              </>
            )}
          </div>
        </div>
      </Collapse>
    </div>
  )
}

export default AISummaryCard;
