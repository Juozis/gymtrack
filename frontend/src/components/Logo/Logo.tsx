import { ThemeIcon } from '@mantine/core';
import { IconBarbell } from '@tabler/icons-react';
import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';
import classes from './Logo.module.css';

interface LogoProps {
  onClick?: () => void;
}

export const Logo = ({ onClick }: LogoProps) => {
  return (
    <Link to={ROUTES.home} className={classes.logo} onClick={onClick}>
      <ThemeIcon size="lg" aria-hidden>
        <IconBarbell size={22} stroke={2} />
      </ThemeIcon>
      <span className={classes.text}>
        Gym<span className={classes.accent}>Track</span>
      </span>
    </Link>
  );
};
