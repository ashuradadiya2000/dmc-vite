import React, { useState } from 'react'
import { DisconnectIcons } from '../../components/icons/icons'
import DeleteModal from '../../components/common-modal/delete-modal';
import { Spinner } from 'react-bootstrap';
import DisconnectApi from '../../components/common-api';
import { toast } from 'react-toastify';
import { GaDisconnectAccount } from '../../services/google-analytics';
import { GSearchDisconnect } from '../../services/google-console';
import { GoogleCredentialsDestroy, InstaInsightDisconnect, LinkedinInsightDisconnect, MetaDisconnect, MetaInsightDisconnect, YoutubeDisconnect } from '../../services/google-api';
import { useNavigate } from 'react-router-dom';
import { errorToast, navigateApiCall } from '../../helper';

const DesconnectBtn = ({ item, FetchAllConnection }) => {
  const navigate = useNavigate();
  const [disconnectItem, setDisconnectItem] = useState("");
  const [disconnectLoading, setDisconnectLoading] = useState(false);
  const [showDisconnect, setShowDisconnect] = useState(false);

  const handleCloseDisconnect = () => setShowDisconnect(false);
  const handleShowDisconnect = (item) => {
    setShowDisconnect(true);
    setDisconnectItem(item);
  };

  const handleDisconnect = async () => {
    const disconnectActions = {
      google_analytics: {
        disconnectFunction: GaDisconnectAccount,
        keysToRemove: ["google_property_id", "google_account_id", "google_access_token", "google_search_token", "page_url", "site_property",],
        apiCategory: "analytics",
      },
      google_console: {
        disconnectFunction: GSearchDisconnect,
        keysToRemove: ["google_property_id", "google_account_id", "google_access_token", "google_search_token", "site_property", "page_url",],
        apiCategory: "gsc",
      },
      meta_ads: {
        disconnectFunction: MetaDisconnect,
        keysToRemove: ["fbpage_url", "meta_accountid", "fb_insight_id", "fb_insight_token",],
        apiCategory: "fb_ads",
      },
      google_ads: {
        disconnectFunction: GoogleCredentialsDestroy,
        keysToRemove: ["gads_access", "googleToken", "gad_refresh_token", "g_ads_customer_id", "g_ads_manager_id", "g_ads_currency",],
        apiCategory: "g_ads",
      },
      facebook: {
        disconnectFunction: MetaInsightDisconnect,
        keysToRemove: ["fbpage_url", "fb_insight_id", "fb_insight_token",],
        apiCategory: "facebook",
      },
      instagram: {
        disconnectFunction: InstaInsightDisconnect,
        keysToRemove: ["fbpage_url", "insta_acc_id",],
        apiCategory: "instagram",
      },
      linkedin: {
        disconnectFunction: LinkedinInsightDisconnect,
        keysToRemove: ["fbpage_url", "linkedin_page_id",],
        apiCategory: "linkedin",
      },
      youtube: {
        disconnectFunction: YoutubeDisconnect,
        keysToRemove: ["fbpage_url"],
        apiCategory: "youtube",
      },
    };

    const action = disconnectActions[disconnectItem.status_name];

    if (!action) return;

    try {
      setDisconnectLoading(true);
      const { data, status } = await action.disconnectFunction(disconnectItem?.id);
      if (status === 200) {
        toast.success(data?.message);
        action.keysToRemove?.forEach((key) => localStorage.removeItem(key));
        setShowDisconnect(false);
        navigateApiCall(navigate);
        await DisconnectApi(disconnectItem?.id, action.apiCategory);
        await FetchAllConnection();
      }
      setDisconnectLoading(false);
    } catch (error) {
      setDisconnectLoading(false);
      errorToast(error);
    } finally {
      setDisconnectLoading(false);
    }
  };

  return (
    <>
      <button className='btn-desconnect btn btn-sm' onClick={() => handleShowDisconnect(item)}><DisconnectIcons /> Disconnect</button>
      <DeleteModal
        show={showDisconnect}
        onHide={handleCloseDisconnect}
        custom_content={true}
        contentText={`Are you sure, you want to disconnect ${disconnectItem?.title} Account?`}
        btnComponent={<button type="button" onClick={handleDisconnect} disabled={disconnectLoading} className="btn btn-danger btn-sm">Yes , Disconnect  {disconnectLoading && <Spinner className="ms-2" size='sm' />}
        </button>}
      />
    </>
  )
}

export default DesconnectBtn
