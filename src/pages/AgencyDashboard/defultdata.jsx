import { useEffect, useRef, useState } from "react";
import { Dropdown, Form } from "react-bootstrap";
import { useDrag, useDrop } from 'react-dnd';
import SearchSelect from "../../components/select";
import { API_KEY, CLIENT_ID, errorToast, getDateRangeByValue, isArrayValid, ReactSelectDropdownIndicator, SHEET_ID } from "../../helper";
import moment from "moment";
import { IncomeIcons, PaidServicesIcons, ProjectOverviewIcons, SeoServicesIcons, SocialServicesIcons } from "../../components/icons/icons";
import ToolTipCustom from "../../components/tooltip";
import { gapi } from "gapi-script";

export const serviceData = [
  { label: 'SEO', value: 'seo' },
  { label: 'Social', value: 'social' },
  { label: 'Paid Media', value: 'paid_media' },
  // { label: 'Analytics & Traffic', value: 'analytics & traffic' }
]

export const ProjectStatusList = [
  { label: 'Projects', value: 'projects', color: "#5a63f9", icons: <ProjectOverviewIcons /> },
  { label: 'Revenue', value: 'revenue', color: "#FF8C3A", icons: <IncomeIcons /> }
]

export const RevenueStatus = [
  { label: 'All', value: 'all' },
  { label: 'Monthly Rec Revenue', value: 'monthlyRecRevenue', color: '#009950', key: 'recurring' },
  { label: 'New Revenue', value: 'newRevenue', color: '#8F29E7', key: 'onboard' },
  { label: 'Lost Revenue', value: 'lostRevenue', color: '#E10404', key: 'paused' },
]

export const serviceAllData = [
  // { label: 'All', value: 'all' },
  { label: 'SEO', value: 'seo' },
  { label: 'Social', value: 'social' },
  { label: 'Paid Media', value: 'paid_media' },
]

export const ProjectStatus = [
  { label: 'All', value: 'all' },
  { label: 'Recurring', value: 'recurringProject', color: '#009950', key: 'recurring', },
  { label: 'Onboard', value: 'onboardProject', color: '#8F29E7', key: 'onboard', },
  { label: 'DeActive', value: 'pausedProject', color: '#E10404', key: 'paused', },
]

export const ProjectHealthData = [
  { label: 'All', value: 'all' },
  { label: 'On Track', value: 'on_track' },
  { label: 'At Risk', value: 'at_risk' },
]

export const DateTimeData = [
  { label: '3 Months', value: '3_months' },
  { label: '6 Months', value: '6_months' },
  { label: '12 Months', value: '12_months' },
]
export const periodDateList = DateTimeData?.map(item => {
  const { startDate, endDate } = getDateRangeByValue(item?.value);
  return {
    ...item,
    startDate,
    endDate,
  };
});

export const paymentModeData = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Quarterly', value: 'quarterly' },
  { label: '6 Month', value: '6 month' },
  { label: '12 Month', value: '12 month' },
  { label: 'One time', value: 'one time' },
]

