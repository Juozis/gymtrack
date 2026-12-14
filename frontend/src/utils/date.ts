import dayjs from 'dayjs';

export const DATE_FORMAT = 'D MMM YYYY';

export const formatDate = (date: string) => dayjs(date).format(DATE_FORMAT);
