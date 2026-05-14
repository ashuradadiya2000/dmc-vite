import { useDrag, useDrop } from 'react-dnd';
import { useState } from 'react';
import { ParentPermissionsPosition } from '../../services/user-management';
import { errorToast } from '../../helper';

const DraggableCell = ({ index, item, permissionData, fetchPermissionsList }) => {
  const [loading, setLoading] = useState(false);

  const [{ isDragging }, drag] = useDrag({
    type: 'ROW',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'ROW',
    drop: (draggedItem) => {
      if (draggedItem.index !== index) {
        handleUpdatePosition(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  const handleUpdatePosition = async (fromIndex, toIndex) => {
    try {
      const updatedData = [...permissionData];
      const [movedItem] = updatedData.splice(fromIndex, 1);
      updatedData.splice(toIndex, 0, movedItem);

      const newPosition = toIndex + 1;
      movedItem.default_postion = newPosition;
      if (movedItem.accessData?.length > 0) {
        movedItem.accessData[0].parent_name_position = newPosition;
      }
      setLoading(true);
      const { data, status } = await ParentPermissionsPosition(newPosition, movedItem.accessName);
      if (status === 200) {
        // toast.success(data?.message);
        await fetchPermissionsList();
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      errorToast(error);
    }
  };

  return (
    <div
      className='text-uppercase'
      ref={(node) => drag(drop(node))}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
      }}
    >
      {loading ? 'Updating...' : item?.accessName?.replaceAll('_', ' ')}
      {/* {loading ? 'Updating...' : item?.default_postion} */}

    </div>
  );
};

export default DraggableCell