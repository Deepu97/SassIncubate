import React from "react";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { FaRegUser } from "react-icons/fa6";
import { HiOutlineTemplate, HiOutlineDocumentReport } from "react-icons/hi";
import { GrDocumentStore } from "react-icons/gr";
import { TiUserAddOutline } from "react-icons/ti";
import { GrValidate } from "react-icons/gr";
import { PiEngine } from "react-icons/pi";
import { IoSettingsOutline } from "react-icons/io5";
import { MdAllInclusive } from "react-icons/md";

const SideMenuJson = {

  menus: [
    {
      MenuTitle: "Dashboards",
      item: [
        {
          icon: <TbBrandGoogleAnalytics />,
          title: "Dashboard",
          path: "/dashboard",
        },
        // {
        //   icon: <MdOutlineWhatsapp />,
        //   title: "whatsapp",
        //   path: "/whatsapp",
        // },
        {
          icon: <HiOutlineTemplate />,
          title: "Connect",
          path: "/Connect",
          items: [
            {
              title: "Startups",
              path: "/Startups",
            },
             {
              title: "Investors",
              path: "/investor",
            },
            {
              title: "Mentors",
              path: "/mentors",
            },
             {
              title: "Partners",
              path: "/partners",
            }
            // {
            //   title: "Preference Template",
            //   path: "/manage-template/preference-template",
            // }
          ]
        },
        {
          icon: <GrDocumentStore />,
          title: "Community Wall",
          path: "/CommunityWall",
           
        },
        {
          icon: <TiUserAddOutline />,
          title: "My Actions",
          path: "/MyActions",
            items: [
            {
              title: "My Meetings",
              path: "/MyMeetings",
            },
             {
              title: "My Connections",
              path: "/MyConnections",
            },
             {
              title: "Milestones",
              path: "/Milestones",
            },
             {
              title: "Growth Metrics",
              path: "/GrowthMetrics",
            },
             
            //  {
            //   title: "My Facility Booking",
            //   path: "/MyFacilityBooking",
            // },
           
          ]

        },
        {
          icon: <GrValidate />,
          title: "Programs",
          path: "/Programs",
        },
        {
          icon: <PiEngine />,
          title: "Events",
          path: "/Events",
        },
        // {
        //   icon: <HiOutlineDocumentReport />,
        //   title: "Jobs",
        //   path: "/Jobs",
        // },
        {
          icon: <IoSettingsOutline />,
          title: "Resources",
          path: "/Resources",
           items: [
            {
              title: "Contracts & Legal Templates",
              path: "/ContractsLegalTemplates",
            },
             {
              title: "Glossary",
              path: "/Glossary",
            },
             {
              title: "Reports",
              path: "/Reports",
            },
             {
              title: "News",
              path: "/News",
            },
             {
              title: "Videos",
              path: "/Videos",
            },
            {
              title: "Short Video",
              path: "/shortVideo",
            },
            {
              title:"linkedinPost",
              path:"/linkedinPost"
            },
            {
              title:"Test",
              path:"/test"
            },
            {
              title: "Facilities Management",
              path: "/FacilitiesManagement",
            },
           
          ]

        },
        {
          icon: <MdAllInclusive />,
          title: "Grievances",
          path: "/grievances",
          // items: [
          //   {
          //     // icon: <MdAllInclusive />,
          //     title: "Header",
          //     path: "/master-data/header",
          //   },
          //   {
          //     // icon: <MdAllInclusive />,
          //     title: "Entity",
          //     path: "/master-data/entity",
          //   }
          // ]
        },
         {
          icon: <GrValidate />,
          title: "Account Settings",
          path: "/AccountSettings",
        },
      ]
    },
    // {
    //   MenuTitle: "Administrator",
    //   item: [
    //     {
    //       icon: <FaRegUser />,
    //       title: "User",
    //       path: "/user",
    //       items: [
    //         {
    //           title: "List",
    //           path: "/user/list",
    //         },
    //         {
    //           title: "View",
    //           path: "/user/view",
    //         },
    //       ]
    //     }
    //   ]
    // }
  ]
};


export {
  SideMenuJson
}
