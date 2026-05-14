import React, { lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
const Login = lazy(() => import('../pages/auth/login'));
const LoginCms = lazy(() => import('../pages/auth/login-cms'));
const VerifyEmail = lazy(() => import('../pages/auth/verify-email'));
const AcceptInvitation = lazy(() => import('../pages/auth/accept-invitation'));
const ForgetPassword = lazy(() => import('../pages/auth/forget-password'));
const ResetPassword = lazy(() => import('../pages/auth/reset-password'));
const SetNewPassword = lazy(() => import('../pages/auth/set-new-password'));
const LoginWithToken = lazy(() => import('../pages/auth/login-with-token'));
const LogoutWithToken = lazy(() => import('../pages/auth/logout-with-token'));
const ClientSignup = lazy(() => import('../pages/auth/client-signup'));
const LoginWithGoogle = lazy(() => import('../pages/auth/login-with-google'));
const DemoAccountLogin = lazy(() => import('../pages/auth/demo-account-login'));

const PublicRoutes = () => {
  const payment_info = localStorage.getItem('payment_info');
  return (
    <Routes>
      {/* <Route path='/' element={<Login />} /> */}
      <Route path='/cms/login' element={<LoginCms />} />
      {!payment_info && <Route path='/login' element={<Login />} />}
      {/* <Route path='/signup' element={<Signup />} /> */}
      <Route path='/forget-password' element={<ForgetPassword />} />
      <Route path='/verification-email/:token' element={<VerifyEmail />} />
      <Route path='/accept-invitation/:email' element={<AcceptInvitation />} />
      <Route path='/reset-password/:token/:email' element={<ResetPassword />} />
      {/* <Route path='/set-new-password/:id' element={<SetNewPassword />} /> */}
      <Route path='/set-new-password' element={<SetNewPassword />} />
      <Route path='/user/:token/:userRoles/:userPermissions' element={<LoginWithToken />} />
      <Route path='/user-logout/:token' element={<LogoutWithToken />} />
      <Route path='/client-signup' element={<ClientSignup />} />
      <Route path='/login-google' element={<LoginWithGoogle />} />
      <Route path='/demo-login' element={<DemoAccountLogin />} />
      {!payment_info && <Route path='*' element={<Navigate to="/login" />} />}
    </Routes>
  );
}

export default PublicRoutes;
