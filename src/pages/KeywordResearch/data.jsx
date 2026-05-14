import { BillboardIcon, FileUserIcon, TransactionEuroIcon } from "../../components/icons/icons";
import SearchIcons from "../../assets/images/keyword-research/search.svg";
import AnalyzeIcons from "../../assets/images/keyword-research/analyze.svg";
import BidCostIcons from "../../assets/images/keyword-research/bid-cost.svg";
import DomainIcons from "../../assets/images/keyword-research/domain.svg";
import LightIcons from "../../assets/images/keyword-research/light.svg";
import LocationIcons from "../../assets/images/keyword-research/location.svg";
import MobileIcons from "../../assets/images/keyword-research/mobile.svg";

export const getIntentByKeyword = (data, keyword) => {
  for (const [intentName, items] of Object.entries(data)) {
    const match = items?.find(
      (item) => item?.keyword?.toLowerCase() === keyword?.toLowerCase()
    );
    if (match) {
      return intentName; // return the name of the intent
    }
  }
  return null; // if keyword not found
};

export const IntentColors = [{ color: '#006AA6', bgColor: "#F0F9FF", icons: <BillboardIcon /> }, { color: '#007956', bgColor: "#ECFDFB", icons: <FileUserIcon /> }, { color: '#4437D4', bgColor: "#EEF2FF", icons: <TransactionEuroIcon /> }]

export const DateRangeData = [
  { label: 'Last 3 Months', value: '3' },
  { label: 'Last 6 Months', value: '6' },
  { label: 'Last 12 Months', value: '12' },
]

export const SliderData1 = [
  { icons: LocationIcons, value: 'Geo-Targeted Keyword Research' },
  { icons: BidCostIcons, value: 'Bid-Cost Insights' },
  { icons: MobileIcons, value: 'Mobile vs Desktop Tracking' },
  { icons: SearchIcons, value: 'Related Keywords & Clusters' },
  { icons: LocationIcons, value: 'Geo-Targeted Keyword Research' },
  { icons: BidCostIcons, value: 'Bid-Cost Insights' },
  { icons: MobileIcons, value: 'Mobile vs Desktop Tracking' },
  { icons: SearchIcons, value: 'Related Keywords & Clusters' },
  { icons: LocationIcons, value: 'Geo-Targeted Keyword Research' },
  { icons: BidCostIcons, value: 'Bid-Cost Insights' },
  { icons: MobileIcons, value: 'Mobile vs Desktop Tracking' },
  { icons: SearchIcons, value: 'Related Keywords & Clusters' },
]

export const SliderData2 = [
  { icons: LightIcons, value: 'Lets you analyze 500+ keywords simultaneously' },
  { icons: DomainIcons, value: 'Domain / Niche-Based Keyword Mining' },
  { icons: AnalyzeIcons, value: 'Gives actionable competitor strategy' },
  { icons: LightIcons, value: 'Lets you analyze 500+ keywords simultaneously' },
  { icons: DomainIcons, value: 'Domain / Niche-Based Keyword Mining' },
  { icons: AnalyzeIcons, value: 'Gives actionable competitor strategy' },
  { icons: LightIcons, value: 'Lets you analyze 500+ keywords simultaneously' },
  { icons: DomainIcons, value: 'Domain / Niche-Based Keyword Mining' },
  { icons: AnalyzeIcons, value: 'Gives actionable competitor strategy' },
  { icons: LightIcons, value: 'Lets you analyze 500+ keywords simultaneously' },
  { icons: DomainIcons, value: 'Domain / Niche-Based Keyword Mining' },
  { icons: AnalyzeIcons, value: 'Gives actionable competitor strategy' },
]

