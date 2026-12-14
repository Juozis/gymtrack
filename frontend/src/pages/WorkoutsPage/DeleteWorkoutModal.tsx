import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { getApiErrorMessage } from '@/api/errors';
import type { Workout } from '@/api/types';
import { useDeleteWorkout } from '@/hooks/useWorkouts';

interface DeleteWorkoutModalProps {
  opened: boolean;
  onClose: () => void;
  onDeleted: () => void;
  workout: Workout | null;
}

export const DeleteWorkoutModal = ({
  opened,
  onClose,
  onDeleted,
  workout,
}: DeleteWorkoutModalProps) => {
  const deleteMutation = useDeleteWorkout();

  const handleClose = () => {
    deleteMutation.reset();
    onClose();
  };

  const handleDelete = () => {
    if (!workout) {
      return;
    }
    deleteMutation.mutate(workout.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          title: 'Workout deleted',
          message: workout.title,
        });
        handleClose();
        onDeleted();
      },
    });
  };

  return (
    <Modal opened={opened} onClose={handleClose} title="Delete workout">
      <Stack>
        {deleteMutation.isError && (
          <Alert color="red" icon={<IconAlertCircle />}>
            {getApiErrorMessage(deleteMutation.error)}
          </Alert>
        )}

        <Text>
          Delete <strong>{workout?.title}</strong>? Its exercises and sets will
          be deleted too. This cannot be undone.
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
