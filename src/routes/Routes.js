import { useRoutes } from "react-router-dom";
import Enterprise from "../modules/Enterprise/View.js";
import TemplateRoutes from "../modules/ManageTemplate/routes.js";
import ChangePassword from "../pages/PasswordChange/index.js";
import Profile from "../pages/Profile.js";
import Home from "../pages/Home.js";
import ConsentStore from "../modules/ConsentStore";
import ConsentEngine from "../modules/ConsentEngine";
import CustomerDataStore from "../modules/CustomerDataStore/View.js";
import ValidateDataRoutes from "../modules/ValidateCampaignData/routes.js";
import MasterDataRoutes from "../modules/MasterData/routes.js";
import CommunnityWall from "../modules/CommunityWall";
import Startups from '../modules/Connects/Startups';
import Investors from "../modules/Connects/investor/Investor.js";
import Mentors from '../modules/Connects/Mentors/Mentors.js'
import Partners from "../modules/Connects/Patners/Partners.js";
import ConnectionsDashboard from '../modules/Myconnection';
import MilestonesDashboard from "../modules/Milestones";
import  ProgramsPage from '../modules/Programs';
import ProgramDetails from '../modules/Programs/ProgramDetails.js';
import EventsCalendar from '../modules/Events';
import JobBoard from '../modules/Jobs';
import ContractsPage from '../modules/Contracts';
import GlossaryPage from '../modules/Glossary';
import ReportsPage from '../modules/Reports';
import  NewsFeed from '../modules/News';
import VideosPage from '../modules/Videos';
import FacilitiesPage from '../modules/FacilitiesManagement';
import ProfileEditPage from '../modules/AccountSettings';
import MeetingCalendar from '../modules/MyMetting/View.js';
import Dashboard from '../modules/Deshboard/index1.js';
import Receiver from '../modules/Connects/Startups/Startup.js';
import GrowthMatrics from '../modules/GrowthMatrics/GrowthMatrics.js';
import Grievances from '../modules/Grievances/View.js';
import ShortVideo from "../modules/Shortvideo/Clip.js";
import LinkedinPosts from "../modules/LinkedinPosts/Linkedin.js";
import Test from '../modules/Test/View.js';
import ImageUpload from "../AI/PhotoUpload.js";
const MoudleRoutesArray = [
   {
    path: "imageupload",
    element: <ImageUpload/>,
  },
  
  {
    path: "/",
    element: <Dashboard/>,
  },
  {
    path: "dashboard",
    element: <Dashboard/>,
  },
   {
    path: "receiver",
    element: <Receiver/>,
  },
  {
    path: "CommunityWall",
    element: <CommunnityWall/>,
  },
  {
    path: "startups",
    element: <Startups/>,
  },
   {
    path: "/investor",
    element: <Investors/>,
  },
   {
    path: "/mentors",
    element: <Mentors/>,
  },
   {
    path: "/partners",
    element: <Partners/>,
  },
   {
    path: "MyMeetings",
    element: <MeetingCalendar/>
  },
  {
    path: "MyConnections",
    element: <ConnectionsDashboard/>
  },
  {
    path: "Milestones",
    element: <MilestonesDashboard/>
  },
   {
    path: "GrowthMetrics",
    element: <GrowthMatrics/>
  },
  {
    path: "Programs",
    element: <ProgramsPage/>
  },
   {
   path:"/programs/:id",
    element:<ProgramDetails />
  },
  {
    path: "Events",
    element: <EventsCalendar/>,
  },
  {
    path: "Jobs",
    element: <JobBoard />,
  },
  {
    path: "ContractsLegalTemplates",
    element: <ContractsPage/>,
  },
    {
    path: "Glossary",
    element: <GlossaryPage/>,
  },
    {
    path: "Reports",
    element: <ReportsPage/>,
  },
     {
    path: "News",
    element: <NewsFeed/>,
  },
   {
    path: "Videos",
    element: <VideosPage/>,
  },
   {
    path: "FacilitiesManagement",
    element: <FacilitiesPage/>,
  },
  {
    path:"Grievances",
    element: <Grievances/>
  },
   {
    path: "AccountSettings",
    element: <ProfileEditPage/>,
  },
  {
    path: "admin",
    element: <ProfileEditPage/>,
  },
  {
    path:"shortVideo",
    element:<ShortVideo/>
  },
   {
    path:"linkedinPost",
    element:<LinkedinPosts/>
  },
  {
    path:"test",
    element:<Test/>
  },
  {
    path: "*",
    element: <>404 URL Not Found</>,
  },
];

export default function MoudleRoutes() {
  return useRoutes(MoudleRoutesArray);
}
