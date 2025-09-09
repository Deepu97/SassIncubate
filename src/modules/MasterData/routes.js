import { useRoutes } from "react-router-dom";
import Header from "./Header/View";
import Entity from "./Entity/View";


const RoutesArray = [
    {
        path: "/header",
        element: <Header/>
    },
    {
        path: "/entity",
        element: <Entity/>
    },
    {
        path: "*",
        element: <>This is 404</>
    }
]

export default function MainRoutes() {
    return useRoutes(RoutesArray)
}