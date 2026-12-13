import { ThemeIcon } from '@mantine/core';
import { IconBarbell } from '@tabler/icons-react';
import { Link } from 'react-router';
import classes from './Logo.module.css';

interface LogoProps {
  onClick?: () => void;
}

export const Logo = ({ onClick }: LogoProps) => {
  return (
    <Link to="/" className={classes.logo} onClick={onClick}>
      <ThemeIcon size="lg" radius="md" aria-hidden>
        <IconBarbell size={22} stroke={2} />
      </ThemeIcon>
      <span className={classes.text}>
        Gym<span className={classes.accent}>Track</span>
      </span>
    </Link>
  );
};
