import CustomTable from "../../components/table";
import { isArrayValid } from "../../helper";
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import DraggableCell from "./default-postion";
import DraggableInnerCell from "./inner-postion";
import ToolTipCustom from "../../components/tooltip";

const MainPermissionsTable = ({ loadingData, permissionData, fetchPermissionsList }) => {
  const columns = [
    {
      id: 1,
      keyField: "accessName",
      classes: "ps-3",
      headerClasses: "ps-3",
      text: <>Permission Group Name <ToolTipCustom values="Use the drag-and-drop items to set the permission-group-name and permission-name in order." /></>,
      formatter: (_, item, index) => {
        return (
          <DraggableCell
            index={index}
            item={item}
            permissionData={permissionData}
            fetchPermissionsList={fetchPermissionsList}
          />
        );
      }
    },
  ];

  const expandRow = {
    onlyOneExpanding: true,
    renderer: (row) => {
      return (
        <table className="table custom-table">
          <tbody>
            {isArrayValid(row?.accessData)?.map((el, i) => {
              return (
                <tr key={i}>
                  <td className="expand-cell"></td>
                  <td className="ps-3">
                    <DraggableInnerCell
                      index={i}
                      item={el}
                      parentName={row?.accessName}
                      permissionData={permissionData}
                      fetchPermissionsList={fetchPermissionsList}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      );
    },
    showExpandColumn: true,
    expandByColumnOnly: true,
    expandHeaderColumnRenderer: () => "",
    expandColumnRenderer: ({ expanded }) => {
      if (expanded) {
        return <i className="ri-arrow-down-s-line"></i>;
      }
      return <i className="ri-arrow-right-s-line"></i>;
    },
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <CustomTable
        keyField="accessName"
        data={permissionData || []}
        expandRow={expandRow}
        columns={columns}
        loading={loadingData}
      />
    </DndProvider>
  );
};

export default MainPermissionsTable;
