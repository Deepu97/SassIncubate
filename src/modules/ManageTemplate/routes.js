import { useRoutes } from "react-router-dom";
import PreferenceTemplateView from './PreferenceTemplate/View.js'
import ConsentTemplateView from './ConsentTemplate/View.js'

const RoutesArray = [
    {
        path: "consent-template",
        element: <ConsentTemplateView />,
    },
    {
        path: "preference-template",
        element: <PreferenceTemplateView />,
    },
    {
        path: "*",
        element: <>This is 404</>
    }
]

export default function MainRoutes() {
    return useRoutes(RoutesArray)
}