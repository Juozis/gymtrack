import { DatePickerInput } from '@mantine/dates';
import shared from '@/styles/shared.module.css';
import { DATE_FORMAT } from '@/utils/date';

interface DateRangeFilterProps {
  from?: string;
  to?: string;
  onFromChange: (value: string | null) => void;
  onToChange: (value: string | null) => void;
}

export const DateRangeFilter = ({
  from,
  to,
  onFromChange,
  onToChange,
}: DateRangeFilterProps) => {
  return (
    <div className={shared.filters}>
      <DatePickerInput
        label="From"
        placeholder="Any date"
        valueFormat={DATE_FORMAT}
        value={from ?? null}
        maxDate={to}
        onChange={onFromChange}
        clearable
        w={160}
      />
      <DatePickerInput
        label="To"
        placeholder="Any date"
        valueFormat={DATE_FORMAT}
        value={to ?? null}
        minDate={from}
        onChange={onToChange}
        clearable
        w={160}
      />
    </div>
  );
};
