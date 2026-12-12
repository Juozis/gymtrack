import { Anchor, Text, Title } from '@mantine/core';
import { Link } from 'react-router';

export const NotFoundPage = () => {
  return (
    <>
      <Title>Page not found</Title>
      <Text>
        <Anchor component={Link} to="/">
          Back to home
        </Anchor>
      </Text>
    </>
  );
};
