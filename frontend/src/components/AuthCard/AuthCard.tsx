import { Card, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './AuthCard.module.css';

interface AuthCardProps {
  title: string;
  footer: ReactNode;
  children: ReactNode;
}

export const AuthCard = ({ title, footer, children }: AuthCardProps) => {
  return (
    <Card withBorder padding="xl" className={classes.card}>
      <Title order={2} className={classes.title}>
        {title}
      </Title>
      {children}
      <Text size="sm" c="dimmed" className={classes.footer}>
        {footer}
      </Text>
    </Card>
  );
};
