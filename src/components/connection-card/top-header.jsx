import { getFaviconUrl, safeAtob } from '../../helper'

const PageTopheader = ({ bgColor, urlName, projectName, pageName, iconName, calendarComponent, disconnectBtn, pageUrlName, titleClassName }) => {
  const project_title = localStorage.getItem('project_title') && safeAtob(localStorage.getItem('project_title'));
  return (
    <>
      <div className='page-top-header' style={{ "--bg-gradient": bgColor }}>
        <div className='row g-2'>
          {(urlName || projectName) && <div className={(!calendarComponent || !disconnectBtn) ? 'col-6 col-md-6 col-lg-4' : 'col-6 col-lg-4'}>
            <div className='page-url-logo'>
              <div className='url-logo'>
                <img src={getFaviconUrl(projectName)} title={projectName} alt="" />
              </div>
              <h4 className={titleClassName ? titleClassName : ''}>{urlName ?? project_title}</h4>
            </div>
          </div>
          }
          <div className={pageUrlName ? 'col-12 col-md-12' : (!calendarComponent || !disconnectBtn) ? 'col-6 col-md-6 col-lg-4' : 'col-6 col-lg-4'}>
            <div className="page-name">
              {pageName}
              {iconName ? iconName : ''}
            </div>
          </div>
          {(calendarComponent || disconnectBtn) && <div className={pageUrlName ? 'col-12 col-md-6' : 'col-lg-4'}>
            <div className='page-header-right-block'>
              {calendarComponent}
              {disconnectBtn}
            </div>
          </div>
          }
        </div>
      </div>
    </>
  )
}

export default PageTopheader
