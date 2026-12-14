import { Container } from '@mantine/core';
import { Outlet } from 'react-router';
import { Footer } from './Footer';
import { Header } from './Header';
import classes from './Layout.module.css';

export const Layout = () => {
  return (
    <div className={classes.root}>
      <Header />

      <Container component="main" size="lg" className={classes.main}>
        <Outlet />
      </Container>

      <Footer />
    </div>
  );
};
