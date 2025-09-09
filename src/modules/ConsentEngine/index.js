// import React , { useState } from "react";
// import { Box, Typography} from "@mui/material";
// import Dashboard from "../../Component/Flow/DashBoard";
// import DashboardCard from '../../Component/Flow/Components/card';
// import TimeRangeSelector from '../../Component/Flow/Components/selectDays';

// const cardConfigs = [
//     {
//         "title": "Total Consent",
//         "value": "18,765",
//         "change": "+2.6% last 7 days",
//         "icon": "arrow_upward"
//     },
//     {
//         "title": "Active Consent",
//         "value": "1,234",
//         "change": "-1.4% last 7 days",
//         "icon": "arrow_downward"
//     },
//     {
//         "title": "Pending Consent",
//         "value": "567",
//         "change": "+5.3% last 7 days",
//         "icon": "arrow_upward"
//     },
//     {
//         "title": "Rejected Consent",
//         "value": "50%",
//         "change": "+5.3% last 7 days",
//         "icon": "arrow_upward"
//     }
// ];

// const summaryConfigs = [
//     {
//         "title": "Acquired Consents",
//         "value": "18,765",
//         "change": "+2.6% last 7 days",
//         "icon": "arrow_upward"
//     },
//     {
//         "title": "Expired Consents",
//         "value": "1,234",
//         "change": "-1.4% last 7 days",
//         "icon": "arrow_downward"
//     },
//     {
//         "title": "Renewed Consents",
//         "value": "567",
//         "change": "+5.3% last 7 days",
//         "icon": "arrow_upward"
//     },
//     {
//         "title": "Expiring Soon",
//         "value": "50%",
//         "change": "+5.3% last 7 days",
//         "icon": "arrow_upward"
//     }
// ];

// const EngineStatusWithTimeRange = () => {
//     return (
//       <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
//         <Typography variant="h6" >
//           Engine Status: <b style={{color:"green"}}>On</b>
//         </Typography>
//         <TimeRangeSelector />
//       </Box>
//     );
//   };


// const layout = {
//     title: 'Consent Engine Analytics',
//     rows: [
//         {
//             columns: [
//                 {
//                     size: 12,
//                     heading:"",
//                     content: <EngineStatusWithTimeRange onChange={handleDayChange}/>
//                 }
//             ]
//         },
//         {
//             columns: [
//                 {
//                     size: 12,
//                     heading:"",
//                     content: <DashboardCard cardConfigs={cardConfigs} />
//                 }
//             ]
//         },
//         {
//             columns: [
//                 {
//                     size: 12,
//                     heading:"",
//                     content: <DashboardCard cardConfigs={summaryConfigs} />
//                 }
//             ]
//         }
//     ]
// };


// function Create() {

//     return (
//         <>
//             <Dashboard configs={layout} />
//         </>
//     )
// }

// export default Create;

import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import Dashboard from "../../Component/Flow/DashBoard";
import DashboardCard from "../../Component/Flow/Components/card";
import TimeRangeSelector from "../../Component/Flow/Components/selectDays";

const initialCardConfigs = [
    {
        title: "Total Consent",
        value: "18,765",
        change: "+2.6% last 7 days",
        icon: "arrow_upward"
    },
    {
        title: "Active Consent",
        value: "1,234",
        change: "-1.4% last 7 days",
        icon: "arrow_downward"
    },
    {
        title: "Pending Consent",
        value: "567",
        change: "+5.3% last 7 days",
        icon: "arrow_upward"
    },
    {
        title: "Rejected Consent",
        value: "50%",
        change: "+5.3% last 7 days",
        icon: "arrow_upward"
    }
];

const initialSummaryConfigs = [
    {
        title: "Acquired Consents",
        value: "18,765",
        change: "+2.6% last 7 days",
        icon: "arrow_upward"
    },
    {
        title: "Expired Consents",
        value: "1,234",
        change: "-1.4% last 7 days",
        icon: "arrow_downward"
    },
    {
        title: "Renewed Consents",
        value: "567",
        change: "+5.3% last 7 days",
        icon: "arrow_upward"
    },
    {
        title: "Expiring Soon",
        value: "50%",
        change: "+5.3% last 7 days",
        icon: "arrow_upward"
    }
];

const EngineStatusWithTimeRange = ({ onChange }) => {
    return (
        <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
            <Typography variant="h6">
                Engine Status: <b style={{ color: "green" }}>On</b>
            </Typography>
            <TimeRangeSelector onChange={onChange} />
        </Box>
    );
};

function Create() {
    const [selectedTimeRange, setSelectedTimeRange] = useState("last 7 days");
    const timeRangeMapping = {
        "7d": "last 7 days",
        "30d": "last 30 days",
        "90d": "last 90 days",
        "6m": "last 6 months"
    };

    const handleDayChange = (days) => {
        const newTimeRange = timeRangeMapping[days] || "last 7 days";
        setSelectedTimeRange(newTimeRange);
    };

    const updateCardConfigs = (configs) =>
        configs.map((card) => ({
            ...card,
            change: card.change.replace(/last \d+ days|last \d+ months/, selectedTimeRange)
        }));

    const layout = {
        title: "Consent Engine Analytics",
        rows: [
            {
                columns: [
                    {
                        size: 12,
                        heading: "",
                        content: <EngineStatusWithTimeRange onChange={handleDayChange} />
                    }
                ]
            },
            {
                columns: [
                    {
                        size: 12,
                        heading: "",
                        content: <DashboardCard cardConfigs={updateCardConfigs(initialCardConfigs)} />
                    }
                ]
            },
            {
                columns: [
                    {
                        size: 12,
                        heading: "",
                        content: <DashboardCard cardConfigs={updateCardConfigs(initialSummaryConfigs)} />
                    }
                ]
            }
        ]
    };

    return <Dashboard configs={layout} />;
}

export default Create;

