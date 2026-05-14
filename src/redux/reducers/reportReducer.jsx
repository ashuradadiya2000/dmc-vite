
import { CLEAR_REPORT_DATA, MOVE_REPORT_DATA_INDEX, REMOVE_REPORT_DATA_INFO, REPORT_DATA_INFO, } from "../constants/actionTypes";
import _ from "lodash";

const initialState = [];

export default function reportDataList(state = initialState, action) {
  switch (action.type) {
    case REPORT_DATA_INFO: {
      let { key, index, data } = action.payload;

      if (key === undefined || index === undefined) return state;

      let newState = [...state];

      // ✅ Handle table_contents at index 0, shift all other items
      if (key === 'table_contents') {
        const alreadyHasTOC = newState.some(item => item.key === 'table_contents');
        if (!alreadyHasTOC) {
          // Insert TOC at 0 and shift all other indexes by +1
          newState = [
            { key, index: 0, data },
            ...newState.map(item => ({
              ...item,
              index: item.index + 1,
            })),
          ];
          return newState.sort((a, b) => a.index - b.index);
        } else {
          // Just update TOC data if it already exists
          newState = newState.map(item =>
            item.key === 'table_contents' && item.index === 0
              ? { ...item, data: _.merge({}, item.data, data) }
              : item
          );
          return newState.sort((a, b) => a.index - b.index);
        }
      }

      // ✅ For all other sections
      const existingIndex = newState.findIndex(
        item => item.key === key && item.index === index
      );

      if (existingIndex !== -1) {
        // ✅ Merge data into existing item
        newState[existingIndex] = {
          ...newState[existingIndex],
          data: _.merge({}, newState[existingIndex].data, data),
        };
      } else {
        // ✅ Push new item with provided key & index
        newState.push({ key, index, data });
      }

      // ✅ Return sorted without altering passed indexes
      return newState.sort((a, b) => a.index - b.index);
    }

    case MOVE_REPORT_DATA_INDEX: {
      const { fromIndex, toIndex } = action.payload;
      const updatedState = [...state];

      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= updatedState.length ||
        toIndex >= updatedState.length
      ) {
        return state;
      }

      // ✅ Prevent moving 'table_contents'
      if (
        updatedState[fromIndex]?.key === 'table_contents' ||
        updatedState[toIndex]?.key === 'table_contents'
      ) {
        return state;
      }

      const [movedItem] = updatedState.splice(fromIndex, 1);
      updatedState.splice(toIndex, 0, movedItem);

      const reindexedState = updatedState.map((item, idx) => ({
        ...item,
        index: idx,
      }));

      return [...reindexedState].sort((a, b) => a.index - b.index);
    }

    case REMOVE_REPORT_DATA_INFO: {
      const { key, index } = action.payload;
      const filtered = state.filter(
        (item) => !(item.key === key && (index === undefined || item.index === index))
      );

      return filtered.sort((a, b) => a.index - b.index);
    }

    case CLEAR_REPORT_DATA:
      return [];

    default:
      return state;
  }
}
