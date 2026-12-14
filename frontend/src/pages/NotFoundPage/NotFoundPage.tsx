import { Anchor, Text, Title } from '@mantine/core';
import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';

export const NotFoundPage = () => {
  return (
    <>
      <Title>Page not found</Title>
      <Text>
        <Anchor component={Link} to={ROUTES.home}>
          Back to home
        </Anchor>
      </Text>
    </>
  );
};
