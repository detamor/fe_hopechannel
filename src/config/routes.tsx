import { RouteObject } from 'react-router-dom';
import LandingPage from '../pages/index';
import LoginPage from '../pages/auth/login';
import RegisterPage from '../pages/auth/register';
import OtpPage from '../pages/auth/otp';
import ProfileRegisterPage from '../pages/auth/profile';
import DashboardPage from '../pages/dashboard';
import NotFoundPage from '../pages/404';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/auth/login',
    element: <LoginPage />,
  },
  {
    path: '/auth/register',
    element: <RegisterPage />,
  },
  {
    path: '/auth/otp',
    element: <OtpPage />,
  },
  {
    path: '/auth/profile',
    element: <ProfileRegisterPage />,
  },
  {
    path: '/dashboard',
    element: <DashboardPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,  // 404 fallback
  },
];

export default routes;
