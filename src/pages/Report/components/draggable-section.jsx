import { useDrag, useDrop } from 'react-dnd';
import { useRef, useEffect } from 'react';

const DraggableSection = ({ id, index, moveSection, children }) => {
  const ref = useRef(null);
  const dragHandleRef = useRef(null);

  const [, drop] = useDrop({
    accept: 'section',
    drop(item) {
      if (!ref.current || item.index === index) return;
      moveSection(item.index, index);
      item.index = index;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: 'section',
    item: { id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  // Attach drag to the handle only
  useEffect(() => {
    if (dragHandleRef.current) {
      drag(dragHandleRef.current);
    }
  }, [drag]);

  // Attach drop to the whole section
  drop(ref);

  return (
    <div ref={ref} style={{ opacity: isDragging ? 0.5 : 1 }}>
      {typeof children === 'function' ? children(dragHandleRef) : children}
    </div>
  );
};

export default DraggableSection;
