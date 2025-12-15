// src/routes.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from './App'
import CallListPage from './pages/CallListPage'
import DashboardPage from './pages/DashboardPage'
import NotFoundPage from './pages/NotFoundPage'
import UploadPage from './pages/UploadPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <DashboardPage /> },         // ✅ Now root is Dashboard
      { path: 'calls', element: <CallListPage /> },
      { path: 'upload', element: <UploadPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
])

const AppRouter = () => <RouterProvider router={router} />

export default AppRouter
