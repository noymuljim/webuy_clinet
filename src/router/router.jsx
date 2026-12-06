import { createBrowserRouter } from "react-router";
import rootlayout from "../layout/rootlayout";
import Home from "../Pages/Home/Home";
import othersLayout from "../layout/othersLayout";
import About from "../Pages/About/About";
import FAQ from "../Pages/FAQ/FAQ";

export const router = createBrowserRouter([
  {
    path: "/",
   Component: rootlayout,
   children:[
    {
        index:true,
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
        path: '/faq',
        element: <FAQ></FAQ>
      },
    ]
  },
]);