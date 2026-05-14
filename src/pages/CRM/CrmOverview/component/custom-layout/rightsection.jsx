import { useDrop } from 'react-dnd';
import DraggableFieldItem from './fieldItemdrop';
import { isArrayValid } from '../../../../../helper';

const RightSection = ({ fieldItemList, setFieldItemList }) => {

  const moveSection = (fromIndex, toIndex) => {
    setFieldItemList((prev) => {
      const updated = [...prev];
      const temp = updated[fromIndex];
      updated[fromIndex] = updated[toIndex];
      updated[toIndex] = temp;
      return updated;
    });
  };

  const addAtIndex = (draggedItem, index) => {
    setFieldItemList((prev = []) => {
      const draggedLabel = String(draggedItem?.label || "").trim();
      const draggedName = draggedLabel.toLowerCase();

      // Count how many same type already exist
      const sameTypeCount = prev.reduce((count, el) => {
        return count + (String(el?.defaultName || "").toLowerCase() === draggedName ? 1 : 0);
      }, 0);

      // Always start numbering from 1
      const newLabel = `${draggedLabel} ${sameTypeCount + 1}`;

      // Insert at index
      const updated = [...prev];
      updated.splice(index, 0, {
        value: draggedItem?.value ?? "",
        label: newLabel,
        defaultName: draggedLabel,
      });

      return updated;
    });
  };

  // const addAtIndex = (draggedItem, index) => {
  //   setFieldItemList((prev) => {
  //     const updated = [...prev];
  //     updated.splice(index, 0, {
  //       value: draggedItem.value,
  //       label: draggedItem.label,
  //       defaultName: draggedItem.label,
  //     });
  //     return updated;
  //   });
  // };

  const [, drop] = useDrop({
    accept: "form-item",
    drop: (draggedItem) => {
      if (draggedItem.index === undefined && draggedItem.dropIndex !== undefined) {
        addAtIndex(draggedItem, draggedItem.dropIndex);
      }
    },
  });
  return (
    <div className="row g-3" ref={drop}>
      {isArrayValid(fieldItemList)?.map((el, idx) => (
        <div className="col-md-6 col-xxl-4" key={idx}>
          <DraggableFieldItem
            id={el.label}
            index={idx}
            moveSection={moveSection}
          >
            <div className="fields-drag-item">
              {el?.value ? <input
                className='edit-label'
                type='text'
                value={el?.label}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setFieldItemList((prev) => {
                    const updated = [...prev];
                    updated[idx] = {
                      ...updated[idx],
                      label: newValue,
                      defaultName: el?.defaultName,
                    };
                    return updated;
                  });
                }} /> : <label>{el?.label}</label>}
              <span className="default-name">{el?.defaultName}</span>
              <div className="dropdown fields-drag-dropdown-menu">
                <button
                  className="dropdown-toggle"
                  style={{ border: 0 }}
                  type="button"
                  id={`dropdown-${idx}`}
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="ri-more-fill"></i>
                </button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby={`dropdown-${idx}`}>
                  <li className="dropdown-item">Mark as required</li>
                  <li className="dropdown-item">Set Permission</li>
                  <li className="dropdown-item">Edit Properties</li>
                  <li className="dropdown-item text-danger">Remove field</li>
                </ul>
              </div>
            </div>
          </DraggableFieldItem>
        </div>
      ))}
    </div>
  );
};

export default RightSection;
