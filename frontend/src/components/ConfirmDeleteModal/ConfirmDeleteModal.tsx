import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle } from '@tabler/icons-react';
import type { UseMutationResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { getApiErrorMessage } from '@/api/errors';

interface ConfirmDeleteModalProps {
  opened: boolean;
  onClose: () => void;
  onDeleted?: () => void;
  mutation: UseMutationResult<void, Error, number>;
  itemId: number | undefined;
  title: string;
  confirmLabel?: string;
  successTitle: string;
  successMessage: string;
  children: ReactNode;
}

export const ConfirmDeleteModal = ({
  opened,
  onClose,
  onDeleted,
  mutation,
  itemId,
  title,
  confirmLabel = 'Delete',
  successTitle,
  successMessage,
  children,
}: ConfirmDeleteModalProps) => {
  const handleClose = () => {
    mutation.reset();
    onClose();
  };

  const handleConfirm = () => {
    if (itemId === undefined) {
      return;
    }
    mutation.mutate(itemId, {
      onSuccess: () => {
        notifications.show({
          color: 'green',
          title: successTitle,
          message: successMessage,
        });
        handleClose();
        onDeleted?.();
      },
    });
  };

  return (
    <Modal opened={opened} onClose={handleClose} title={title}>
      <Stack>
        {mutation.isError && (
          <Alert color="red" icon={<IconAlertCircle />}>
            {getApiErrorMessage(mutation.error)}
          </Alert>
        )}

        <Text>{children}</Text>

        <Group justify="flex-end">
          <Button variant="default" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            color="red"
            loading={mutation.isPending}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};
