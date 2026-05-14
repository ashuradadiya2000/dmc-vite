import React, { useEffect, useState } from "react";
import { DownloadIcon } from "../../../../components/icons/icons";
import { formatMoney, isArrayValid } from "../../../../helper";
import { Form, Spinner } from "react-bootstrap";
import moment from "moment";
import getSymbolFromCurrency from "currency-symbol-map";
import PaymentCardIcon from "./payment-card-icon";

const ServicesTransactionsTableList = ({ setActiveTab }) => {
  const [radioValue, setRadioValue] = useState("");
  const [transactionsLatest, setTransactionsLatest] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectCardItem, setSelectCardItem] = useState("");
  const [updateCardLoading, setUpdateCardLoading] = useState(false);

  const radios = [
    { name: "mastercard", value: "mastercard" },
    { name: "visa", value: "visa" },
    { name: "rupay", value: "rupay" },
    { name: "amex", value: "amex" },
    { name: "diners", value: "diners" },
  ];

  const iconComponents = {
    mastercard: (
      <img src={require("../../../../assets/images/mastercard.png")} alt="mastercard" />
    ),
    visa: <img src={require("../../../../assets/images/visa.png")} alt="visa" />,
    rupay: (
      <img src={require("../../../../assets/images/rupay.png")} alt="rupay" />
    ),
    amex: <img src={require("../../../../assets/images/amex.png")} alt="amex" />,
    diners: (
      <img src={require("../../../../assets/images/diners.png")} alt="diners" />
    ),
  };

  useEffect(() => {
    setLoading(true);
    const staticData = [
      {
        id: "1",
        purchase_date: "2024-10-15",
        wp_ai_name: "First Class",
        subscription: { name: "Plan A", is_free: 0 },
        amount: 139,
        currency: "USD",
        is_free: 0,
        payment_card_json: { card: { brand: "visa" } },
      },
      {
        id: "2",
        purchase_date: "2024-09-20",
        wp_ai_name: "First Class",
        subscription: { name: "Plan B", is_free: 0 },
        amount: 149,
        currency: "USD",
        is_free: 0,
        payment_card_json: { card: { brand: "visa" } },
      },
      {
        id: "3",
        purchase_date: "2024-09-15",
        wp_ai_name: "First Class",
        subscription: { name: "Free Plan", is_free: 1 },
        amount: 139,
        currency: "USD",
        is_free: 1,
        payment_card_json: { card: { brand: "visa" } },
      },
    ];

    setTransactionsLatest(staticData);
    setSelectCardItem(staticData[0]);
    setRadioValue(
      radios?.find(
        (item) => item.name === staticData[0]?.payment_card_json?.card?.brand
      )?.name
    );
    setLoading(false);
  }, []);

  const handlePaymentItem = (item) => {
    setSelectCardItem(item);
    const paymentCard = radios?.find(
      (el) => el?.name === item?.payment_card_json?.card?.brand
    );
    setRadioValue(paymentCard?.name);
  };

  return (
    <div className="row g-4 mt-3">
      <div className="col-md-12 col-xl-4">
        <div className="payment-card-block">
          <div className="payment-card-img">
            <PaymentCardIcon data={selectCardItem?.payment_card_json} />
          </div>
          <div className="card-content">
            <h6>Payment Method</h6>
            <div className="payment-card-list">
              {isArrayValid(radios)?.map((item, id) => (
                <span
                  key={id}
                  className={radioValue === item?.value ? "is_active" : ""}
                >
                  {iconComponents[item?.name]}
                </span>
              ))}
              <div className="card-details-content">
                <button
                  className="view-btn btn custom-tooltip"
                  disabled={selectCardItem?.is_free === 1 || updateCardLoading}
                >
                  {updateCardLoading ? (
                    <Spinner size="sm" />
                  ) : (
                    <i className="ri-pencil-fill"></i>
                  )}
                  <span className="hover-tooltip">Update Card</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-12 col-xl-8">
        <div className="services-transaction-table">
          <div className="card-header">TRANSACTIONS</div>
          {loading ? (
            <div className="page-loading">
              <Spinner
                animation="border"
                variant="secondary"
                className="ms-2"
              />
            </div>
          ) : transactionsLatest?.length > 0 ? (
            <div className="card-body">
              <div className="table-block">
                {isArrayValid(transactionsLatest)?.map((el, index) => (
                  <div className="card-items" key={index}>
                    <div className="card-item">
                      <Form.Check
                        label={
                          el?.purchase_date ? (
                            <span className="text-nowrap">
                              {moment(el?.purchase_date).format("DD MMM YYYY")}
                            </span>
                          ) : (
                            "-"
                          )
                        }
                        name="payment_card"
                        type="radio"
                        id={el?.id}
                        checked={selectCardItem === el}
                        onChange={() => handlePaymentItem(el)}
                      />
                    </div>
                    <div className="card-item">
                      {el?.wp_ai_name ? el?.wp_ai_name : el?.subscription?.name}
                    </div>
                    <div className="card-item">
                      {parseInt(el?.amount) ? (
                        <>
                          {getSymbolFromCurrency(el?.currency)}{" "}
                          {formatMoney(el?.amount)}
                        </>
                      ) : (
                        "Free"
                      )}
                    </div>
                    <div className="card-item">
                      <button
                        className="download-transaction-icon"
                        onClick={(event) => {
                          event.stopPropagation();
                        }}
                      >
                        <DownloadIcon fillColor="#2D023D" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="view-block"
                onClick={() => setActiveTab("transactions")}
              >
                <span>view transaction details</span>
              </div>
            </div>
          ) : (
            <div className="page-loading">
              <h6>No results found</h6>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServicesTransactionsTableList;
