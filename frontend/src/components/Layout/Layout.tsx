import { Anchor, Button, Container, Group, Text } from '@mantine/core';
import { Link, Outlet } from 'react-router';
import { useAuth } from '@/auth/useAuth';

export const Layout = () => {
  const { user, status, logout } = useAuth();

  return (
    <>
      <header>
        <Group justify="space-between" p="md">
          <Anchor component={Link} to="/" fw={700}>
            GymTrack
          </Anchor>

          {user && (
            <Group>
              <Text>{user.displayName}</Text>
              <Button variant="subtle" onClick={logout}>
                Log out
              </Button>
            </Group>
          )}

          {status === 'guest' && (
            <Group>
              <Button component={Link} to="/login" variant="subtle">
                Log in
              </Button>
              <Button component={Link} to="/register">
                Register
              </Button>
            </Group>
          )}
        </Group>
      </header>
      <Container component="main">
        <Outlet />
      </Container>
      <footer>© GymTrack</footer>
    </>
  );
};
