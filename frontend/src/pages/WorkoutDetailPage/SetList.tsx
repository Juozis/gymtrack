import {
  ActionIcon,
  Button,
  Group,
  Skeleton,
  Table,
  Text,
  VisuallyHidden,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconPencil, IconPlus, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';
import type { ExerciseSet, WorkoutExercise } from '@/api/types';
import { ConfirmDeleteModal } from '@/components/ConfirmDeleteModal';
import { QueryError } from '@/components/QueryError';
import { useDeleteSet, useSets } from '@/hooks/useSets';
import shared from '@/styles/shared.module.css';
import { SetFormModal } from './SetFormModal';

interface SetListProps {
  workoutExercise: WorkoutExercise;
}

export const SetList = ({ workoutExercise }: SetListProps) => {
  const { workoutId, id: workoutExerciseId, exerciseName } = workoutExercise;
  const {
    data: sets,
    error,
    isPending,
    isError,
    refetch,
  } = useSets(workoutId, workoutExerciseId);
  const [formOpened, { open: openForm, close: closeForm }] = useDisclosure();
  const [editing, setEditing] = useState<ExerciseSet | null>(null);
  const [position, setPosition] = useState(0);
  const [deleteOpened, { open: openDelete, close: closeDelete }] =
    useDisclosure();
  const [deleting, setDeleting] = useState<ExerciseSet | null>(null);
  const deleteSet = useDeleteSet(workoutId, workoutExerciseId);

  const lastSet = sets?.at(-1) ?? null;
  const nextNumber = (lastSet?.setNumber ?? 0) + 1;

  const handleAdd = () => {
    setEditing(null);
    setPosition((sets?.length ?? 0) + 1);
    openForm();
  };

  const handleEdit = (set: ExerciseSet, rowPosition: number) => {
    setEditing(set);
    setPosition(rowPosition);
    openForm();
  };

  const handleDelete = (set: ExerciseSet, rowPosition: number) => {
    setDeleting(set);
    setPosition(rowPosition);
    openDelete();
  };

  const renderSets = () => {
    if (isPending) {
      return <Skeleton height={80} />;
    }

    if (isError) {
      return (
        <QueryError
          title="Could not load sets"
          error={error}
          onRetry={() => refetch()}
        />
      );
    }

    if (sets.length === 0) {
      return (
        <Text size="sm" c="dimmed">
          No sets yet.
        </Text>
      );
    }

    return (
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Set</Table.Th>
            <Table.Th>Weight</Table.Th>
            <Table.Th>Reps</Table.Th>
            <Table.Th>
              <VisuallyHidden>Actions</VisuallyHidden>
            </Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody className={shared.fadeInList}>
          {sets.map((set, index) => (
            <Table.Tr key={set.id}>
              <Table.Td>{index + 1}</Table.Td>
              <Table.Td>{set.weightKg} kg</Table.Td>
              <Table.Td>{set.reps}</Table.Td>
              <Table.Td>
                <Group gap={4} justify="flex-end" wrap="nowrap">
                  <ActionIcon
                    variant="subtle"
                    color="gray"
                    aria-label={`Edit set ${index + 1}`}
                    onClick={() => handleEdit(set, index + 1)}
                  >
                    <IconPencil size={16} aria-hidden />
                  </ActionIcon>
                  <ActionIcon
                    variant="subtle"
                    color="gray"
                    aria-label={`Delete set ${index + 1}`}
                    onClick={() => handleDelete(set, index + 1)}
                    className={shared.deleteIcon}
                  >
                    <IconTrash size={16} aria-hidden />
                  </ActionIcon>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    );
  };

  return (
    <>
      {renderSets()}

      {!isPending && !isError && (
        <Button
          variant="subtle"
          size="xs"
          mt="xs"
          leftSection={<IconPlus size={16} />}
          onClick={handleAdd}
        >
          Add set
        </Button>
      )}

      <SetFormModal
        opened={formOpened}
        onClose={closeForm}
        workoutId={workoutId}
        workoutExerciseId={workoutExerciseId}
        exerciseName={exerciseName}
        set={editing}
        position={position}
        previousSet={lastSet}
        nextNumber={nextNumber}
      />
      <ConfirmDeleteModal
        opened={deleteOpened}
        onClose={closeDelete}
        mutation={deleteSet}
        itemId={deleting?.id}
        title="Delete set"
        successTitle="Set deleted"
        successMessage={`Set ${position} of ${exerciseName}`}
      >
        Delete set {position} of <strong>{exerciseName}</strong> (
        {deleting?.weightKg} kg × {deleting?.reps})?
      </ConfirmDeleteModal>
    </>
  );
};
