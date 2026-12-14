import { Burger, Container, Drawer, useMantineTheme } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { useEffect } from 'react';
import { Logo } from '@/components/Logo';
import classes from './Header.module.css';
import { NavLinks } from './NavLinks';
import { UserSection } from './UserSection';

export const Header = () => {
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
    <>
      <header className={classes.header}>
        <Container size="lg" className={classes.inner}>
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
    </>
  );
};
