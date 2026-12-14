import dayjs from 'dayjs';

export const DATE_FORMAT = 'D MMM YYYY';
export const SHORT_DATE_FORMAT = 'D MMM';
export const YEAR_FORMAT = 'YYYY';
export const API_DATE_FORMAT = 'YYYY-MM-DD';

export const formatDate = (date: string) => dayjs(date).format(DATE_FORMAT);

export const formatShortDate = (date: string) =>
  dayjs(date).format(SHORT_DATE_FORMAT);

export const formatYear = (date: string) => dayjs(date).format(YEAR_FORMAT);

export const parseDateParam = (value: string | null) =>
  value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;

export const today = () => dayjs().format(API_DATE_FORMAT);
