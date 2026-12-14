import {
  Anchor,
  Card,
  Select,
  SimpleGrid,
  Skeleton,
  Stack,
  Table,
  Text,
  Title,
} from '@mantine/core';
import { LineChart } from '@mantine/charts';
import { Link, useSearchParams } from 'react-router';
import { DateRangeFilter } from '@/components/DateRangeFilter';
import { QueryError } from '@/components/QueryError';
import { ROUTES } from '@/constants/routes';
import { useExerciseOptions, useExerciseProgress } from '@/hooks/useExercises';
import { useUpdateSearchParams } from '@/hooks/useUpdateSearchParams';
import shared from '@/styles/shared.module.css';
import {
  formatDate,
  formatShortDate,
  formatYear,
  parseDateParam,
} from '@/utils/date';
import classes from './ProgressPage.module.css';

const parseExerciseId = (value: string | null) => {
  const id = Number(value);
  return value && Number.isInteger(id) && id > 0 ? id : undefined;
};

const formatNumber = (value: number) => value.toLocaleString('en');

export const ProgressPage = () => {
  const [searchParams] = useSearchParams();
  const updateParams = useUpdateSearchParams();
  const exerciseId = parseExerciseId(searchParams.get('exercise'));
  const from = parseDateParam(searchParams.get('from'));
  const to = parseDateParam(searchParams.get('to'));

  const { options, isPending: optionsLoading } = useExerciseOptions();
  const {
    data: progress,
    error,
    isPending,
    isError,
    isPlaceholderData,
    refetch,
  } = useExerciseProgress(exerciseId, { from, to });

  const renderContent = () => {
    if (exerciseId === undefined) {
      return <Text c="dimmed">Pick an exercise to see your progress.</Text>;
    }

    if (isPending) {
      return (
        <Stack>
          <SimpleGrid cols={{ base: 1, xs: 3 }}>
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} height={88} />
            ))}
          </SimpleGrid>
          <Skeleton height={240} />
        </Stack>
      );
    }

    if (isError) {
      return (
        <QueryError
          title="Could not load progress"
          error={error}
          onRetry={() => refetch()}
        />
      );
    }

    if (progress.entries.length === 0) {
      return (
        <Text c="dimmed">
          No sets logged for {progress.exerciseName} in this period.
        </Text>
      );
    }

    const lastEntry = progress.entries[progress.entries.length - 1];
    const stats = [
      { label: 'Personal best', value: `${progress.personalBestKg} kg` },
      { label: 'Workouts', value: progress.totalWorkouts },
      { label: 'Last workout', value: formatDate(lastEntry.date) },
    ];
    const chartData = progress.entries.map((entry) => ({
      date: formatShortDate(entry.date),
      maxWeightKg: entry.maxWeightKg,
    }));

    return (
      <Stack
        gap="lg"
        className={shared.stale}
        data-stale={isPlaceholderData || undefined}
      >
        <SimpleGrid cols={{ base: 1, xs: 3 }}>
          {stats.map((stat) => (
            <Card key={stat.label} withBorder padding="lg">
              <Text className={classes.statLabel}>{stat.label}</Text>
              <Text className={classes.statValue}>{stat.value}</Text>
            </Card>
          ))}
        </SimpleGrid>

        <Card withBorder padding="lg">
          <Title order={2} className={shared.cardTitle} mb="md">
            Max weight per workout
          </Title>
          <LineChart
            h={240}
            data={chartData}
            dataKey="date"
            series={[
              { name: 'maxWeightKg', label: 'Max weight', color: 'yellow.8' },
            ]}
            unit=" kg"
            curveType="linear"
            gridAxis="y"
          />
        </Card>

        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Date</Table.Th>
              <Table.Th>Max weight</Table.Th>
              <Table.Th>Total reps</Table.Th>
              <Table.Th>Volume</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody className={shared.fadeInList}>
            {progress.entries.toReversed().map((entry) => (
              <Table.Tr key={entry.workoutId}>
                <Table.Td className={classes.date}>
                  <Anchor component={Link} to={ROUTES.workout(entry.workoutId)}>
                    <span className={classes.dayMonth}>
                      {formatShortDate(entry.date)}
                    </span>{' '}
                    {formatYear(entry.date)}
                  </Anchor>
                </Table.Td>
                <Table.Td>{entry.maxWeightKg} kg</Table.Td>
                <Table.Td>{entry.totalReps}</Table.Td>
                <Table.Td>{formatNumber(entry.volumeKg)} kg</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Stack>
    );
  };

  return (
    <section aria-labelledby="progress-title">
      <Title order={1} id="progress-title" mb="md">
        Progress
      </Title>

      <div className={shared.toolbar}>
        <div className={shared.filters}>
          <Select
            label="Exercise"
            placeholder={optionsLoading ? 'Loading…' : 'Search exercises'}
            data={options}
            searchable
            nothingFoundMessage="No exercises found"
            value={exerciseId ? String(exerciseId) : null}
            onChange={(value) => updateParams({ exercise: value })}
            w={240}
          />
          <DateRangeFilter
            from={from}
            to={to}
            onFromChange={(value) => updateParams({ from: value })}
            onToChange={(value) => updateParams({ to: value })}
          />
        </div>
      </div>

      {renderContent()}
    </section>
  );
};
