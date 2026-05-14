import  { useState } from "react";
import CompetitorsLineChart from "../DetailsCharts/CompetitorsTabCharts/CompetitorsLineChart";

const CompetitorsTabContent = () => {
    const [selectedDurationTab, setSelectedDurationTab] = useState("12M");
     const [showUpdates, setShowUpdates] = useState(true);
     const [allDataList, setAllDataList] = useState({
       categories: [
         "Jan",
         "Feb",
         "Mar",
         "Apr",
         "May",
         "Jun",
         "Jul",
         "Aug",
         "Sep",
         "Oct",
         "Nov",
         "Dec",
       ],
       series: [
         {
           name: "gbim.com",
           data: [95, 110, 60, 105, 95, 95, 145, 55, 100, 115, 95, 95],
         },
         {
           name: "semrush.com",
           data: [10, 40, 25, 60, 60, 20, 48, 30, 32, 52, 35, 51],
         },
         {
           name: "ahrefs.com",
           data: [0, 20, 0, 25, 0, 20, 0, 0, 15, 0, 5, 25],
         },
         {
           name: "webfx.com",
           data: [0, 50, 10, 25, 0, 20, 10, 5, 25, 0, 10, 35],
         },
       ],
     });
     const handleToggle = () => {
       setShowUpdates(!showUpdates);
     };
   
     const tabs = ["6M", "12M", "18M", "24M", "30M", "36M", "ALL"];
   
     const colorMapping = ["#3022AC", "#E58510", "#1DDEE5","#5AD681"];
   
     return (
       <>
         <div className="filtersContainer">
           <div className="duration-tabs no-scrollbar">
             {tabs.map((tab) => (
               <div
                 key={tab}
                 className={`duration-tab-item ${
                   selectedDurationTab === tab ? "active" : ""
                 }`}
                 onClick={() => setSelectedDurationTab(tab)}
               >
                 {tab}
               </div>
             ))}
           </div>
           <div className="toggle-container">
             <span>Show Updates</span>
             <div
               className={`toggle-switch ${showUpdates ? "on" : "off"}`}
               onClick={handleToggle}
             >
               <div className="toggle-handle"></div>
             </div>
           </div>
         </div>
        <CompetitorsLineChart
           allDataList={allDataList}
           colorMapping={colorMapping}
         />
         {/* <div className="flex justify-end">
           <button className="primary-small-btn-outline rounded-lg" type="button">
             <i className="ri-upload-2-line"></i>
             Export
           </button>
         </div> */}
       </>
     );
};

export default CompetitorsTabContent;
