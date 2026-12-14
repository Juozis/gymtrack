import { Badge, Button, Flex, Text } from '@mantine/core';
import { IconLogin, IconLogout, IconUserPlus } from '@tabler/icons-react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '@/auth/useAuth';

interface UserSectionProps {
  vertical?: boolean;
  onNavigate?: () => void;
}

export const UserSection = ({
  vertical = false,
  onNavigate,
}: UserSectionProps) => {
  const { user, status, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    onNavigate?.();
    navigate('/');
    void logout();
  };

  if (user) {
    return (
      <Flex
        direction={vertical ? 'column' : 'row'}
        align={vertical ? 'stretch' : 'center'}
        gap="sm"
      >
        <Flex align="center" gap="xs">
          <Text size="sm" truncate maw={180}>
            Hi, {user.displayName}
          </Text>
          {user.role === 'Admin' && <Badge>{user.role}</Badge>}
        </Flex>
        <Button
          variant="subtle"
          color="gray"
          leftSection={<IconLogout size={18} />}
          onClick={handleLogout}
        >
          Log out
        </Button>
      </Flex>
    );
  }

  if (status === 'guest') {
    return (
      <Flex
        direction={vertical ? 'column' : 'row'}
        align={vertical ? 'stretch' : 'center'}
        gap="xs"
      >
        <Button
          component={Link}
          to="/login"
          variant="subtle"
          color="gray"
          leftSection={<IconLogin size={18} />}
          onClick={onNavigate}
        >
          Log in
        </Button>
        <Button
          component={Link}
          to="/register"
          leftSection={<IconUserPlus size={18} />}
          onClick={onNavigate}
        >
          Register
        </Button>
      </Flex>
    );
  }

  return null;
};
