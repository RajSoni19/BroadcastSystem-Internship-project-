import React, { useEffect, useRef } from 'react';
import {
    Chart,
    PieController,
    LineController,
    ArcElement,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';

Chart.register(
    PieController,
    LineController,
    ArcElement,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    Filler
);

// ---------------------------------------------------------------- Helper to create gradient ----------------------------------------------------------------
const createLinearGradient = (ctx, colorStart, colorEnd) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, colorStart);
    gradient.addColorStop(1, colorEnd);
    return gradient;
};

// ---------------------------------------------------------------- Reusable Pie Chart Creator ----------------------------------------------------------------
const createPieChart = (ctx, labels, data, gradients, offset = []) => {
    return new Chart(ctx, {
        type: 'pie',
        data: {
            labels,
            datasets: [{
                backgroundColor: gradients,
                data,
                offset
            }]
        },
        options: {
            plugins: {
                tooltip: { enabled: true },
                legend: { display: false }
            },
            elements: {
                arc: { borderWidth: 0 }
            }
        }
    });
};

const DashboardCharts = ({
    logedinUser,
    Failed,
    Receive,
    Sent,
    Schedule,
    Unsubscribe,
    Subscribe,
    yearSMSFinal,
    countSMSFinal,
    countSMSRecFinal
}) => {
    const pieChartOneRef = useRef(null);
    const pieChartTwoRef = useRef(null);
    const lineChartRef = useRef(null);

    const pieOneInstance = useRef(null);
    const pieTwoInstance = useRef(null);
    const lineChartInstance = useRef(null);

    useEffect(() => {
        // Destroy old chart instances
        pieOneInstance.current?.destroy();
        pieTwoInstance.current?.destroy();
        lineChartInstance.current?.destroy();

        // ---------------------------------------------------------------- Pie Chart One ----------------------------------------------------------------
        const ctxPie1 = pieChartOneRef.current.getContext('2d');
        const gradients1 = [
            createLinearGradient(ctxPie1, '#ff9800', '#ffeb3b'),
            createLinearGradient(ctxPie1, '#b71c1c', '#f44336'),
            createLinearGradient(ctxPie1, '#7b1fa2', '#e1bee7'),
            createLinearGradient(ctxPie1, '#00695c', '#a5d6a7')
        ];

        const pieOneLabels = logedinUser === 'MBS-01'
            ? ['Failed', 'Received', 'Sent', 'Scheduled']
            : ['Failed', 'Sent', 'Scheduled'];

        const pieOneData = logedinUser === 'MBS-01'
            ? [Failed, Receive, Sent, Schedule]
            : [Failed, Sent, Schedule];

        const pieOneGradients = logedinUser === 'MBS-01'
            ? gradients1
            : [gradients1[0], gradients1[2], gradients1[3]];

        const pieOneOffset = [20, 0, 0, 0];

        pieOneInstance.current = createPieChart(ctxPie1, pieOneLabels, pieOneData, pieOneGradients, pieOneOffset);

        // ---------------------------------------------------------------- Pie Chart Two ----------------------------------------------------------------
        const ctxPie2 = pieChartTwoRef.current.getContext('2d');
        const pieTwoGradients = [
            createLinearGradient(ctxPie2, 'rgba(50, 33, 161,1)', 'rgba(0, 220, 240,1)'),
            createLinearGradient(ctxPie2, 'rgba(255, 119, 0,1)', 'rgba(249, 248, 113,1)')
        ];

        pieTwoInstance.current = createPieChart(
            ctxPie2,
            ['Unsubscribe', 'Subscribe'],
            [Unsubscribe, Subscribe],
            pieTwoGradients
        );

        // ---------------------------------------------------------------- Line Chart ----------------------------------------------------------------
        const ctxLine = lineChartRef.current.getContext('2d');

        const gradientLineOne = createLinearGradient(ctxLine, 'rgba(0, 123, 114,1)', 'rgba(0, 123, 114,0.1)');
        const gradientLineTwo = createLinearGradient(ctxLine, 'rgba(115, 7, 157,1)', 'rgba(115, 7, 157,0.1)');

        const lineData = {
            labels: [0, ...yearSMSFinal],
            datasets: logedinUser === 'MBS-01' ? [
                {
                    label: 'Received',
                    backgroundColor: gradientLineOne,
                    data: [0, ...countSMSRecFinal],
                    fill: true
                },
                {
                    label: 'Sent',
                    backgroundColor: gradientLineTwo,
                    data: [0, ...countSMSFinal],
                    fill: true
                }
            ] : [
                {
                    label: 'Sent',
                    backgroundColor: gradientLineTwo,
                    data: [0, ...countSMSFinal],
                    fill: true
                }
            ]
        };

        lineChartInstance.current = new Chart(ctxLine, {
            type: 'line',
            data: lineData,
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });

    }, [logedinUser, Failed, Receive, Sent, Schedule, Unsubscribe, Subscribe, yearSMSFinal, countSMSFinal, countSMSRecFinal]);

    return (
        <div>
            <div className="graphImage">
                <canvas ref={pieChartOneRef} />
            </div>

            <div className="topTextReceived">
                <label>SMS Subscribe/Unsubscribe</label>
            </div>

        </div>
    );
};

export default DashboardCharts;
