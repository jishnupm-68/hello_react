import React,{lazy, Suspense, useState, useContext} from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import Error from  './components/Error';
import RestMenu from './components/RestMenu';
import {  createBrowserRouter, RouterProvider, Outlet} from 'react-router';
import Shimmer from './components/Shimmer';
import UserContext from './utils/UserContext';
import {Provider} from "react-redux";
import appStore from './utils/appStore';
import Cart from './components/Cart';
// import Grocery from './components/Grocery';

/**
 * header
 * --logo
 * -- nav items -home, about, contact
 * body 
 * -- search bar
 * -- resturant container=> card(name, image, address)
 * footer
 * --copy right
 * --links
 * 
 * 
 */
const Grocery = lazy(()=>import('./components/Grocery'));
// const {loggedIn} = useContext(UserContext);


const root = ReactDOM.createRoot(document.getElementById('root'));
const AppLayout = () => {
const {loggedIn} = useContext(UserContext);
const [userName, setUserName] = useState(loggedIn);
    return(
        <Provider store={appStore}>
            <UserContext.Provider value={{loggedIn:userName, setUserName }}  >
            
        <div className = "app">
            <Header />
            <Outlet />
            <Footer />
        </div>
        </UserContext.Provider>
        </Provider>
    )
}

const appRouter =   createBrowserRouter
([
    {
    path: "/",
    element: <AppLayout />,
    children:[
        {
            path:"/",
            element:<Body />
        },
        {
        path:"/about",
        element: <About />,
    },
    {
        path: "/contact",
        element: <Contact />,
    
    },{
        path:"/resturants/:resId",
        element:<RestMenu />
    },
    {
        path:'/grocery',
        element:<Suspense fallback={<Shimmer />}><Grocery /></Suspense>
    },
    {
        path:"/cart",
        element: <Cart />
    }
],
    errorElement: <Error />
    },
    
]);

root.render(<RouterProvider router={appRouter} />);