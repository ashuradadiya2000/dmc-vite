import React, { useEffect, useState } from 'react'
import { updateReportSectionField } from '../../../../helper';
import { CardNotes, CardTitleUrl, columnsData, CommonSelectDropdown, CommonSubmitButton, DurationCard, handleCommonSubmit, LocationCard, RenderSection, sortKeywordList, sortModeList, } from '../../data';
import AllKeywordTable from './all-keyword-table';
import CommonInputData from '../common-input';
import { RankAllKeywords } from '../../../../services/report-builder';
import { toast } from 'react-toastify';
import { REPORT_DATA_INFO } from '../../../../redux/constants/actionTypes';
import { useDispatch, useSelector } from 'react-redux';

const AllKeywordCard = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const dispatch = useDispatch();
  const reportSecData = useSelector(state => state.reportDataList);
  const [loading, setLoading] = useState(false);
  const showClass = selectedKeys[index]?.showClass;
  const currentItem = activeSections?.length > 0 ? activeSections[index]?.items || {} : {};

  const handleChangeFields = (name, value, inx) => {
    setActiveSections((prev) =>
      prev.map((section, i) =>
        i === inx ? updateReportSectionField({ ...section }, name, value) : section
      )
    );
  };

  useEffect(() => {
    if (selectedKeys[index]?.defultData === true) {
      setTimeout(() => {
        handleSubmit(index, true);
      }, 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedKeys[index]?.defultData === true]);

  const currentKey = activeSections[index]?.key;

  const handleSubmit = (index, showForMatch) => {
    handleCommonSubmit({
      index,
      showForMatch,
      activeSections,
      setActiveSections,
      setLoading,
      setSelectedKeys,
      apiFunc: RankAllKeywords,
      onSuccessDataSet: (data) => {
        const objData = { ...data }
        if (data?.tableExist) {
          if (currentKey) {
            dispatch({
              type: REPORT_DATA_INFO,
              payload: {
                key: currentKey,
                index: index,
                data: objData,
              },
            });
          }
        } else if (currentKey) {
          dispatch({
            type: REPORT_DATA_INFO,
            payload: {
              key: currentKey,
              index: index,
              data: {},
            },
          });
        }
      },
      toast,
    });
  };
  const dateColumn = reportSecData[index]?.data?.dateColumn ? reportSecData[index]?.data?.dateColumn : '';
  const keywordList = reportSecData[index]?.data?.keywordList ? reportSecData[index]?.data?.keywordList : '';

  return (
    <>
      {showClass === false &&
        <div className='widget-setting-block'>
          <CommonInputData
            label={label}
            index={index}
            regionActive={true}
            reportData={reportData}
            selectedKeys={selectedKeys}
            activeSections={activeSections}
            setActiveSections={setActiveSections}
            handleChangeFields={handleChangeFields}
          />
          <CommonSelectDropdown
            options={sortKeywordList}
            label="Sort by:"
            placeholder="Select Sort by"
            value={sortKeywordList?.find((el) => el?.value == currentItem?.sort_by) ?? ''}
            onChange={(el) => handleChangeFields('sort_by', el?.value, index)}
          />
          <CommonSelectDropdown
            options={sortModeList}
            label="Sort mode:"
            placeholder="Select Sort Mode"
            value={sortModeList?.find((el) => el?.value == currentItem?.sort_mode) ?? ''}
            onChange={(el) => handleChangeFields('sort_mode', el?.value, index)}
          />
          <CommonSelectDropdown
            options={columnsData}
            label="Columns to display:"
            placeholder="Not selected"
            value={currentItem?.columns_display ?? ''}
            onChange={(value) => handleChangeFields('columns_display', value, index)}
            isMulti
          />
          <div className='widget-settings-btn'>
            <CommonSubmitButton
              onClick={() => handleSubmit(index, true)}
              loading={loading}
            />
          </div>
        </div>
      }
      {showClass === true && <div className='report-preview-block'>
        <CardTitleUrl
          index={index}
          activeSections={activeSections}
        />
        <CardNotes data={currentItem?.note} />
        <RenderSection
          loading={loading}
          hasData={reportSecData[index]?.data}
          messageText="All keyword ranking"
        >
          {reportSecData[index]?.data?.tableExist === false ? <div className='text-center p-4 report-page-loading'>This project is not connect with Ranking.</div> : keywordList && keywordList?.length === 0 ? <div className='text-center report-page-loading p-4'>No Data Found</div> : keywordList && Object.entries(keywordList)?.map(([index, el]) => (
            <div key={index} className='report-keyword-list'>
              {Object.entries(el)?.map(([engineKey, items]) => {
                const selectedLocation = items?.length > 0 ? items[0] : []
                return (
                  <div key={engineKey} className='mb-3'>
                    <div className='location-duration-block'>
                      <LocationCard
                        engineKey={engineKey}
                        selectedLocation={selectedLocation}
                      />
                      <DurationCard
                        currentItem={currentItem}
                      />
                    </div>
                    <AllKeywordTable data={items} dateColumn={dateColumn} loading={loading} currentItem={currentItem} />
                  </div>
                )
              })}
            </div>
          ))}
        </RenderSection>
      </div>}
    </>
  )
}

export default AllKeywordCard
