import { useEffect, useState } from 'react';
import { Modal, Spinner } from 'react-bootstrap';
import AnalyticsTab from './analytics';
import { GetAccounts, GetAccountsName, GetToken, GoogleConnect, GoogleConnectLogin, LookupRefreshToken } from '../../../services/google-ads';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { GetGoogleCredentials, GoogleCredentialsDestroy, StoreGoogleCredentials } from '../../../services/google-api';
import { toast } from 'react-toastify';
import AccountInfoTable from './analytics/components/account-info-table';
import SocilaMediaExpiredCard from '../../../components/expired-card/social-media-card';
import ConnectionCards from '../../../components/connection-card/connection-box';
import DisconnectApi from '../../../components/common-api';
import { errorToast, navigateApiCall } from '../../../helper';

const GoogleAdsPageList = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const search = new URLSearchParams(location.search);
  const google_access_code = search.get('code');
  const state = search.get('state');
  const { role, userPermissions } = useSelector((state) => state?.user);
  const { userInfo } = useSelector((state) => state?.userInfo);
  const [show, setShow] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [accountList, setAccountList] = useState(null);
  const [accountInfo, setAccountInfo] = useState([]);
  const [allAccountData, setAllAccountData] = useState([]);
  const customer_id = localStorage.getItem('g_ads_customer_id')
  const [customerId, setCustomerId] = useState('');
  const g_ads_manager_id = localStorage.getItem('g_ads_manager_id')
  const [managerId, setManagerId] = useState(g_ads_manager_id);
  const g_ads_currency = localStorage.getItem('g_ads_currency')
  const [googleCurrency, setGoogleCurrency] = useState(g_ads_currency);
  const google_token = localStorage.getItem('google_token');
  const [googleToken, setGoogleToken] = useState(google_token);
  const [loading, setLoading] = useState(false);
  const gads_access = localStorage.getItem('gads_access');
  const [GadsAccess, setGadsAccess] = useState(Boolean(gads_access));
  const [loadingDestroy, setLoadingDestroy] = useState(false);
  const paid_ads = localStorage.getItem('paid_ads');
  const [showDisconnect, setShowDisconnect] = useState(false);
  const [exitLimit, setExitLimit] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [storeLoading, setStoreLoading] = useState(false);

  const handleClose = () => {
    setShow(false);
  };
  useEffect(() => {
    if (queryParams.get('mode') === 'show_cr') {
      setShow(true);
      if (queryParams.has('mode')) {
        queryParams.delete('mode');
        navigate(window.location.pathname);
      }
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [queryParams.get('mode')]);

  useEffect(() => {
    if (google_access_code && search) {
      GoogleGetToken();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, search])

  const GoogleGetToken = async () => {
    try {
      let payload = {
        google_access_code: google_access_code,
        mytoken: google_token,
        passthrough_val: state,
        project_id: atob(id),
      };
      var { status } = await GetToken(payload);
      if (status === 200) {
        setShow(true);
        await GoogleGetAccounts();
      }
    } catch (error) {

      errorToast(error);
      if (error?.response?.status === 406) {
        navigate(`/project/${btoa(id)}/google-ads-page`)
      }
    }
  };

  useEffect(() => {
    if (paid_ads === 'true' || role === 'super_admin') {
      GoogleLogin();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, paid_ads]);

  const GoogleLogin = async () => {
    try {
      setAuthLoading(true);
      let payload = {
        username: atob(id),
        password: "123456",
      };
      var { data, status } = await GoogleConnectLogin(payload);
      if (status === 200) {
        await RefreshToken(data?.token);
        setGoogleToken(data?.token);
        localStorage.setItem('google_token', data?.token);
      }
      setAuthLoading(false);
    } catch (error) {
      setAuthLoading(false);

      errorToast(error);
    }
  };

  const RefreshToken = async (token) => {
    setGoogleToken(token);
    localStorage.setItem('google_token', token);
    try {
      let payload = {
        mytoken: token
      };
      var { data, status } = await LookupRefreshToken(payload);
      if (status === 200) {
        await GetGAdsCredentials(data?.refresh_token, token);
        if (data?.refresh_token == 1 && data?.customer_id == 0) {
          setGadsAccess(true);
          localStorage.setItem('gads_access', true);
        } else {
          setGadsAccess(false);
          localStorage.setItem('gads_access', false);
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const GetGAdsCredentials = async (refresh_Token, token) => {
    try {
      var { data, status } = await GetGoogleCredentials(atob(id));
      if (status === 200) {
        if (refresh_Token == 1 && data?.data?.g_ads_customer_id == null && data?.data?.g_ads_manager_id == null) {
          setShow(true);
          await GoogleGetAccounts(token);
          localStorage.setItem('gads_access', false);
          setGadsAccess(false);
        }
        setCustomerId(data?.data?.g_ads_customer_id);
        setManagerId(data?.data?.g_ads_manager_id);
        setGoogleCurrency(data?.data?.g_ads_currency);
        if (data?.data?.g_ads_customer_id !== "null" && data?.data?.g_ads_customer_id !== null && data?.data?.g_ads_manager_id !== "null" && data?.data?.g_ads_manager_id !== null) {
          localStorage.setItem('g_ads_customer_id', data?.data?.g_ads_customer_id);
          localStorage.setItem('g_ads_manager_id', data?.data?.g_ads_manager_id);
          localStorage.setItem('g_ads_currency', data?.data?.g_ads_currency);
        }
      }
    } catch (error) {

      errorToast(error);
    }
  };

  const GetGoogleConnect = async () => {
    try {
      setLoadingToken(true);
      var { data, status } = await GoogleConnect(userInfo?.parent_id ? userInfo?.parent_id : userInfo?.id, 'google_ads');
      if (status === 200) {
        localStorage.setItem('page_url', btoa('google-ads-page'));
        window.location.href = data;
        setLoadingToken(true);
      }
    } catch (error) {
      setLoadingToken(false);

      if (error?.response?.status === 406) {
        setExitLimit(true);
        if (!userInfo?.parent_id) {
          setTimeout(() => {
            setExitLimit(false);
          }, 3000);
        }
      } else {
        errorToast(error);
      }
    }
  };

  const GoogleGetAccounts = async (token) => {
    setGoogleToken(token);
    try {
      if (token) {
        setLoading(true);
        let payload = {
          refreshToken: "True",
          mytoken: token,
        };
        var { data, status } = await GetAccounts(payload);
        if (status === 200) {
          setAccountInfo(data);
          setAllAccountData(data);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  useEffect(() => {
    if (customerId && managerId) {
      GoogleGetAccountsItem();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerId])

  const GoogleGetAccountsItem = async () => {
    try {
      if (googleToken) {
        setLoading(true);
        let payload = {
          refreshToken: "True",
          mytoken: googleToken,
          customer_id: String(customerId),
          manager_id: String(managerId),
        };
        var { data, status } = await GetAccountsName(payload);
        if (status === 200) {
          setGadsAccess(true);
          localStorage.setItem('gads_access', true);
          setAccountList(data);
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);

      errorToast(error);
    }
  };

  const GoogleStoreCredentials = async (item) => {
    try {
      setStoreLoading(true);
      const formData = new FormData();
      formData.append('g_ads_customer_id', String(item?.customer_id));
      formData.append('g_ads_manager_id', String(item?.manager_account_linked));
      formData.append('g_ads_currency', item?.currency);
      var { data, status } = await StoreGoogleCredentials(atob(id), formData);
      if (status === 200) {
        setShow(false);
        setGadsAccess(true);
        localStorage.setItem('gads_access', true);
        setCustomerId(item?.customer_id);
        setManagerId(item?.manager_account_linked);
        setGoogleCurrency(item?.currency);
        toast.success(data?.message);
        navigateApiCall(navigate);
      }
      setStoreLoading(false);
    } catch (error) {
      setStoreLoading(false);
      setGadsAccess(false);
      localStorage.setItem('gads_access', false);

      errorToast(error);
    }
  };

  const handleCredentialsDestroy = async () => {
    try {
      setLoadingDestroy(true);
      const { data, status } = await GoogleCredentialsDestroy(atob(id));
      if (status === 200) {
        setShow(false);
        setShowDisconnect(false);
        toast.success(data?.message);
        ['gads_access', 'googleToken', 'gad_refresh_token', 'g_ads_customer_id', 'g_ads_manager_id', 'g_ads_currency']?.forEach(key => localStorage.removeItem(key));
        await GoogleLogin();
        navigateApiCall(navigate);
        await DisconnectApi(id, 'g_ads');
      }
      setLoadingDestroy(false);
    } catch (error) {
      setLoadingDestroy(false);
      errorToast(error);
    }
  };
  return (
    <>
      {paid_ads === 'false' ? <SocilaMediaExpiredCard /> :
        <>
          {authLoading ? <div className="google-loading gads-loading"><Spinner animation="border" variant="secondary" /></div> : <div className='connections-block'>
            <div className='analytics-card'>
              {gads_access === 'false' || GadsAccess === false || customerId == null ?
                <>
                  <h5 className='mb-3'>Connections</h5>
                  <div className='row'>
                    <div className='col-lg-6 col-xl-5'>
                      <ConnectionCards
                        imageSrc={require('../../../assets/images/connections/google-ads.webp')}
                        title="Google Ads"
                        btnText="Google Ads"
                        loadingToken={loadingToken}
                        role={role}
                        connectAction={GetGoogleConnect}
                        limit_status={exitLimit}
                        limit_close={setExitLimit}
                        noPermissions={!userPermissions.includes('google_ads')}
                      />
                    </div>
                  </div>
                </>
                : ''}
              {(gads_access === 'true' || GadsAccess === true) && customerId && managerId ? <>
                <AnalyticsTab
                  GoogleLogin={GoogleLogin}
                  customerId={customerId}
                  managerId={managerId}
                  googleCurrency={googleCurrency}
                  accountList={accountList}
                  googleToken={googleToken}
                  loadingDestroy={loadingDestroy}
                  handleCredentialsDestroy={handleCredentialsDestroy}
                  setShowDisconnect={setShowDisconnect}
                  showDisconnect={showDisconnect}
                />
              </> : ''}
            </div>
          </div>}
        </>
      }
      <Modal className='gsc-account-modal' show={show} onHide={handleClose} size={'lg'} keyboard={false} backdrop="static" centered>
        <>
          <div className="modal-header ghead">
            <h5 className="modal-title">Account Info</h5>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className='modal-body'>
            <div className="gtable">
              <AccountInfoTable
                data={accountInfo}
                setAccountList={setAccountList}
                loading={loading}
                GoogleStoreCredentials={GoogleStoreCredentials}
                setAccountInfo={setAccountInfo}
                allAccountData={allAccountData}
                storeLoading={storeLoading}
              />
            </div>
          </div>
          {allAccountData?.length === 0 ? <div className='modal-footer'>
            <button type="button" className="btn btn-danger btn-sm" disabled={loadingDestroy} onClick={handleCredentialsDestroy}>
              Close {loadingDestroy && <Spinner className="ms-2" size='sm' />}
            </button>
          </div> : ''}
        </>
      </Modal>
    </>
  )
}

export default GoogleAdsPageList