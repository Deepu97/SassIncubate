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
      MenuTitle: "Admin",
      item: [
        {
          icon: <TbBrandGoogleAnalytics />,
          title: "Dashboard",
          path: "/admin/dashboard",
        },
        // {
        //   icon: <MdOutlineWhatsapp />,
        //   title: "whatsapp",
        //   path: "/whatsapp",
        // },
        {
          icon: <HiOutlineTemplate />,
          title: "Task Management",
          path: "/task-Management/list",
        
        },
        {
          icon: <GrDocumentStore />,
          title: "Call for Applications",
          path: "/table/application-program",
           
        },
        {
          icon: <TiUserAddOutline />,
          title: "Program List",
          path: "/table/programs",
            

        },
        {
          icon: <GrValidate />,
          title: "Ecosystem",
          path: "/Programs",
          items: [
            {
              title: "Startups",
              path: "/ContractsLegalTemplates",
            },
             {
              title: "investors",
              path: "/Glossary",
            },
             {
              title: "Corporats mentors ",
              path: "/Reports",
            },
             {
              title: "Serviceprovider",
              path: "/News",
            },
             {
              title: "PC Team",
              path: "/Videos",
            },
            {
              title: "Partners",
              path: "/FacilitiesManagement",
            },
           
          ]

        },
        {
          icon: <PiEngine />,
          title: "Engagement",
          path: "/Events",
           items: [
            {
              title: "connections",
              path: "/table/connections",
            },
             {
              title: "mettings",
              path: "/table/meetings",
            },
             {
              title: "Introductions ",
              path: "/introductions",
            },
             {
              title: "Events",
              path: "/events/list",
            },
             {
              title: "Startup Booster kit",
              path: "/startup-booster-kit/list",
            },
            {
              title: "Community wall -> Post",
              path: "/table/comm_wall_postst",
            },
           
          ]

        },
        {
          icon: <HiOutlineDocumentReport />,
          title: "CMS",
          path: "/Jobs",
            items: [
            {
              title: "News",
              path: "/table/news",
            },
             {
              title: "Video Gallery",
              path: "/Glossary",
            },
             {
              title: "Industry Reports",
              path: "/Reports",
            },
             {
              title: "Glossary",
              path: "/News",
            },
             {
              title: "Document Templates",
              path: "/Videos",
            }
           
           
          ]
        },
        {
          icon: <IoSettingsOutline />,
          title: "Performance",
          path: "/Resources",
           items: [
            {
              title: "Growth Metrics",
              path: "/ContractsLegalTemplates",
            },
             {
              title: "Reports",
              path: "/Glossary",
            },
           
            {
              title: "Milestones",
              path: "/FacilitiesManagement",
            },
           
          ]

        },
        {
          icon: <MdAllInclusive />,
          title: "Support",
          path: "/Grievances",

          items: [
            {
              // icon: <MdAllInclusive />,
              title: "Grievances",
              path: "/master-data/header",
            },
            {
              // icon: <MdAllInclusive />,
              title: "Perform Feedbacks",
              path: "/master-data/entity",
            }
          ]
        },
         {
          icon: <GrValidate />,
          title: "Account Settings",
          path: "/AccountSettings",
            items: [
            {
              // icon: <MdAllInclusive />,
              title: "Certificates",
              path: "/master-data/header",
            },
            {
              // icon: <MdAllInclusive />,
              title: "Management",
              path: "/master-data/entity",
            },
             {
              // icon: <MdAllInclusive />,
              title: "Manage Admins",
              path: "/master-data/entity",
            },
               {
              // icon: <MdAllInclusive />,
              title: "Manage Jury",
              path: "/master-data/entity",
            } , {
              // icon: <MdAllInclusive />,
              title: "Contacts Directory",
              path: "/master-data/entity",
            },
               {
              // icon: <MdAllInclusive />,
              title: "Form Builder",
              path: "/master-data/entity",
            },
               {
              // icon: <MdAllInclusive />,
              title: "Profile Forms",
              path: "/master-data/entity",
            },
               {
              // icon: <MdAllInclusive />,
              title: "Email Templates",
              path: "/master-data/entity",
            },
               {
              // icon: <MdAllInclusive />,
              title: "Advertisement",
              path: "/master-data/entity",
            },
             {
              // icon: <MdAllInclusive />,
              title: "Master Data",
              path: "/master-data/entity",
            },
          ]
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
