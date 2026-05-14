// import { useDrop, useDrag } from "react-dnd";
// import { useRef } from "react";

// const DraggableFieldItem = ({ id, index, moveSection, children }) => {
//   const ref = useRef(null);

//   const [, drop] = useDrop({
//     accept: 'section',
//     hover(item) {
//       if (!ref.current || item.index === index) return;
//       moveSection(item.index, index);
//       item.index = index;
//     },
//   });

//   const [{ isDragging }, drag] = useDrag({
//     type: 'section',
//     item: { id, index },
//     collect: (monitor) => ({
//       isDragging: monitor.isDragging(),
//     }),
//   });

//   drag(drop(ref));

//   return (
//     <div ref={ref} style={{ opacity: isDragging ? 0.5 : 1 }}>
//       {children}
//     </div>
//   );
// };


// export default DraggableFieldItem;

import React, { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";

const DraggableFieldItem = ({ id, index, moveSection, children }) => {
  const ref = useRef(null);

  const [{ isOver }, drop] = useDrop({
    accept: "form-item",
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
    hover(draggedItem, monitor) {
      if (!ref.current) return;

      const dragIndex = draggedItem.index;
      const hoverIndex = index;

      // If dragging new item (from left), only mark dropIndex
      if (dragIndex === undefined) {
        draggedItem.dropIndex = hoverIndex;
        return;
      }

      // Reordering for existing items
      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      moveSection(dragIndex, hoverIndex);
      draggedItem.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: "form-item",
    item: { id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <div ref={ref} style={{
      opacity: isDragging ? 0.5 : 1, border: isOver ? "1px dashed #5bd982" : "1px solid transparent",
      transition: "border 0.2s ease",
    }}>
      {children}
    </div>
  );
};

export default DraggableFieldItem;



