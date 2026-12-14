import {
  IconClipboardList,
  IconHome,
  IconTrendingUp,
} from '@tabler/icons-react';
import { NavLink } from 'react-router';
import { useAuth } from '@/auth/useAuth';
import { ROUTES } from '@/constants/routes';
import classes from './NavLinks.module.css';

const NAV_LINKS = [
  { to: ROUTES.home, label: 'Home', icon: IconHome, requiresAuth: false },
  {
    to: ROUTES.workouts,
    label: 'My workouts',
    icon: IconClipboardList,
    requiresAuth: true,
  },
  {
    to: ROUTES.progress,
    label: 'Progress',
    icon: IconTrendingUp,
    requiresAuth: true,
  },
];

interface NavLinksProps {
  vertical?: boolean;
  onNavigate?: () => void;
}

export const NavLinks = ({ vertical = false, onNavigate }: NavLinksProps) => {
  const { status } = useAuth();
  const links = NAV_LINKS.filter(
    (link) => !link.requiresAuth || status === 'authenticated',
  );

  return (
    <nav
      className={vertical ? classes.vertical : classes.horizontal}
      aria-label="Main"
    >
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === ROUTES.home}
          className={classes.link}
          onClick={onNavigate}
        >
          <Icon size={18} stroke={1.8} aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  );
};
