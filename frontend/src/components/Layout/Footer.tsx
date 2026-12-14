import { Container, Text, UnstyledButton } from '@mantine/core';
import { IconArrowUp, IconBrandGithub } from '@tabler/icons-react';
import classes from './Footer.module.css';

const CURRENT_YEAR = new Date().getFullYear();
const REPOSITORY_URL = 'https://github.com/Juozis/gymtrack';

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export const Footer = () => {
  return (
    <footer className={classes.footer}>
      <Container size="lg">
        <div className={classes.top}>
          <div>
            <Text className={classes.brand}>GymTrack</Text>
            <Text size="sm" c="dimmed">
              Log your workouts. Watch your lifts grow.
            </Text>
          </div>

          <nav className={classes.links} aria-label="Footer">
            <a
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer"
              className={classes.link}
            >
              <IconBrandGithub size={16} aria-hidden />
              Source code
            </a>
            <UnstyledButton onClick={scrollToTop} className={classes.link}>
              <IconArrowUp size={16} aria-hidden />
              Back to top
            </UnstyledButton>
          </nav>
        </div>

        <Text size="sm" c="dimmed" className={classes.bottom}>
          © {CURRENT_YEAR} GymTrack
        </Text>
      </Container>
    </footer>
  );
};
