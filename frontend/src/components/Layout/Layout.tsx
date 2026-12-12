import { Container } from '@mantine/core';
import { Outlet } from 'react-router';

export const Layout = () => {
  return (
    <>
      <header>GymTrack</header>
      <Container component="main">
        <Outlet />
      </Container>
      <footer>© GymTrack</footer>
    </>
  );
};
