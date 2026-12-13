import {
  IconClipboardList,
  IconHome,
  IconTrendingUp,
} from '@tabler/icons-react';
import { NavLink } from 'react-router';
import classes from './NavLinks.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: IconHome },
  { to: '/workouts', label: 'My workouts', icon: IconClipboardList },
  { to: '/progress', label: 'Progress', icon: IconTrendingUp },
];

interface NavLinksProps {
  vertical?: boolean;
  onNavigate?: () => void;
}

export const NavLinks = ({ vertical = false, onNavigate }: NavLinksProps) => {
  return (
    <nav
      className={vertical ? classes.vertical : classes.horizontal}
      aria-label="Main"
    >
      {NAV_LINKS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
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
