import { createBrowserRouter } from "react-router";
import rootlayout from "../layout/rootlayout";
import Home from "../Pages/Home/Home";
import othersLayout from "../layout/othersLayout";
import About from "../Pages/About/About";
import authLayout from "../layout/authLayout";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import DashboardLayout from "../layout/DashboardLayout";
import DashboardHome from "../Pages/Dashboard/DashboardHome/DashboardHome";
import PrivateRoute from "../Pages/PrivateRoute/PrivateRoute";
import AddProduct from "../Pages/Dashboard/BusinessOwner/AddProduct";
import ManageProduct from "../Pages/Dashboard/BusinessOwner/ManageProduct";
import Details from "../Pages/Details/Details";
import CategoryProducts from "../Pages/CategoryProducts/CategoryProducts";
import ManageAdmin from "../Pages/Dashboard/BusinessOwner/ManageAdmin";
import AdminRoute from "../route/AdminRoute";
import Checkout from "../Pages/Checkout/Checkout";
import MyOrders from "../Pages/Dashboard/CustomerPages/MyOrders";
import ManageAllOrders from "../Pages/Dashboard/BusinessOwner/ManageAllOrders";
import Privacy from "../Pages/Extra/Privacy";
import ReturnPolicy from "../Pages/Extra/ReturnPolicy";
import ShippingDelivery from "../Pages/Extra/ShippingDelivery";
import Terms from "../Pages/Extra/Terms";
import CancelOrder from "../Pages/Extra/CancelOrder";
export const router = createBrowserRouter([

  {
    path: "/",
    Component: rootlayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch('/public/coverage.json').then(res => res.json())
      }
    ]
  },
  {
    path: '/',
    Component: othersLayout,
    children: [
      {
        path: '/about',
        element: <About></About>
      },
     
      {
        path: '/privacy',
        element: <Privacy></Privacy>
      },
      {
        path: '/return_policy',
        element: <ReturnPolicy></ReturnPolicy>
      },
      {
        path: '/terms',
        element: <Terms></Terms>
      },
      {
        path: '/cancel',
        element: <CancelOrder></CancelOrder>
      },
      {
        path: '/shipping',
        element: <ShippingDelivery></ShippingDelivery>
      },

      {
        path: '/details/:id',
        element: <Details></Details>
      },
      {
        path: "/category/:category",
        element: <CategoryProducts />
      },
      {
        path: '/checkout',
        element: <PrivateRoute><Checkout></Checkout></PrivateRoute>
      },
      

    ]
  },
  {
    path: '/',
    Component: authLayout,
    children: [
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      }
    ]
  },
  {
    path: 'dashboard',
    element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
    children: [
      {
        index: true,

        Component: DashboardHome,
      },
      {
        path: 'add_product',
        element: <AdminRoute><AddProduct></AddProduct></AdminRoute>

      },
      {
        path: 'manage_product',
        element: <AdminRoute><ManageProduct></ManageProduct></AdminRoute>
      },
      {
        path: 'manage_admin',
        element: <AdminRoute><ManageAdmin></ManageAdmin></AdminRoute>
      },
      {
        path: 'manage_all_orders',
        element: <AdminRoute><ManageAllOrders></ManageAllOrders></AdminRoute>
      },
      {
        path: 'my_orders',
        Component: MyOrders
      },
    ]
  },
]);

