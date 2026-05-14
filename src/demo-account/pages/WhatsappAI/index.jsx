
import React, { useEffect, useState } from 'react'
import PageTopheader from '../../../components/connection-card/top-header';
import { DMCLogo } from '../../../components/icons';
import WpPlanList from './wp-planList';
import { useNavigate } from 'react-router-dom';
import { whatsappPlan } from './data';

const WhatsappAIPage = () => {
  const navigate = useNavigate();
  const [isLoadingIndex, setIsLoadingIndex] = useState(null);
  const [planList, setPlanList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [messagePrice, setMessagePrice] = useState('');
  
  useEffect(() => {
    if(whatsappPlan){
      setPlanList(whatsappPlan);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [whatsappPlan]);

  useEffect(() => {
    setMessagePrice(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const domainName = window.location.hostname;
  const TopPageHeader = () => {
    return (
      <PageTopheader
        pageUrlName="chatbot"
        bgColor="53.9deg, #FFC9F4 3.53%, #BAE5FF 85.29%"
        pageName={<><h5><DMCLogo /><strong>DM</strong>Captain</h5>
          <div className='wp-barcode-scaner dropdown'>
            <button className="scaner-btn" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false">
              {domainName === 'online.dmcockpit.com' ? <img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /> : <img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" />}
            </button>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
              <div className='bar-code-block'>
                <span>No message? Scan me now</span>
                {domainName === 'online.dmcockpit.com' ? <a href='https://wa.me/919321707454?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/online-wp-barcode.jpeg")} alt="" /></a> : <a href='https://wa.me/917021128864?text=Hi' target='_blank' rel="noreferrer"><img src={require("../../../assets/images/dev-wp-barcode.jpeg")} alt="" /></a>}
              </div>
            </ul>
          </div>
        </>
        }
      />
    )
  }

  return (
    <>
      <div className='chatbot-wrapper'>
        <TopPageHeader />
        <div className='chartbot-banner'>
          <h3>Your All-in-One Marketing Mate</h3>
        </div>
        <WpPlanList
          isLoadingIndex={isLoadingIndex}
          planList={planList}
          loading={loading}
          messagePrice={messagePrice}
          setPlanList={setPlanList}
        />
      </div>
    </>
  )
}

export default WhatsappAIPage
