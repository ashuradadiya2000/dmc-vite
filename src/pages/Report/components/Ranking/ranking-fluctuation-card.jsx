import { useState } from 'react';
import { updateReportSectionField, } from '../../../../helper';
import { CardNotes, CardTitleUrl, CommonSelectDropdown, CommonSwitchToggle, filterByData, groupsData, sortByDataList, tagsData, } from '../../data';
import CommonInputData from '../common-input';

const RankingFluctuation = ({ reportData, label, setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const [tokenData, setTokenData] = useState([]);
  const [projectToken, setProjectToken] = useState({});
  const showClass = selectedKeys[index]?.showClass;
  const currentItem = activeSections?.length > 0 ? activeSections[index]?.items || {} : {};
  const handleChangeFields = (name, value, inx) => {
    setActiveSections((prev) =>
      prev.map((section, i) =>
        i === inx ? updateReportSectionField({ ...section }, name, value) : section
      )
    );
  };

  const handleSubmit = (ind, showForMatch) => {
    setSelectedKeys(prev =>
      prev?.map((section, i) =>
        i === ind ? { ...section, showClass: showForMatch } : section
      )
    );
  };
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
            setProjectToken={setProjectToken}
          />
          <CommonSwitchToggle
            label="Only Jumped:"
            id={`jumped-${index}`}
            isChecked={currentItem?.jumped ?? false}
            onChange={(e) => {
              const isChecked = e.target.checked;
              handleChangeFields('jumped', isChecked, index);
            }}
          />
          <CommonSelectDropdown
            options={filterByData}
            label="Filter by:"
            placeholder="Select Filter"
            value={filterByData?.find((el) => el?.value == currentItem?.filter_by) ?? ''}
            onChange={(el) => {
              handleChangeFields('filter_by', el?.value, index);
              setActiveSections((prev) =>
                prev?.map((section, i) => {
                  if (i !== index) return section;

                  const updated = { ...section };
                  if (el?.value === 'tags') {
                    delete updated.groups;
                  } else if (el?.value === 'groups') {
                    delete updated.tags;
                  } else {
                    delete updated.tags;
                    delete updated.groups;
                  }

                  return updated;
                })
              );
            }}
          />
          {currentItem?.filter_by === "tags" &&
            <CommonSelectDropdown
              options={tagsData}
              label="Tags:"
              placeholder="Not selected"
              value={currentItem?.tags ?? ''}
              onChange={(el) => handleChangeFields('tags', el, index)}
              isMulti
            />
          }
          {currentItem?.filter_by === "groups" &&
            <CommonSelectDropdown
              options={groupsData}
              label="Groups:"
              placeholder="Not selected"
              value={currentItem?.groups ?? ''}
              onChange={(value) => handleChangeFields('groups', value, index)}
              isMulti
            />
          }
          <CommonSelectDropdown
            options={sortByDataList}
            label="Sort by:"
            placeholder="Select Sort by"
            value={sortByDataList?.find((el) => el?.value == currentItem?.sort_by) ?? ''}
            onChange={(el) => handleChangeFields('sort_by', el?.value, index)}
          />
          <div className='widget-settings-btn'>
            <button className='btn btn-primary' onClick={() => handleSubmit(index, true)}>Save</button>
          </div>
        </div>
      }
      {showClass === true && <div className='report-preview-block'>
        <CardTitleUrl
          index={index}
          activeSections={activeSections}
        />
        <CardNotes data={currentItem?.note} />
      </div>}
    </>
  )
}

export default RankingFluctuation
