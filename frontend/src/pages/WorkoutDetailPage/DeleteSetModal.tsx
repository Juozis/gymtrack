import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { getApiErrorMessage } from '@/api/errors';
import type { ExerciseSet } from '@/api/types';
import { useDeleteSet } from '@/hooks/useSets';

interface DeleteSetModalProps {
  opened: boolean;
  onClose: () => void;
  workoutId: number;
  workoutExerciseId: number;
  exerciseName: string;
  set: ExerciseSet | null;
  position: number;
}

export const DeleteSetModal = ({
  opened,
  onClose,
  workoutId,
  workoutExerciseId,
  exerciseName,
  set,
  position,
}: DeleteSetModalProps) => {
  const deleteMutation = useDeleteSet(workoutId, workoutExerciseId);

  const handleClose = () => {
    deleteMutation.reset();
    onClose();
  };

  const handleDelete = () => {
    if (!set) {
      return;
    }
    deleteMutation.mutate(set.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          title: 'Set deleted',
          message: `Set ${position} of ${exerciseName}`,
        });
        handleClose();
      },
    });
  };

  return (
    <Modal opened={opened} onClose={handleClose} title="Delete set">
      <Stack>
        {deleteMutation.isError && (
          <Alert color="red" icon={<IconAlertCircle />}>
            {getApiErrorMessage(deleteMutation.error)}
          </Alert>
        )}

        <Text>
          Delete set {position} of <strong>{exerciseName}</strong> (
          {set?.weightKg} kg × {set?.reps})?
        </Text>

        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            color="red"
            loading={deleteMutation.isPending}
            onClick={handleDelete}
          >
            Delete
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};
