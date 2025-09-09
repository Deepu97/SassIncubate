import React from "react";
import Dashboard from "../Component/Flow/DashBoard";
import DashboardCard from '../Component/Flow/Components/card';
import AreaChartComponent from '../Component/Flow/chart/AreaChart';
import DoughnutChartComponent from '../Component/Flow/chart/Doughnut';
import HorizontalBarChart from '../Component/Flow/chart/HorizontalBarChart'

// Sample JSON configuration
const cardConfigs = [
    {
        "title": "Total Messages",
        "value": "18,765",
        "change": "+2.6% last 7 days",
        "icon": "arrow_upward"
    },
    {
        "title": "Messages Sent",
        "value": "1,234",
        "change": "-1.4% last 7 days",
        "icon": "arrow_downward"
    },
    {
        "title": "Messages Delivered",
        "value": "567",
        "change": "+5.3% last 7 days",
        "icon": "arrow_upward"
    },
    {
        "title": "Delivery Rate",
        "value": "50%",
        "change": "+5.3% last 7 days",
        "icon": "arrow_upward"
    }
];


const layout = {
    title: '',
    rows: [
        {
            columns: [
                {
                    size: 12,
                    content: <DashboardCard cardConfigs={cardConfigs} />
                }
            ]
        },
        {
            columns: [
                {
                    size: 4,
                    content: <DoughnutChartComponent />
                },
                {
                    size: 8,
                    content: <AreaChartComponent />
                }
            ]
        },
        {
            columns: [
                {
                    size: 8,
                    content: <HorizontalBarChart />
                },
                {
                    size: 4,
                    content: <AreaChartComponent />
                }
            ]
        }
    ]
};


function Create() {

    return (
        <>
            <Dashboard configs={layout} />
        </>
    )
}

export default Create;
