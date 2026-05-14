import { useEffect } from "react";
import { Outlet, useNavigate, useParams, useLocation } from "react-router-dom";
import HeaderNavbar from "../components/Header";
import Footer from "../components/footer";
import { useSelector } from "react-redux";
import { authStorage } from "../helper/auth";

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const { userInfo, user } = useSelector((state) => state);
  const { userPermissions, role } = useSelector((state) => state?.user);
  const freePlan = localStorage.getItem("freePlan");
  const islogged = authStorage.authToken && user.islogged;
  const signup_email = localStorage.getItem('signup_email');
  const signup_new = localStorage.getItem('signup_new');
  const pathName = location.pathname;
  const pageNamePath = pathName.split('/')[1];

  useEffect(() => {
    if (!['cms', 'cms_sub_user'].includes(user?.role)) {
      if (userInfo?.userInfo?.is_active == 0 && pageNamePath !== 'reset-password') {
        navigate('/subscription-plan');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userInfo?.userInfo?.is_active])

  useEffect(() => {
    const body = document.body;
    body.classList.remove('super_admin', 'main-admin');

    if (["cms", "cms_sub_user"].includes(user?.role)) {
      body.classList.add('cms_admin');
    }

    if (user?.role === "super_admin") {
      body.classList.add('super_admin');
    }
  }, [user?.role]);

  useEffect(() => {
    const { pathname } = location;

    if (pathname === '/subscription-plan' || pathname === `/project/${id}/seo-audit`) {
      document.body.classList.add('visible-block');
    } else {
      document.body.classList.remove('visible-block');
    }
    if (pathname === `/project/${id}/connections`) {
      document.body.classList.add('connections-page-block');
    } else {
      document.body.classList.remove('connections-page-block');
    }

    if (pathname === '/chatbot-project' || pathname === '/chatbot-project-modal') {
      document.body.classList.add('chatbot-page');
    } else {
      document.body.classList.remove('chatbot-page');
    }

    if (pathname === '/keyword-research') {
      document.body.classList.add('research-wrapper');
    } else {
      document.body.classList.remove('research-wrapper');
    }

    if (islogged && pageNamePath === 'reset-password') {
      document.body.classList.add('token-reset');
    } else {
      document.body.classList.remove('token-reset');
    }
  }, [window.location.pathname]);

  return (
    <div className={`main-wrapper ${(signup_email || signup_new) ? 'new-user-signup-page' : pageNamePath === 'create-report' || pageNamePath === 'update-report' ? 'create-report-page' : ''} ${(role !== 'client' || userPermissions?.includes('agency_dashboard')) ? '' : 'no-agency-dashboard'}`}>
      {islogged && !['reset-password', 'create-report', 'update-report'].includes(pageNamePath) && <HeaderNavbar />}
      {role === 'admin' && freePlan && !['projects-dashboard', 'subscription-plan', 'create-report', 'update-report'].includes(pageNamePath) && (!signup_email || !signup_new) ? (
        <div className="upgrade-starter-btn">
          <span className="btn btn-green btn-sm gap-2" onClick={() => navigate('/subscription-plan')} >
            <i className="ri-flashlight-fill font-size-16"></i> Upgrade to Starter
          </span>
        </div>
      ) : ''}

      <div className={`main-content ${(signup_email || signup_new) ? 'new-user-signup' : pathName?.split('/')[3] === 'edit-page-layout' ? 'edit-page-layout' : ''}`}>
        <div className="page-content">
          <div className="container-fluid">
            <Outlet />
            {/* {user?.role && !["super_admin", "executive", "others", "client"]?.includes(user?.role) && window.location.pathname !== "/chatbot-ai" && islogged && pageNamePath !== 'reset-password' && pageNamePath !== 'create-report' && pageNamePath !== 'update-report' && pageNamePath !== 'edit-profile' && !signup_email && !signup_new && (
              <FloatingChatbotIcon />
            )} */}
          </div>
        </div>
        {islogged && !['reset-password', 'create-report', 'update-report'].includes(pageNamePath) && !signup_email && !signup_new && <Footer />}
      </div>
    </div>
  );
};

export default Layout;