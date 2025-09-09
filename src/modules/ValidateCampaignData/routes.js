import { useRoutes } from "react-router-dom";
import ViewFilter from "./FilterData/View";
import ViewUpload from "./UploadData/View";
import TabFlow from "../../Component/Tabs/index";
import { LuFilter, LuUpload} from "react-icons/lu";
  const tabData = [
    {
      label: "Upload Data",
      icon: <LuUpload />,
      component: ViewUpload,
    },
    {
      label: "Filter Existing Data",
      icon: <LuFilter />,
      component: ViewFilter,
    }
  ];


const RoutesArray = [
    {
        path: "/",
        element: <TabFlow tabData={tabData}/>
    },
    {
        path: "*",
        element: <>This is 404</>
    }
]

export default function MainRoutes() {
    return useRoutes(RoutesArray)
}