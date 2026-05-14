import moment from "moment";

export const dateRanges = [
  { label: 'Today', start: moment().startOf('day'), end: moment().endOf('day') },
  { label: 'Yesterday', start: moment().subtract(1, 'days').startOf('day'), end: moment().subtract(1, 'days').endOf('day') },
  { label: 'Previous 7 Days', start: moment().subtract(7, 'days').startOf('day'), end: moment().subtract(2, 'days').endOf('day') },
  { label: 'Previous 30 Days', start: moment().subtract(30, 'days').startOf('day'), end: moment().subtract(8, 'days').endOf('day') },
  // Generate previous months in correct order
  ...[...Array(12).keys()].reverse().map((monthOffset) => ({
    label: moment().subtract(monthOffset + 1, 'months').format('MMMM'),
    start: moment().subtract(monthOffset + 1, 'months').startOf('month'),
    end: moment().subtract(monthOffset + 1, 'months').endOf('month'),
  })),
  { label: 'Previous Year', start: moment().subtract(1, 'years').startOf('day'), end: moment().endOf('day') },
  { label: 'Previous 2 Year', start: moment().subtract(2, 'years').startOf('day'), end: moment().endOf('day') },
  { label: 'Previous 5 Year', start: moment().subtract(5, 'years').startOf('day'), end: moment().endOf('day') },
];

export const matchChatsWithDateLabels = (chats, dateRanges) => {
  return chats?.map(chat => {
    const chatDate = moment(chat.startDate);

    // Find the first date range that includes the chat date
    const matchedRange = dateRanges.find(range =>
      chatDate.isBetween(moment(range.start), moment(range.end), null, "[]")
    );

    return {
      ...chat,
      label: matchedRange ? matchedRange.label : ""
    };
  });
};

export const groupChatsByLabel = (chats) => {
  return chats.reduce((grouped, chat) => {
    const label = chat.label;

    if (!grouped[label]) {
      grouped[label] = [];
    }

    grouped[label].push(chat);
    return grouped;
  }, {});
};