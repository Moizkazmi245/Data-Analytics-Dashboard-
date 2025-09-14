const generateSampleData = () => {
    const data = {
        metrics: [
            { label: 'Total Users', value: Math.floor(Math.random() * 50000) + 25000, change: (Math.random() * 20 - 10).toFixed(1) },
            { label: 'Revenue', value: '$' + (Math.random() * 100000 + 50000).toFixed(0), change: (Math.random() * 30 - 15).toFixed(1) },
            { label: 'Conversion Rate', value: (Math.random() * 5 + 2).toFixed(2) + '%', change: (Math.random() * 2 - 1).toFixed(1) },
            { label: 'Avg. Session', value: (Math.random() * 5 + 2).toFixed(1) + 'm', change: (Math.random() * 10 - 5).toFixed(1) }
        ],
        traffic: {
            labels: [],
            data: []
        },
        sources: {
            labels: ['Organic Search', 'Direct', 'Social Media', 'Email', 'Paid Ads'],
            data: [35, 25, 20, 12, 8]
        },
        revenue: {
            labels: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'],
            data: [45000, 32000, 18000, 25000, 15000]
        },
        geographic: {
            labels: ['United States', 'United Kingdom', 'Germany', 'France', 'Canada'],
            data: [40, 20, 15, 12, 8]
        },
        tableData: []
    };

    // Generate traffic data for last 30 days
    for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        data.traffic.labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        data.traffic.data.push(Math.floor(Math.random() * 2000) + 1000);
    }

    // Generate table data
    const users = ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Eva Brown', 'Frank Miller', 'Grace Lee', 'Henry Taylor'];
    const actions = ['Purchase', 'Sign Up', 'Download', 'Subscribe', 'Contact', 'View Product', 'Add to Cart'];

    for (let i = 0; i < 15; i++) {
        const date = new Date();
        date.setHours(date.getHours() - Math.floor(Math.random() * 72));
        data.tableData.push({
            date: date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            user: users[Math.floor(Math.random() * users.length)],
            action: actions[Math.floor(Math.random() * actions.length)],
            value: '$' + (Math.random() * 500 + 10).toFixed(2),
            status: Math.random() > 0.3 ? 'Active' : 'Inactive'
        });
    }

    return data;
};

let currentData = generateSampleData();
let charts = {};

// Initialize dashboard
const initDashboard = () => {
    updateMetrics();
    createCharts();
    updateTable();
};

// Update metrics cards
const updateMetrics = () => {
    const metricsGrid = document.getElementById('metricsGrid');
    metricsGrid.innerHTML = '';

    currentData.metrics.forEach(metric => {
        const card = document.createElement('div');
        card.className = 'metric-card';

        const changeClass = parseFloat(metric.change) >= 0 ? 'positive' : 'negative';
        const changeSymbol = parseFloat(metric.change) >= 0 ? '+' : '';

        card.innerHTML = `
                    <div class="metric-value">${metric.value}</div>
                    <div class="metric-label">${metric.label}</div>
                    <div class="metric-change ${changeClass}">${changeSymbol}${metric.change}%</div>
                `;

        metricsGrid.appendChild(card);
    });
};

// Create charts
const createCharts = () => {
    // Traffic Chart
    const trafficCtx = document.getElementById('trafficChart').getContext('2d');
    if (charts.traffic) charts.traffic.destroy();
    charts.traffic = new Chart(trafficCtx, {
        type: 'line',
        data: {
            labels: currentData.traffic.labels,
            datasets: [{
                label: 'Daily Visitors',
                data: currentData.traffic.data,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Sources Chart
    const sourceCtx = document.getElementById('sourceChart').getContext('2d');
    if (charts.source) charts.source.destroy();
    charts.source = new Chart(sourceCtx, {
        type: 'doughnut',
        data: {
            labels: currentData.sources.labels,
            datasets: [{
                data: currentData.sources.data,
                backgroundColor: [
                    '#6366f1',
                    '#8b5cf6',
                    '#ec4899',
                    '#f59e0b',
                    '#10b981'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });

    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart').getContext('2d');
    if (charts.revenue) charts.revenue.destroy();
    charts.revenue = new Chart(revenueCtx, {
        type: 'bar',
        data: {
            labels: currentData.revenue.labels,
            datasets: [{
                label: 'Revenue ($)',
                data: currentData.revenue.data,
                backgroundColor: 'rgba(99, 102, 241, 0.8)',
                borderColor: '#6366f1',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Geographic Chart
    const geoCtx = document.getElementById('geoChart').getContext('2d');
    if (charts.geo) charts.geo.destroy();
    charts.geo = new Chart(geoCtx, {
        type: 'polarArea',
        data: {
            labels: currentData.geographic.labels,
            datasets: [{
                data: currentData.geographic.data,
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
};

// Update table
const updateTable = () => {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    currentData.tableData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
                    <td>${row.date}</td>
                    <td>${row.user}</td>
                    <td>${row.action}</td>
                    <td>${row.value}</td>
                    <td><span class="status-${row.status.toLowerCase()}">${row.status}</span></td>
                `;
        tableBody.appendChild(tr);
    });
};

// Refresh data
const refreshData = () => {
    currentData = generateSampleData();
    updateMetrics();
    createCharts();
    updateTable();
};

// Sort table
let sortDirection = {};
const sortTable = (columnIndex) => {
    const table = document.getElementById('dataTable');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));

    const direction = sortDirection[columnIndex] === 'asc' ? 'desc' : 'asc';
    sortDirection[columnIndex] = direction;

    rows.sort((a, b) => {
        const aValue = a.cells[columnIndex].textContent.trim();
        const bValue = b.cells[columnIndex].textContent.trim();

        if (direction === 'asc') {
            return aValue.localeCompare(bValue, undefined, { numeric: true });
        } else {
            return bValue.localeCompare(aValue, undefined, { numeric: true });
        }
    });

    tbody.innerHTML = '';
    rows.forEach(row => tbody.appendChild(row));
};

// Event listeners
document.getElementById('dateRange').addEventListener('change', refreshData);
document.getElementById('metricType').addEventListener('change', refreshData);
document.getElementById('region').addEventListener('change', refreshData);

// Auto-refresh every 30 seconds
setInterval(refreshData, 30000);

// Initialize dashboard when page loads
window.addEventListener('load', initDashboard);

(function () { function c() { var b = a.contentDocument || a.contentWindow.document; if (b) { var d = b.createElement('script'); d.innerHTML = "window.__CF$cv$params={r:'97f2a59ad1f72704',t:'MTc1Nzg4MTg3Ni4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);"; b.getElementsByTagName('head')[0].appendChild(d) } } if (document.body) { var a = document.createElement('iframe'); a.height = 1; a.width = 1; a.style.position = 'absolute'; a.style.top = 0; a.style.left = 0; a.style.border = 'none'; a.style.visibility = 'hidden'; document.body.appendChild(a); if ('loading' !== document.readyState) c(); else if (window.addEventListener) document.addEventListener('DOMContentLoaded', c); else { var e = document.onreadystatechange || function () { }; document.onreadystatechange = function (b) { e(b); 'loading' !== document.readyState && (document.onreadystatechange = e, c()) } } } })();

