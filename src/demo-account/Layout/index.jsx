
import { Outlet, useParams } from "react-router-dom";
import HeaderNavbar from "../components/Header";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import Footer from "../../components/footer";

const Layout = () => {
  const { id } = useParams();
  const { user } = useSelector((state) => state);
  useEffect(() => {
    if (window.location.pathname === '/subscription-plan' || window.location.pathname === `/demo/project/${id}/seo-audit`) {
      document.body.classList.add('visible-block');
    } else {
      document.body.classList.remove('visible-block');
    }
    if (window.location.pathname === '/chatbot-project' || window.location.pathname === '/chatbot-project-modal') {
      document.body.classList.add('chatbot-page');
    } else {
      document.body.classList.remove('chatbot-page');
    }
    if (user?.demo === true) {
      document.body.classList.add('demo_account');
    } else {
      document.body.classList.remove('demo_account');
    }
  }, [window.location.pathname]);
  return (
    <div className="main-wrapper">
      <HeaderNavbar />
      <div className='main-content'>
        <div className="page-content">
          <div className="container-fluid">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;