export const currentListData = [
  {
    "value": "USD",
    "symbol": "$",
    "name": "US Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "USD",
    "name_plural": "US dollars"
  },
  {
    "value": "CAD",
    "symbol": "CA$",
    "name": "Canadian Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "CAD",
    "name_plural": "Canadian dollars"
  },
  {
    "value": "EUR",
    "symbol": "€",
    "name": "Euro",
    "symbol_native": "€",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "EUR",
    "name_plural": "euros"
  },
  {
    "value": "AED",
    "symbol": "AED",
    "name": "United Arab Emirates Dirham",
    "symbol_native": "د.إ.‏",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "AED",
    "name_plural": "UAE dirhams"
  },
  {
    "value": "AFN",
    "symbol": "Af",
    "name": "Afghan Afghani",
    "symbol_native": "؋",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "AFN",
    "name_plural": "Afghan Afghanis"
  },
  {
    "value": "ALL",
    "symbol": "ALL",
    "name": "Albanian Lek",
    "symbol_native": "Lek",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "ALL",
    "name_plural": "Albanian lekë"
  },
  {
    "value": "AMD",
    "symbol": "AMD",
    "name": "Armenian Dram",
    "symbol_native": "դր.",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "AMD",
    "name_plural": "Armenian drams"
  },
  {
    "value": "ARS",
    "symbol": "AR$",
    "name": "Argentine Peso",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "ARS",
    "name_plural": "Argentine pesos"
  },
  {
    "value": "AUD",
    "symbol": "AU$",
    "name": "Australian Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "AUD",
    "name_plural": "Australian dollars"
  },
  {
    "value": "AZN",
    "symbol": "man.",
    "name": "Azerbaijani Manat",
    "symbol_native": "ман.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "AZN",
    "name_plural": "Azerbaijani manats"
  },
  {
    "value": "BAM",
    "symbol": "KM",
    "name": "Bosnia-Herzegovina Convertible Mark",
    "symbol_native": "KM",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BAM",
    "name_plural": "Bosnia-Herzegovina convertible marks"
  },
  {
    "value": "BDT",
    "symbol": "Tk",
    "name": "Bangladeshi Taka",
    "symbol_native": "৳",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BDT",
    "name_plural": "Bangladeshi takas"
  },
  {
    "value": "BGN",
    "symbol": "BGN",
    "name": "Bulgarian Lev",
    "symbol_native": "лв.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BGN",
    "name_plural": "Bulgarian leva"
  },
  {
    "value": "BHD",
    "symbol": "BD",
    "name": "Bahraini Dinar",
    "symbol_native": "د.ب.‏",
    "decimal_digits": 3,
    "rounding": 0,
    "code": "BHD",
    "name_plural": "Bahraini dinars"
  },
  {
    "value": "BIF",
    "symbol": "FBu",
    "name": "Burundian Franc",
    "symbol_native": "FBu",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "BIF",
    "name_plural": "Burundian francs"
  },
  {
    "value": "BND",
    "symbol": "BN$",
    "name": "Brunei Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BND",
    "name_plural": "Brunei dollars"
  },
  {
    "value": "BOB",
    "symbol": "Bs",
    "name": "Bolivian Boliviano",
    "symbol_native": "Bs",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BOB",
    "name_plural": "Bolivian bolivianos"
  },
  {
    "value": "BRL",
    "symbol": "R$",
    "name": "Brazilian Real",
    "symbol_native": "R$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BRL",
    "name_plural": "Brazilian reals"
  },
  {
    "value": "BWP",
    "symbol": "BWP",
    "name": "Botswanan Pula",
    "symbol_native": "P",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BWP",
    "name_plural": "Botswanan pulas"
  },
  {
    "value": "BYN",
    "symbol": "Br",
    "name": "Belarusian Ruble",
    "symbol_native": "руб.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BYN",
    "name_plural": "Belarusian rubles"
  },
  {
    "value": "BZD",
    "symbol": "BZ$",
    "name": "Belize Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "BZD",
    "name_plural": "Belize dollars"
  },
  {
    "value": "CDF",
    "symbol": "CDF",
    "name": "Congolese Franc",
    "symbol_native": "FrCD",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "CDF",
    "name_plural": "Congolese francs"
  },
  {
    "value": "CHF",
    "symbol": "CHF",
    "name": "Swiss Franc",
    "symbol_native": "CHF",
    "decimal_digits": 2,
    "rounding": 0.05,
    "code": "CHF",
    "name_plural": "Swiss francs"
  },
  {
    "value": "CLP",
    "symbol": "CL$",
    "name": "Chilean Peso",
    "symbol_native": "$",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "CLP",
    "name_plural": "Chilean pesos"
  },
  {
    "value": "CNY",
    "symbol": "CN¥",
    "name": "Chinese Yuan",
    "symbol_native": "CN¥",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "CNY",
    "name_plural": "Chinese yuan"
  },
  {
    "value": "COP",
    "symbol": "CO$",
    "name": "Colombian Peso",
    "symbol_native": "$",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "COP",
    "name_plural": "Colombian pesos"
  },
  {
    "value": "CRC",
    "symbol": "₡",
    "name": "Costa Rican Colón",
    "symbol_native": "₡",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "CRC",
    "name_plural": "Costa Rican colóns"
  },
  {
    "value": "CVE",
    "symbol": "CV$",
    "name": "Cape Verdean Escudo",
    "symbol_native": "CV$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "CVE",
    "name_plural": "Cape Verdean escudos"
  },
  {
    "value": "CZK",
    "symbol": "Kč",
    "name": "Czech Republic Koruna",
    "symbol_native": "Kč",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "CZK",
    "name_plural": "Czech Republic korunas"
  },
  {
    "value": "DJF",
    "symbol": "Fdj",
    "name": "Djiboutian Franc",
    "symbol_native": "Fdj",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "DJF",
    "name_plural": "Djiboutian francs"
  },
  {
    "value": "DKK",
    "symbol": "Dkr",
    "name": "Danish Krone",
    "symbol_native": "kr",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "DKK",
    "name_plural": "Danish kroner"
  },
  {
    "value": "DOP",
    "symbol": "RD$",
    "name": "Dominican Peso",
    "symbol_native": "RD$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "DOP",
    "name_plural": "Dominican pesos"
  },
  {
    "value": "DZD",
    "symbol": "DA",
    "name": "Algerian Dinar",
    "symbol_native": "د.ج.‏",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "DZD",
    "name_plural": "Algerian dinars"
  },
  {
    "value": "EEK",
    "symbol": "Ekr",
    "name": "Estonian Kroon",
    "symbol_native": "kr",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "EEK",
    "name_plural": "Estonian kroons"
  },
  {
    "value": "EGP",
    "symbol": "EGP",
    "name": "Egyptian Pound",
    "symbol_native": "ج.م.‏",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "EGP",
    "name_plural": "Egyptian pounds"
  },
  {
    "value": "ERN",
    "symbol": "Nfk",
    "name": "Eritrean Nakfa",
    "symbol_native": "Nfk",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "ERN",
    "name_plural": "Eritrean nakfas"
  },
  {
    "value": "ETB",
    "symbol": "Br",
    "name": "Ethiopian Birr",
    "symbol_native": "Br",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "ETB",
    "name_plural": "Ethiopian birrs"
  },
  {
    "value": "GBP",
    "symbol": "£",
    "name": "British Pound Sterling",
    "symbol_native": "£",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "GBP",
    "name_plural": "British pounds sterling"
  },
  {
    "value": "GEL",
    "symbol": "GEL",
    "name": "Georgian Lari",
    "symbol_native": "GEL",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "GEL",
    "name_plural": "Georgian laris"
  },
  {
    "value": "GHS",
    "symbol": "GH₵",
    "name": "Ghanaian Cedi",
    "symbol_native": "GH₵",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "GHS",
    "name_plural": "Ghanaian cedis"
  },
  {
    "value": "GNF",
    "symbol": "FG",
    "name": "Guinean Franc",
    "symbol_native": "FG",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "GNF",
    "name_plural": "Guinean francs"
  },
  {
    "value": "GTQ",
    "symbol": "GTQ",
    "name": "Guatemalan Quetzal",
    "symbol_native": "Q",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "GTQ",
    "name_plural": "Guatemalan quetzals"
  },
  {
    "value": "HKD",
    "symbol": "HK$",
    "name": "Hong Kong Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "HKD",
    "name_plural": "Hong Kong dollars"
  },
  {
    "value": "HNL",
    "symbol": "HNL",
    "name": "Honduran Lempira",
    "symbol_native": "L",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "HNL",
    "name_plural": "Honduran lempiras"
  },
  {
    "value": "HRK",
    "symbol": "kn",
    "name": "Croatian Kuna",
    "symbol_native": "kn",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "HRK",
    "name_plural": "Croatian kunas"
  },
  {
    "value": "HUF",
    "symbol": "Ft",
    "name": "Hungarian Forint",
    "symbol_native": "Ft",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "HUF",
    "name_plural": "Hungarian forints"
  },
  {
    "value": "IDR",
    "symbol": "Rp",
    "name": "Indonesian Rupiah",
    "symbol_native": "Rp",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "IDR",
    "name_plural": "Indonesian rupiahs"
  },
  {
    "value": "ILS",
    "symbol": "₪",
    "name": "Israeli New Sheqel",
    "symbol_native": "₪",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "ILS",
    "name_plural": "Israeli new sheqels"
  },
  {
    "value": "INR",
    "symbol": "Rs",
    "name": "Indian Rupee",
    "symbol_native": "টকা",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "INR",
    "name_plural": "Indian rupees"
  },
  {
    "value": "IQD",
    "symbol": "IQD",
    "name": "Iraqi Dinar",
    "symbol_native": "د.ع.‏",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "IQD",
    "name_plural": "Iraqi dinars"
  },
  {
    "value": "IRR",
    "symbol": "IRR",
    "name": "Iranian Rial",
    "symbol_native": "﷼",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "IRR",
    "name_plural": "Iranian rials"
  },
  {
    "value": "ISK",
    "symbol": "Ikr",
    "name": "Icelandic Króna",
    "symbol_native": "kr",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "ISK",
    "name_plural": "Icelandic krónur"
  },
  {
    "value": "JMD",
    "symbol": "J$",
    "name": "Jamaican Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "JMD",
    "name_plural": "Jamaican dollars"
  },
  {
    "value": "JOD",
    "symbol": "JD",
    "name": "Jordanian Dinar",
    "symbol_native": "د.أ.‏",
    "decimal_digits": 3,
    "rounding": 0,
    "code": "JOD",
    "name_plural": "Jordanian dinars"
  },
  {
    "value": "JPY",
    "symbol": "¥",
    "name": "Japanese Yen",
    "symbol_native": "￥",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "JPY",
    "name_plural": "Japanese yen"
  },
  {
    "value": "KES",
    "symbol": "Ksh",
    "name": "Kenyan Shilling",
    "symbol_native": "Ksh",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "KES",
    "name_plural": "Kenyan shillings"
  },
  {
    "value": "KHR",
    "symbol": "KHR",
    "name": "Cambodian Riel",
    "symbol_native": "៛",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "KHR",
    "name_plural": "Cambodian riels"
  },
  {
    "value": "KMF",
    "symbol": "CF",
    "name": "Comorian Franc",
    "symbol_native": "FC",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "KMF",
    "name_plural": "Comorian francs"
  },
  {
    "value": "KRW",
    "symbol": "₩",
    "name": "South Korean Won",
    "symbol_native": "₩",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "KRW",
    "name_plural": "South Korean won"
  },
  {
    "value": "KWD",
    "symbol": "KD",
    "name": "Kuwaiti Dinar",
    "symbol_native": "د.ك.‏",
    "decimal_digits": 3,
    "rounding": 0,
    "code": "KWD",
    "name_plural": "Kuwaiti dinars"
  },
  {
    "value": "KZT",
    "symbol": "KZT",
    "name": "Kazakhstani Tenge",
    "symbol_native": "тңг.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "KZT",
    "name_plural": "Kazakhstani tenges"
  },
  {
    "value": "LBP",
    "symbol": "L.L.",
    "name": "Lebanese Pound",
    "symbol_native": "ل.ل.‏",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "LBP",
    "name_plural": "Lebanese pounds"
  },
  {
    "value": "LKR",
    "symbol": "SLRs",
    "name": "Sri Lankan Rupee",
    "symbol_native": "SL Re",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "LKR",
    "name_plural": "Sri Lankan rupees"
  },
  {
    "value": "LTL",
    "symbol": "Lt",
    "name": "Lithuanian Litas",
    "symbol_native": "Lt",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "LTL",
    "name_plural": "Lithuanian litai"
  },
  {
    "value": "LVL",
    "symbol": "Ls",
    "name": "Latvian Lats",
    "symbol_native": "Ls",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "LVL",
    "name_plural": "Latvian lati"
  },
  {
    "value": "LYD",
    "symbol": "LD",
    "name": "Libyan Dinar",
    "symbol_native": "د.ل.‏",
    "decimal_digits": 3,
    "rounding": 0,
    "code": "LYD",
    "name_plural": "Libyan dinars"
  },
  {
    "value": "MAD",
    "symbol": "MAD",
    "name": "Moroccan Dirham",
    "symbol_native": "د.م.‏",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MAD",
    "name_plural": "Moroccan dirhams"
  },
  {
    "value": "MDL",
    "symbol": "MDL",
    "name": "Moldovan Leu",
    "symbol_native": "MDL",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MDL",
    "name_plural": "Moldovan lei"
  },
  {
    "value": "MGA",
    "symbol": "MGA",
    "name": "Malagasy Ariary",
    "symbol_native": "MGA",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "MGA",
    "name_plural": "Malagasy Ariaries"
  },
  {
    "value": "MKD",
    "symbol": "MKD",
    "name": "Macedonian Denar",
    "symbol_native": "MKD",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MKD",
    "name_plural": "Macedonian denari"
  },
  {
    "value": "MMK",
    "symbol": "MMK",
    "name": "Myanma Kyat",
    "symbol_native": "K",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "MMK",
    "name_plural": "Myanma kyats"
  },
  {
    "value": "MOP",
    "symbol": "MOP$",
    "name": "Macanese Pataca",
    "symbol_native": "MOP$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MOP",
    "name_plural": "Macanese patacas"
  },
  {
    "value": "MUR",
    "symbol": "MURs",
    "name": "Mauritian Rupee",
    "symbol_native": "MURs",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "MUR",
    "name_plural": "Mauritian rupees"
  },
  {
    "value": "MXN",
    "symbol": "MX$",
    "name": "Mexican Peso",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MXN",
    "name_plural": "Mexican pesos"
  },
  {
    "value": "MYR",
    "symbol": "RM",
    "name": "Malaysian Ringgit",
    "symbol_native": "RM",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MYR",
    "name_plural": "Malaysian ringgits"
  },
  {
    "value": "MZN",
    "symbol": "MTn",
    "name": "Mozambican Metical",
    "symbol_native": "MTn",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "MZN",
    "name_plural": "Mozambican meticals"
  },
  {
    "value": "NAD",
    "symbol": "N$",
    "name": "Namibian Dollar",
    "symbol_native": "N$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "NAD",
    "name_plural": "Namibian dollars"
  },
  {
    "value": "NGN",
    "symbol": "₦",
    "name": "Nigerian Naira",
    "symbol_native": "₦",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "NGN",
    "name_plural": "Nigerian nairas"
  },
  {
    "value": "NIO",
    "symbol": "C$",
    "name": "Nicaraguan Córdoba",
    "symbol_native": "C$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "NIO",
    "name_plural": "Nicaraguan córdobas"
  },
  {
    "value": "NOK",
    "symbol": "Nkr",
    "name": "Norwegian Krone",
    "symbol_native": "kr",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "NOK",
    "name_plural": "Norwegian kroner"
  },
  {
    "value": "NPR",
    "symbol": "NPRs",
    "name": "Nepalese Rupee",
    "symbol_native": "नेरू",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "NPR",
    "name_plural": "Nepalese rupees"
  },
  {
    "value": "NZD",
    "symbol": "NZ$",
    "name": "New Zealand Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "NZD",
    "name_plural": "New Zealand dollars"
  },
  {
    "value": "OMR",
    "symbol": "OMR",
    "name": "Omani Rial",
    "symbol_native": "ر.ع.‏",
    "decimal_digits": 3,
    "rounding": 0,
    "code": "OMR",
    "name_plural": "Omani rials"
  },
  {
    "value": "PAB",
    "symbol": "B/.",
    "name": "Panamanian Balboa",
    "symbol_native": "B/.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "PAB",
    "name_plural": "Panamanian balboas"
  },
  {
    "value": "PEN",
    "symbol": "S/.",
    "name": "Peruvian Nuevo Sol",
    "symbol_native": "S/.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "PEN",
    "name_plural": "Peruvian nuevos soles"
  },
  {
    "value": "PHP",
    "symbol": "₱",
    "name": "Philippine Peso",
    "symbol_native": "₱",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "PHP",
    "name_plural": "Philippine pesos"
  },
  {
    "value": "PKR",
    "symbol": "PKRs",
    "name": "Pakistani Rupee",
    "symbol_native": "₨",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "PKR",
    "name_plural": "Pakistani rupees"
  },
  {
    "value": "PLN",
    "symbol": "zł",
    "name": "Polish Zloty",
    "symbol_native": "zł",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "PLN",
    "name_plural": "Polish zlotys"
  },
  {
    "value": "PYG",
    "symbol": "₲",
    "name": "Paraguayan Guarani",
    "symbol_native": "₲",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "PYG",
    "name_plural": "Paraguayan guaranis"
  },
  {
    "value": "QAR",
    "symbol": "QR",
    "name": "Qatari Rial",
    "symbol_native": "ر.ق.‏",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "QAR",
    "name_plural": "Qatari rials"
  },
  {
    "value": "RON",
    "symbol": "RON",
    "name": "Romanian Leu",
    "symbol_native": "RON",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "RON",
    "name_plural": "Romanian lei"
  },
  {
    "value": "RSD",
    "symbol": "din.",
    "name": "Serbian Dinar",
    "symbol_native": "дин.",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "RSD",
    "name_plural": "Serbian dinars"
  },
  {
    "value": "RUB",
    "symbol": "RUB",
    "name": "Russian Ruble",
    "symbol_native": "₽.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "RUB",
    "name_plural": "Russian rubles"
  },
  {
    "value": "RWF",
    "symbol": "RWF",
    "name": "Rwandan Franc",
    "symbol_native": "FR",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "RWF",
    "name_plural": "Rwandan francs"
  },
  {
    "value": "SAR",
    "symbol": "SR",
    "name": "Saudi Riyal",
    "symbol_native": "ر.س.‏",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "SAR",
    "name_plural": "Saudi riyals"
  },
  {
    "value": "SDG",
    "symbol": "SDG",
    "name": "Sudanese Pound",
    "symbol_native": "SDG",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "SDG",
    "name_plural": "Sudanese pounds"
  },
  {
    "value": "SEK",
    "symbol": "Skr",
    "name": "Swedish Krona",
    "symbol_native": "kr",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "SEK",
    "name_plural": "Swedish kronor"
  },
  {
    "value": "SGD",
    "symbol": "S$",
    "name": "Singapore Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "SGD",
    "name_plural": "Singapore dollars"
  },
  {
    "value": "SOS",
    "symbol": "Ssh",
    "name": "Somali Shilling",
    "symbol_native": "Ssh",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "SOS",
    "name_plural": "Somali shillings"
  },
  {
    "value": "SYP",
    "symbol": "SY£",
    "name": "Syrian Pound",
    "symbol_native": "ل.س.‏",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "SYP",
    "name_plural": "Syrian pounds"
  },
  {
    "value": "THB",
    "symbol": "฿",
    "name": "Thai Baht",
    "symbol_native": "฿",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "THB",
    "name_plural": "Thai baht"
  },
  {
    "value": "TND",
    "symbol": "DT",
    "name": "Tunisian Dinar",
    "symbol_native": "د.ت.‏",
    "decimal_digits": 3,
    "rounding": 0,
    "code": "TND",
    "name_plural": "Tunisian dinars"
  },
  {
    "value": "TOP",
    "symbol": "T$",
    "name": "Tongan Paʻanga",
    "symbol_native": "T$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "TOP",
    "name_plural": "Tongan paʻanga"
  },
  {
    "value": "TRY",
    "symbol": "TL",
    "name": "Turkish Lira",
    "symbol_native": "TL",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "TRY",
    "name_plural": "Turkish Lira"
  },
  {
    "value": "TTD",
    "symbol": "TT$",
    "name": "Trinidad and Tobago Dollar",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "TTD",
    "name_plural": "Trinidad and Tobago dollars"
  },
  {
    "value": "TWD",
    "symbol": "NT$",
    "name": "New Taiwan Dollar",
    "symbol_native": "NT$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "TWD",
    "name_plural": "New Taiwan dollars"
  },
  {
    "value": "TZS",
    "symbol": "TSh",
    "name": "Tanzanian Shilling",
    "symbol_native": "TSh",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "TZS",
    "name_plural": "Tanzanian shillings"
  },
  {
    "value": "UAH",
    "symbol": "₴",
    "name": "Ukrainian Hryvnia",
    "symbol_native": "₴",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "UAH",
    "name_plural": "Ukrainian hryvnias"
  },
  {
    "value": "UGX",
    "symbol": "USh",
    "name": "Ugandan Shilling",
    "symbol_native": "USh",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "UGX",
    "name_plural": "Ugandan shillings"
  },
  {
    "value": "UYU",
    "symbol": "$U",
    "name": "Uruguayan Peso",
    "symbol_native": "$",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "UYU",
    "name_plural": "Uruguayan pesos"
  },
  {
    "value": "UZS",
    "symbol": "UZS",
    "name": "Uzbekistan Som",
    "symbol_native": "UZS",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "UZS",
    "name_plural": "Uzbekistan som"
  },
  {
    "value": "VEF",
    "symbol": "Bs.F.",
    "name": "Venezuelan Bolívar",
    "symbol_native": "Bs.F.",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "VEF",
    "name_plural": "Venezuelan bolívars"
  },
  {
    "value": "VND",
    "symbol": "₫",
    "name": "Vietnamese Dong",
    "symbol_native": "₫",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "VND",
    "name_plural": "Vietnamese dong"
  },
  {
    "value": "XAF",
    "symbol": "FCFA",
    "name": "CFA Franc BEAC",
    "symbol_native": "FCFA",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "XAF",
    "name_plural": "CFA francs BEAC"
  },
  {
    "value": "XOF",
    "symbol": "CFA",
    "name": "CFA Franc BCEAO",
    "symbol_native": "CFA",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "XOF",
    "name_plural": "CFA francs BCEAO"
  },
  {
    "value": "YER",
    "symbol": "YR",
    "name": "Yemeni Rial",
    "symbol_native": "ر.ي.‏",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "YER",
    "name_plural": "Yemeni rials"
  },
  {
    "value": "ZAR",
    "symbol": "R",
    "name": "South African Rand",
    "symbol_native": "R",
    "decimal_digits": 2,
    "rounding": 0,
    "code": "ZAR",
    "name_plural": "South African rand"
  },
  {
    "value": "ZMK",
    "symbol": "ZK",
    "name": "Zambian Kwacha",
    "symbol_native": "ZK",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "ZMK",
    "name_plural": "Zambian kwachas"
  },
  {
    "value": "ZWL",
    "symbol": "ZWL$",
    "name": "Zimbabwean Dollar",
    "symbol_native": "ZWL$",
    "decimal_digits": 0,
    "rounding": 0,
    "code": "ZWL",
    "name_plural": "Zimbabwean Dollar"
  }
]

