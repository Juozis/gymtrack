import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { getApiErrorMessage } from '@/api/errors';
import type { WorkoutExercise } from '@/api/types';
import { useDeleteWorkoutExercise } from '@/hooks/useWorkoutExercises';

interface DeleteWorkoutExerciseModalProps {
  opened: boolean;
  onClose: () => void;
  workoutId: number;
  workoutExercise: WorkoutExercise | null;
}

export const DeleteWorkoutExerciseModal = ({
  opened,
  onClose,
  workoutId,
  workoutExercise,
}: DeleteWorkoutExerciseModalProps) => {
  const deleteMutation = useDeleteWorkoutExercise(workoutId);

  const handleClose = () => {
    deleteMutation.reset();
    onClose();
  };

  const handleDelete = () => {
    if (!workoutExercise) {
      return;
    }
    deleteMutation.mutate(workoutExercise.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          title: 'Exercise removed',
          message: workoutExercise.exerciseName,
        });
        handleClose();
      },
    });
  };

  return (
    <Modal opened={opened} onClose={handleClose} title="Remove exercise">
      <Stack>
        {deleteMutation.isError && (
          <Alert color="red" icon={<IconAlertCircle />}>
            {getApiErrorMessage(deleteMutation.error)}
          </Alert>
        )}

        <Text>
          Remove <strong>{workoutExercise?.exerciseName}</strong> from this
          workout? Its sets will be deleted too.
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
            Remove
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};
