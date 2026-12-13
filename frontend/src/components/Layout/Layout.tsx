import {
  Burger,
  Container,
  Drawer,
  Text,
  useMantineTheme,
} from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { Logo } from '@/components/Logo';
import classes from './Layout.module.css';
import { NavLinks } from './NavLinks';
import { UserSection } from './UserSection';

const CURRENT_YEAR = new Date().getFullYear();

export const Layout = () => {
  const theme = useMantineTheme();
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

  useEffect(() => {
    if (isDesktop) {
      closeDrawer();
    }
  }, [isDesktop, closeDrawer]);

  return (
    <div className={classes.root}>
      <header className={classes.header}>
        <Container size="lg" className={classes.headerInner}>
          <div className={classes.brand}>
            <Logo />
            <div className={classes.desktopOnly}>
              <NavLinks />
            </div>
          </div>

          <div className={classes.desktopOnly}>
            <UserSection />
          </div>

          <Burger
            opened={drawerOpened}
            onClick={toggleDrawer}
            className={classes.burger}
            aria-label="Toggle navigation"
          />
        </Container>
      </header>

      <Drawer
        opened={drawerOpened}
        onClose={closeDrawer}
        position="right"
        size={280}
        title={<Logo onClick={closeDrawer} />}
      >
        <NavLinks vertical onNavigate={closeDrawer} />
        <div className={classes.drawerUser}>
          <UserSection vertical onNavigate={closeDrawer} />
        </div>
      </Drawer>

      <Container component="main" size="lg" className={classes.main}>
        <Outlet />
      </Container>

      <footer className={classes.footer}>
        <Container size="lg">
          <Text size="sm" c="dimmed">
            © {CURRENT_YEAR} GymTrack
          </Text>
        </Container>
      </footer>
    </div>
  );
};
