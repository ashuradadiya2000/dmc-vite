import { useState } from "react";
import CrKeywordsLineBarChart from "../DetailsCharts/KeywordTabSectionCharts/CrKeywordsLineBarChart";
import { formatDataBarLineCharts } from "../../../utils/common";

const KeywordsTabContent = ({ competitiveData }) => {
  const organicChartData = competitiveData?.top_keywords_count_chart;
  const seriesData = [
    { name: "1 Position", type: "bar", datakey: "pos_one", },
    { name: "2-3 Position", type: "bar", datakey: "pos_two_three", },
    { name: "4-10 Position", type: "bar", datakey: "pos_four_ten", },
    { name: "11-20 Position", type: "bar", datakey: "pos_eleven_twenty", },
    { name: "21-30 Position", type: "bar", datakey: "pos_twentyone_thirty", },
    { name: "31-40 Position", type: "bar", datakey: "pos_thirtyone_forty", },
    { name: "41-50 Position", type: "bar", datakey: "pos_fortyone_fifty", },
    { name: "51-60 Position", type: "bar", datakey: "pos_fiftyone_sixty", },
  ].reverse();

  const resultsToShow = formatDataBarLineCharts(organicChartData, seriesData);

  const [allDataList, setAllDataList] = useState(resultsToShow);

  const colorMapping = ["#5AD681", "#FF9090", "#7B84FF", "#FFA865", "#5CE1FF", "#B973FF", "#d4d700", "#468faf"];
  return (
    <>
      <CrKeywordsLineBarChart
        allDataList={allDataList}
        colorMapping={colorMapping}
      />
    </>
  );
};

export default KeywordsTabContent;
