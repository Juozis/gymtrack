import { Group } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { FILTER_CLASS_NAMES } from '@/styles/filterClassNames';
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
    <Group gap="md">
      <DatePickerInput
        label="From"
        placeholder="Any date"
        valueFormat={DATE_FORMAT}
        value={from ?? null}
        maxDate={to}
        onChange={onFromChange}
        clearable
        classNames={FILTER_CLASS_NAMES}
      />
      <DatePickerInput
        label="To"
        placeholder="Any date"
        valueFormat={DATE_FORMAT}
        value={to ?? null}
        minDate={from}
        onChange={onToChange}
        clearable
        classNames={FILTER_CLASS_NAMES}
      />
    </Group>
  );
};
