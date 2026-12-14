import { Alert, Button, Text } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { getApiErrorMessage } from '@/api/errors';

interface QueryErrorProps {
  title: string;
  error: unknown;
  onRetry: () => void;
}

export const QueryError = ({ title, error, onRetry }: QueryErrorProps) => {
  return (
    <Alert color="red" icon={<IconAlertCircle />} title={title}>
      <Text size="sm" mb="sm">
        {getApiErrorMessage(error)}
      </Text>
      <Button size="xs" color="red" onClick={onRetry}>
        Try again
      </Button>
    </Alert>
  );
};