export const projectDropdowns = () => {
  return <>
    <Dropdown className="ms-auto" autoClose="outside">
      <Dropdown.Toggle id="dropdown-autoclose-outside"><i className="ri-more-2-fill font-size-14"></i> </Dropdown.Toggle>
      <Dropdown.Menu>
        <div className="dropdown-item">
          <Form.Check
            type="checkbox"
            id="overview"
            label="Project Overview"
          />
        </div>
        <div className="dropdown-item">
          <Form.Check
            type="checkbox"
            id="income"
            label="Income"
          />
        </div>
        <div className="dropdown-item">
          <Form.Check
            type="checkbox"
            id="users"
            label="Users"
          />
        </div>
        <div className="dropdown-item">
          <Form.Check
            type="checkbox"
            id="project"
            label="Project Insights"
          />
        </div>
      </Dropdown.Menu>
    </Dropdown>
  </>
}

export const ItemType = 'CARD';

export const DraggableCard = ({ id, index, moveCard, children }) => {
  const ref = useRef(null);

  const [, drop] = useDrop({
    accept: ItemType,
    hover(item) {
      if (item.index === index) return;
      moveCard(item.index, index);
      item.index = index;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: ItemType,
    item: { id, index },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  });

  drag(drop(ref));

  return (
    <div className='card card-body' ref={ref} style={{ opacity: isDragging ? 0.5 : 1, cursor: "move" }} >
      {children}
    </div>
  );
};

export const CustomChartSelectBox = ({ components, className, labelName, options, value, onChange, placeholder }) => {
  return (
    <div className={`label-with-select-menu ${className ? className : ''}`}>
      {labelName ? <div className="select-label">{labelName}</div> : ''}
      <SearchSelect
        options={options}
        getOptionLabel={(opt) => opt?.label}
        getOptionValue={(opt) => opt?.value}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxMenuHeight={150}
        components={{ DropdownIndicator: ReactSelectDropdownIndicator, ...components }}
      />
    </div>
  );
};

export const MultiSelectDropdown = ({ className, options = [], label, id = "select", onChange }) => {
  const [selected, setSelected] = useState(options?.map((o) => o?.value) ?? []);

  // 🔑 Reset when options change (e.g. switching projects/revenue)
  useEffect(() => {
    if (options?.length > 0) {
      setSelected(options?.map((o) => o?.value) ?? []);
    }
  }, [id]);

  useEffect(() => {
    if (onChange) {
      onChange(selected);
    }
  }, [selected, onChange]);

  const handleSelect = (value) => {
    if (value === "all") {
      if (selected.includes("all")) {
        // setSelected([]);
        return; // Do nothing if trying to uncheck "all"
      } else {
        setSelected(options.map((o) => o.value));
      }
    } else {
      setSelected((prev) => {
        let updated = prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value];

        const allExceptAll = options.filter((o) => o.value !== "all").map((o) => o.value);

        // Prevent unchecking if only one item remains (including "all" as the last item)
        if (updated.length === 0 || (updated.length === 1 && updated.includes("all"))) {
          return prev; // Keep the last selected item
        }

        if (updated.includes("all") && value !== "all" && updated.length < options.length) {
          updated = updated.filter((v) => v !== "all");
        } else if (allExceptAll.every((opt) => updated.includes(opt))) {
          updated = [...allExceptAll, "all"];
        }

        return updated;
      });
    }
  };

  const totalCount = selected?.length > 0 ? selected?.filter((el) => el !== "all") : 0
  return (
    <div className={`label-with-select-menu ${className || ''}`}>
      {label ? <label className="select-label">{label}:</label> : ''}
      <Dropdown autoClose="outside" className="select-dropdown-menu">
        <Dropdown.Toggle id={`${id}-dropdown`}>
          All ({totalCount ? totalCount?.length : 0})<i className="ri-arrow-down-s-fill"></i>
        </Dropdown.Toggle>
        <Dropdown.Menu style={{ padding: "10px" }}>
          {isArrayValid(options)?.map((item) => (
            <ToolTipCustom className="d-block" values={item?.label} icons={
              <Form.Check
                key={item?.value}
                type="checkbox"
                id={`${id}-${item?.value}`}
                label={item?.label}
                className="dropdown-item"
                checked={selected.includes(item?.value)}
                onChange={() => handleSelect(item?.value)}
              />
            } />
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
};

export const groupByPeriod = (data) => {
  const result = {};

  Object.entries(data).forEach(([period, items]) => {
    // start with empty totals
    const totals = {
      period,
      onboardProject: 0,
      recurringProject: 0,
      pausedProject: 0,
      monthlyRecRevenue: 0,
      newRevenue: 0,
      lostRevenue: 0,
      onTrackProject: 0,
      atRiskProject: 0,
    };

    items.forEach(item => {
      totals.onboardProject += item.onboardProject || 0;
      totals.recurringProject += item.recurringProject || 0;
      totals.pausedProject += item.pausedProject || 0;
      totals.monthlyRecRevenue += Number(item.monthlyRecRevenue) || 0;
      totals.newRevenue += Number(item.newRevenue) || 0;
      totals.lostRevenue += Number(item.lostRevenue) || 0;
      totals.onTrackProject += item.onTrackProject || 0;
      totals.atRiskProject += item.atRiskProject || 0;
    });

    result[period] = [totals]; // default one item per period
  });

  return result;
}

export const mergeDataByPeriod = (data, filtername) => {
  const groupedData = data?.reduce((acc, curr) => {
    const groupKey = curr[filtername];
    const { period, recurringProject, onboardProject, pausedProject, monthlyRecRevenue, newRevenue, lostRevenue, onTrackProject, atRiskProject, name } = curr;

    if (!acc[groupKey]) {
      acc[groupKey] = {
        period,
        recurringProject: 0,
        onboardProject: 0,
        pausedProject: 0,
        monthlyRecRevenue: 0,
        newRevenue: 0,
        lostRevenue: 0,
        onTrackProject: 0,
        atRiskProject: 0,
        users: new Set()
      };
    }

    acc[groupKey].recurringProject += Number(recurringProject);
    acc[groupKey].onboardProject += Number(onboardProject);
    acc[groupKey].pausedProject += Number(pausedProject);
    acc[groupKey].monthlyRecRevenue += Number(monthlyRecRevenue);
    acc[groupKey].newRevenue += Number(newRevenue);
    acc[groupKey].lostRevenue += Number(lostRevenue);
    acc[groupKey].onTrackProject += Number(onTrackProject);
    acc[groupKey].atRiskProject += Number(atRiskProject);
    acc[groupKey].users.add(name);

    return acc;
  }, {});

  // Convert grouped data to array and convert users Set to array
  return groupedData && Object.values(groupedData)?.map(item => ({
    ...item,
    users: Array.from(item.users)
  }));
};

export const handleApiCall = async ({ apiFn, date, dateList, key, loadingSetter, dataSetter, mapKeys, teamId }) => {
  mapKeys && Object.entries(mapKeys).forEach(([k, stateField]) => {
    if (key === k || !key) {
      dataSetter((prev) => ({
        ...prev,
        [stateField]: [],
      }));
    }
  });
  try {
    // 🔹 set loading true
    if (key) {
      loadingSetter((prev) => ({
        ...prev,
        [key]: true,
      }));
    } else {
      const updated = {};
      Object.keys(mapKeys).forEach((k) => {
        updated[k] = true;
      });
      loadingSetter(updated);
    }
    // 🔹 call API
    const startDate = moment(date?.start || dateList?.start).format("YYYY-MM-DD");
    const endDate = moment(date?.end || dateList?.end).format("YYYY-MM-DD");
    const { data, status } = teamId ? await apiFn(startDate, endDate, teamId) : await apiFn(startDate, endDate);

    // 🔹 set data
    if (status === 200) {
      mapKeys && Object.entries(mapKeys).forEach(([k, stateField]) => {
        if (key === k || !key) {
          dataSetter((prev) => ({
            ...prev,
            [stateField]: data?.data || [],
          }));
        }
      });
    }
  } catch (error) {
    errorToast(error);
  } finally {
    // 🔹 set loading false
    if (key) {
      loadingSetter((prev) => ({
        ...prev,
        [key]: false,
      }));
    } else {
      const updated = {};
      Object.keys(mapKeys).forEach((k) => {
        updated[k] = false;
      });
      loadingSetter(updated);
    }
  }
};

export const filterByLastMonths = (data, periodValue) => {
  let months = 0;

  switch (periodValue) {
    case '3_months':
      months = 3;
      break;
    case '6_months':
      months = 6;
      break;
    case '12_months':
      months = 12;
      break;
    default:
      months = data.length;
  }

  // Sort data by period (ascending)
  const sortedData = [...data].sort((a, b) => new Date(a.period) - new Date(b.period));

  // Get last N months
  return sortedData.slice(-months);
};

export const servicesColor = [
  { value: "seo", color: "#926E40", bgColor: "#FFF4E9", icons: <SeoServicesIcons /> },
  { value: "paid_ads", color: "#7F4092", bgColor: "#F9E9FF", icons: <PaidServicesIcons /> },
  { value: "paid_media", color: "#39D56A", bgColor: "#39D56A1a", icons: <PaidServicesIcons /> },
  { value: "social_media", color: "#464092", bgColor: "#ECE9FF", icons: <SocialServicesIcons /> },
  { value: "performance_marketing", color: "#cb1e67", bgColor: "#cb1e671a", icons: <PaidServicesIcons /> },
  { color: "#561ecb", bgColor: "#561ecb1a", icons: <PaidServicesIcons /> },
  { color: "#fb188d", bgColor: "#fb188d1a", icons: <SocialServicesIcons /> },
  { color: "#f75d2c", bgColor: "#f75d2c1a", icons: <SeoServicesIcons /> },
  { color: "#982BFF", bgColor: "#982BFF1a", icons: <SeoServicesIcons /> },
  { color: "#1C73E7", bgColor: "#1C73E71a", icons: <PaidServicesIcons /> },
  { color: "#F57C00", bgColor: "#F57C001a", icons: <SocialServicesIcons /> },
  { color: "#A0C334", bgColor: "#A0C3341a", icons: <SeoServicesIcons /> },
  { color: "#ff5b00", bgColor: "#ff5b001a", icons: <SeoServicesIcons /> },
  { color: "#eea604", bgColor: "#eea6041a", icons: <PaidServicesIcons /> },
  { color: "#BA68C8", bgColor: "#BA68C81a", icons: <PaidServicesIcons /> },
  { color: "#F9AB00", bgColor: "#F9AB001a", icons: <SocialServicesIcons /> },
  { color: "#1e2dcb", bgColor: "#1e2dcb1a", icons: <SocialServicesIcons /> },
  { color: "#2f0412", bgColor: "#2f04121a", icons: <SeoServicesIcons /> },
]

export const projectUpdateList = (list) => {
  if (!Array.isArray(list)) return [];

  return isArrayValid(list)?.map(item => ({
    ...item,
    // full_name: `${item?.manager?.first_name ?? ""} ${item?.manager?.last_name ?? ""}`.trim(),
  }));
};

export const calculateDueDate = (startDate, paymentMode) => {
  const start = moment(startDate);
  let dueDate = start.clone();

  const addMonths = (months) => {
    let temp = start.clone().add(months, "months").subtract(1, "day");

    const nextMonth = start.clone().add(months, "months");
    const lastDayOfNextMonth = nextMonth.endOf("month").date();

    // Special case: if dueDate is February
    if (temp.month() === 1) { // 1 = February
      const febLastDay = lastDayOfNextMonth;

      if (start.date() === 29) {
        temp = moment(`${nextMonth.year()}-02-28`);
      } else if ([30, 31].includes(start.date())) {
        temp = moment(`${nextMonth.year()}-02-${febLastDay}`);
      }
    }
    // Special case: months with 30 days (Apr, Jun, Sep, Nov)
    else if (start.date() === 31 && lastDayOfNextMonth === 30) {
      temp = moment(`${nextMonth.year()}-${nextMonth.format("MM")}-30`);
    }

    return temp;
  };

  switch (paymentMode) {
    case "monthly":
      dueDate = addMonths(1);
      break;
    case "quarterly":
      dueDate = addMonths(3);
      break;
    case "6 month":
      dueDate = addMonths(6);
      break;
    case "12 month":
      dueDate = addMonths(12);
      break;
    case "one time":
      dueDate = start.clone();
      break;
    default:
      dueDate = start.clone();
      break;
  }

  return dueDate;
};


export const RecurringColumn = ['index', 'title', 'service', 'project_teams', , 'sales_person', 'start_date', 'totalRevenue', 'health', 'id'];
export const unassignedColumn = ['index', 'title', 'start_date', 'health', 'id', 'sales_person'];
export const healthColumn = ['index', 'title', 'start_date', 'health', 'id', 'sales_person'];
export const servicesColumn = ['index', 'title', 'service', 'totalProject', 'id', 'sales_person'];
export const revenueColumn = ['index', 'title', 'service', 'sales_person', 'latest_budget', 'id'];
export const revenueDeactiveColumn = ['index', 'title', 'service', 'sales_person', 'latest_budget', 'lostRevenue', 'id'];
export const teamActiveColumn = ['index', 'title', 'service', 'upcomingDay', 'sales_person', 'recurring', 'onboard', 'monthlyRecRevenue', 'newRevenue', 'upcomingRevenue', 'id'];
export const teamDeactiveColumn = ['index', 'title', 'service', 'paused_date', 'sales_person', 'paused', 'lostRevenue', 'id'];
export const analyticsColumn = ['index', 'title', 'service', 'project_teams', 'sales_person', 'start_date', 'health', 'id'];

export const AgDashboardToggleList = ({ tableId, columns = [], onColumnToggle, initialHiddenColumns = [], activeTab, selectedCard, columnList, projectKey }) => {
  const [errorText, setErrorText] = useState('');
  const [toggles, setToggles] = useState(() => {
    // Load from localStorage
    const storedToggles = JSON.parse(localStorage.getItem(`${tableId}`)) || {};

    // Default: true = hidden, false = visible
    const initialToggles = columns?.reduce((acc, column) => {
      acc[column.dataField] = initialHiddenColumns?.includes(column?.dataField);
      return acc;
    }, {});

    // Merge stored preferences with defaults
    return { ...initialToggles, ...storedToggles };
  });

  useEffect(() => {
    localStorage.setItem(`${tableId}`, JSON.stringify(toggles));
  }, [toggles, tableId]);

  const handleToggle = (dataField) => {
    // Prevent all columns from being hidden
    const visibleCount = Object.values(toggles).filter((hidden) => !hidden).length;
    if (!toggles[dataField] && visibleCount === 1) {
      setErrorText('At least one column must remain visible.');
      return;
    }

    const newToggles = { ...toggles, [dataField]: !toggles[dataField] };
    setToggles(newToggles);
    onColumnToggle(dataField, newToggles[dataField]);
    setErrorText('');
  };

  const filteredColumns = activeTab === 'team_members' ? columns : columns?.filter(col =>
    columnList[["revenue_services", "project_services", "team_project_insight"].includes(selectedCard) ? selectedCard : projectKey].includes(col?.dataField)
  );

  return (
    <>
      {isArrayValid(filteredColumns)?.map((column) => (
        <li className={`dropdown-item`} key={column?.dataField}>
          <Form.Check
            type="checkbox"
            label={column?.text}
            id={`${tableId}-${column?.dataField}`}
            checked={!toggles[column?.dataField]}
            onChange={() => handleToggle(column?.dataField)}
          />
        </li>
      ))}
      {errorText && <div className='column-toggle-error'>{errorText}</div>}
    </>
  );
};

// export const initGoogleApi = () => {
//   return new Promise((resolve, reject) => {
//     gapi.load("client:auth2", async () => {
//       try {
//         await gapi.client.init({
//           apiKey: API_KEY,
//           clientId: CLIENT_ID,
//           // scopes must be plain space‑separated URLs, no markdown
//           scope:
//             "https://www.googleapis.com/auth/spreadsheets " +
//             "https://www.googleapis.com/auth/drive " +
//             "https://www.googleapis.com/auth/drive.file",
//           discoveryDocs: [
//             "https://www.googleapis.com/discovery/v1/apis/drive/v3/rest",
//           ],
//         });

//         // Make sure the Sheets API is loaded
//         await gapi.client.load("sheets", "v4");

//         resolve(true);
//       } catch (e) {
//         reject(e);
//       }
//     });
//   });
// };

// export const exportToGoogleSheet = async (values) => {
//   try {
//     const auth = gapi.auth2.getAuthInstance();

//     if (!auth.isSignedIn.get()) {
//       await auth.signIn();
//     }

//     const response = await gapi.client.sheets.spreadsheets.values.append({
//       // property name MUST be spreadsheetId
//       spreadsheetId: SHEET_ID,
//       range: "Sheet1!A1",
//       valueInputOption: "RAW",
//       resource: {
//         values, // e.g. [ ["a","b","c"], ["d","e","f"] ]
//       },
//     });

//     console.log("EXPORT SUCCESS:", response);
//     return true;
//   } catch (error) {
//     console.error("EXPORT FAILED:", error);
//     return false;
//   }
// };

