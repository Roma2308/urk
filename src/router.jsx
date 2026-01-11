import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./pages/Home/Home";
import Smile from "./pages/Smile/Smile";
import Fox from "./pages/Fox/Fox";



export const myRouter = createBrowserRouter([{
    path:"/",
    element:<Layout/>,
    children: [
        {
            path:"/",
            element:<Home/>,
        },
        {
            path:"/smile",
            element:<Smile/>,
        },
        {
            path:"/fox",
            element:<Fox/>,
        },
    ]
}])