import { useDrag } from 'react-dnd';
import AddPlusIcon from '../../../assets/images/add-plus-icons.png';
import { BlankPageIcon, CoverPageIcon, DotedIcon, ImagesIcon, TableContentIcon, TextIcon, TitlesIcon } from '../../../components/icons/icons';

export const SectionsSidebarItem = ({ item, index, handleOnClick, parent_key, customIcon }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'form-item',
    item: { ...item, parent_key },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));
  return (
    <>
      <li ref={drag} style={{ opacity: isDragging ? 0.5 : 1 }} className="text-capitalize" key={index}>
        <i className="defult-icon">{customIcon ? customIcon : <DotedIcon />}</i>
        <i className="hover-icon" onClick={() => handleOnClick(item)}>
          <img src={AddPlusIcon} alt="add" />
        </i>
        <span>{item?.label}</span>
      </li>
    </>
  );
};

export const FormattingSidebarItem = ({ item, index, handleOnClick, isDisabled }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'form-item',
    item: item,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));
  const iconList = {
    "cover_page": <CoverPageIcon />,
    "table_contents": <TableContentIcon />,
    "title": <TitlesIcon />,
    "text": <TextIcon />,
    "image": <ImagesIcon />,
    "break_page": <BlankPageIcon />
  };
  return (
    <>
      <li ref={drag} key={index} className={isDisabled ? 'disabled' : ''} style={{ opacity: isDisabled ? 0.5 : 1, pointerEvents: isDisabled ? 'none' : 'auto' }}>
        <i className="defult-icon">{iconList[item?.key]}</i>
        <i className="hover-icon" onClick={() => handleOnClick(item)}>
          <img src={AddPlusIcon} alt="add" />
        </i>
        <span>{item.label}</span>
      </li>
    </>
  );
};

