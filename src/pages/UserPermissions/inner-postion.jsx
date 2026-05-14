import { useDrag, useDrop } from 'react-dnd';
import { useState } from "react";
import { PermissionsInnerPosition } from "../../services/user-management";
import { errorToast } from '../../helper';

const DraggableInnerCell = ({ index, item, parentName, permissionData, fetchPermissionsList }) => {
  const [loading, setLoading] = useState(false);

  const [{ isDragging }, drag] = useDrag({
    type: 'INNER_ROW',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'INNER_ROW',
    drop: (draggedItem) => {
      if (draggedItem.index !== index) {
        handleUpdatePosition(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  const handleUpdatePosition = async (fromIndex, toIndex) => {
    try {
      const updated = [...permissionData];
      const group = updated.find(i => i.accessName === parentName);
      if (!group || !group.accessData) return;

      const accessList = [...group.accessData];
      const [movedItem] = accessList.splice(fromIndex, 1);
      accessList.splice(toIndex, 0, movedItem);

      // Update positions locally
      accessList.forEach((d, i) => {
        d.name_position = i + 1;
      });

      group.accessData = accessList;
      setLoading(true);

      const newPosition = toIndex + 1;
      const { data, status } = await PermissionsInnerPosition(newPosition, parentName, movedItem.name);
      if (status === 200) {
        // toast.success(data?.message);
        await fetchPermissionsList();
      }
    } catch (error) {
      console.error(error);
      errorToast(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='permissions-inner-title' ref={(node) => drag(drop(node))} style={{ opacity: isDragging ? 0.5 : 1, cursor: 'move' }} >
      {loading ? 'Updating...' : item?.display_name}
    </div>
  );
};

export default DraggableInnerCell