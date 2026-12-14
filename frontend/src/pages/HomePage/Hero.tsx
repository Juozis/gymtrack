import { Button, Group, Text, Title } from '@mantine/core';
import { Link } from 'react-router';
import hero from '@/assets/hero.webp';
import { useAuth } from '@/auth/useAuth';
import { ROUTES } from '@/constants/routes';
import classes from './Hero.module.css';

export const Hero = () => {
  const { status } = useAuth();

  return (
    <section className={classes.hero}>
      <img
        src={hero}
        alt="Dimly lit gym with rows of training machines"
        className={classes.image}
      />

      <div className={classes.content}>
        <Title order={1} className={classes.title}>
          Track your gym workouts and see your progress
        </Title>
        <Text c="dimmed" size="lg">
          Log every workout with its exercises, sets, reps and weights. Also,
          follow how your lifts progress over time. All exercises are listed
          below.
        </Text>

        {status === 'guest' && (
          <Group>
            <Button component={Link} to={ROUTES.register} size="md">
              Create account
            </Button>
            <Button
              component={Link}
              to={ROUTES.login}
              size="md"
              variant="default"
            >
              Log in
            </Button>
          </Group>
        )}

        {status === 'authenticated' && (
          <Group>
            <Button component={Link} to={ROUTES.workouts} size="md">
              My workouts
            </Button>
            <Button
              component={Link}
              to={ROUTES.progress}
              size="md"
              variant="default"
            >
              Progress
            </Button>
          </Group>
        )}
      </div>
    </section>
  );
};
