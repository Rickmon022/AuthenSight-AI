import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { AuthLayout, History, Unsigned } from './Components/index.js'
import Profiles from './pages/About/Profiles.jsx'


import Signup from './pages/Signup';
import Login from "./pages/Login.jsx"
import Query from './Components/Query.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {
            path: "/",
            element: <Home />,
        },
        {
            path: "/login",
            element: (
                <AuthLayout authentication={false}>
                    <Login />
                </AuthLayout>
            ),
        },
        {
            path: "/about",
            element: (
                    <Profiles />
            ),
        },
        {
            path: "/signup",
            element: (
                <AuthLayout authentication={false}>
                    <Signup />
                </AuthLayout>
            ),
        },
        {
            path: "/history",
            element: (
                <AuthLayout authentication={true}>
                    <History />
                </AuthLayout>
            ),
        },
        {
            path: "/query/:_id",
            element: (
                <Query />
            )
        },
        {
            path: "/unsignedQuery",
            element: (
                <Unsigned />
            )
        }
    ],
},
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
    <RouterProvider router={router}/>
    </Provider>
  </React.StrictMode>,
)
