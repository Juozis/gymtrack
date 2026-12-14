import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import { getApiErrorMessage } from '@/api/errors';
import type { Exercise } from '@/api/types';
import { useDeleteExercise } from '@/hooks/useExercises';

interface DeleteExerciseModalProps {
  opened: boolean;
  onClose: () => void;
  exercise: Exercise | null;
}

export const DeleteExerciseModal = ({
  opened,
  onClose,
  exercise,
}: DeleteExerciseModalProps) => {
  const deleteMutation = useDeleteExercise();

  const handleClose = () => {
    deleteMutation.reset();
    onClose();
  };

  const handleDelete = () => {
    if (!exercise) {
      return;
    }
    deleteMutation.mutate(exercise.id, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          title: 'Exercise deleted',
          message: exercise.name,
        });
        handleClose();
      },
    });
  };

  return (
    <Modal opened={opened} onClose={handleClose} title="Delete exercise">
      <Stack>
        {deleteMutation.isError && (
          <Alert color="red" icon={<IconAlertCircle />}>
            {getApiErrorMessage(deleteMutation.error)}
          </Alert>
        )}

        <Text>
          Delete <strong>{exercise?.name}</strong>? This cannot be undone.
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
