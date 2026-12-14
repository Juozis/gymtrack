import {
  Button,
  Group,
  Pagination,
  Skeleton,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useDisclosure } from '@mantine/hooks';
import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import type { Workout } from '@/api/types';
import { DeleteWorkoutModal } from '@/components/DeleteWorkoutModal';
import { QueryError } from '@/components/QueryError';
import { WorkoutFormModal } from '@/components/WorkoutFormModal';
import { useWorkouts } from '@/hooks/useWorkouts';
import shared from '@/styles/shared.module.css';
import { DATE_FORMAT } from '@/utils/date';
import { WorkoutCard } from './WorkoutCard';

const PAGE_SIZE = 10;

const FILTER_CLASS_NAMES = {
  root: shared.filter,
  label: shared.filterLabel,
  wrapper: shared.filterInput,
};

const parseDate = (value: string | null) =>
  value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;

const parsePage = (value: string | null) => {
  const page = Number(value);
  return Number.isInteger(page) && page > 1 ? page : 1;
};

export const WorkoutsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const from = parseDate(searchParams.get('from'));
  const to = parseDate(searchParams.get('to'));
  const page = parsePage(searchParams.get('page'));
  const hasFilter = Boolean(from || to);

  const { data, error, isPending, isError, isPlaceholderData, refetch } =
    useWorkouts({ from, to, page, pageSize: PAGE_SIZE });
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure();
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure();
  const [deletingWorkout, setDeletingWorkout] = useState<Workout | null>(null);

  const updateParams = (changes: Record<string, string | null>) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        for (const [key, value] of Object.entries(changes)) {
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
        }
        return next;
      },
      { replace: true },
    );
  };

  const handleCreate = () => {
    setEditingWorkout(null);
    openForm();
  };

  const handleEdit = (workout: Workout) => {
    setEditingWorkout(workout);
    openForm();
  };

  const handleDelete = (workout: Workout) => {
    setDeletingWorkout(workout);
    openDelete();
  };

  const handleDeleted = () => {
    if (page > 1 && data?.items.length === 1) {
      updateParams({ page: page > 2 ? String(page - 1) : null });
    }
  };

  const renderContent = () => {
    if (isPending) {
      return (
        <Stack>
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} height={110} />
          ))}
        </Stack>
      );
    }

    if (isError) {
      return (
        <QueryError
          title="Could not load workouts"
          error={error}
          onRetry={() => refetch()}
        />
      );
    }

    if (data.items.length === 0) {
      return hasFilter ? (
        <Text c="dimmed">No workouts in this date range.</Text>
      ) : (
        <Text c="dimmed">
          No workouts yet. Create your first one with the New workout button.
        </Text>
      );
    }

    return (
      <>
        <Stack
          className={shared.stale}
          data-stale={isPlaceholderData || undefined}
        >
          {data.items.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </Stack>

        {data.totalPages > 1 && (
          <Group justify="center" mt="xl">
            <Pagination
              total={data.totalPages}
              value={page}
              onChange={(value) =>
                updateParams({ page: value > 1 ? String(value) : null })
              }
            />
          </Group>
        )}
      </>
    );
  };

  return (
    <section aria-labelledby="workouts-title">
      <Title order={1} id="workouts-title" mb="md">
        My workouts
      </Title>

      <div className={shared.toolbar}>
        <Group gap="md">
          <DatePickerInput
            label="From"
            placeholder="Any date"
            valueFormat={DATE_FORMAT}
            value={from ?? null}
            maxDate={to}
            onChange={(value) => updateParams({ from: value, page: null })}
            clearable
            classNames={FILTER_CLASS_NAMES}
          />
          <DatePickerInput
            label="To"
            placeholder="Any date"
            valueFormat={DATE_FORMAT}
            value={to ?? null}
            minDate={from}
            onChange={(value) => updateParams({ to: value, page: null })}
            clearable
            classNames={FILTER_CLASS_NAMES}
          />
        </Group>

        <Button leftSection={<IconPlus size={18} />} onClick={handleCreate}>
          New workout
        </Button>
      </div>

      {renderContent()}

      <WorkoutFormModal
        opened={formOpened}
        onClose={closeForm}
        workout={editingWorkout}
      />
      <DeleteWorkoutModal
        opened={deleteOpened}
        onClose={closeDelete}
        onDeleted={handleDeleted}
        workout={deletingWorkout}
      />
    </section>
  );
};
