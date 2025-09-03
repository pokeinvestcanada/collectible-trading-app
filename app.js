// Collectible Trading Advisor Application
class CollectibleTradingAdvisor {
    constructor() {
        this.marketData = [
            {
                id: 1,
                name: "Charizard Base Set Holo",
                category: "Pokemon",
                set: "Base Set",
                currentPrice: 1150,
                currency: "CAD",
                lastSoldPrice: 985,
                tcgPlayerPrice: 1200,
                priceChartingPrice: 1100,
                buySignal: "Strong Buy",
                sellSignal: "Hold",
                roiPotential: 18.5,
                riskScore: "Medium",
                liquidityScore: 8.5,
                recentSales: 15,
                priceHistory: [980, 1020, 1150, 1100, 1150],
                marketTrend: "Upward",
                lastUpdated: "2025-08-22T14:45:00Z"
            },
            {
                id: 2,
                name: "Pikachu Illustrator Promo",
                category: "Pokemon",
                set: "Promo",
                currentPrice: 75000,
                currency: "CAD",
                lastSoldPrice: 68000,
                tcgPlayerPrice: 78000,
                priceChartingPrice: 72000,
                buySignal: "Hold",
                sellSignal: "Moderate Sell",
                roiPotential: 8.2,
                riskScore: "High",
                liquidityScore: 3.2,
                recentSales: 2,
                priceHistory: [65000, 70000, 75000, 73000, 75000],
                marketTrend: "Volatile",
                lastUpdated: "2025-08-22T14:42:00Z"
            },
            {
                id: 3,
                name: "Connor McDavid Young Guns RC",
                category: "Sports Cards",
                set: "Upper Deck",
                currentPrice: 285,
                currency: "CAD",
                lastSoldPrice: 310,
                tcgPlayerPrice: 0,
                priceChartingPrice: 295,
                buySignal: "Strong Buy",
                sellSignal: "Hold",
                roiPotential: 15.3,
                riskScore: "Low",
                liquidityScore: 9.1,
                recentSales: 28,
                priceHistory: [250, 270, 285, 290, 285],
                marketTrend: "Stable",
                lastUpdated: "2025-08-22T14:44:00Z"
            },
            {
                id: 4,
                name: "Black Lotus Alpha",
                category: "Magic",
                set: "Alpha",
                currentPrice: 22500,
                currency: "CAD",
                lastSoldPrice: 21000,
                tcgPlayerPrice: 24000,
                priceChartingPrice: 23000,
                buySignal: "Moderate Buy",
                sellSignal: "Hold",
                roiPotential: 12.4,
                riskScore: "Medium",
                liquidityScore: 4.5,
                recentSales: 5,
                priceHistory: [20000, 21500, 22500, 22000, 22500],
                marketTrend: "Upward",
                lastUpdated: "2025-08-22T14:43:00Z"
            },
            {
                id: 5,
                name: "Michael Jordan 1986 Fleer RC",
                category: "Sports Cards",
                set: "Fleer",
                currentPrice: 3250,
                currency: "CAD",
                lastSoldPrice: 3100,
                tcgPlayerPrice: 0,
                priceChartingPrice: 3400,
                buySignal: "Hold",
                sellSignal: "Moderate Sell",
                roiPotential: 6.8,
                riskScore: "Medium",
                liquidityScore: 6.2,
                recentSales: 8,
                priceHistory: [3000, 3150, 3250, 3200, 3250],
                marketTrend: "Stable",
                lastUpdated: "2025-08-22T14:41:00Z"
            },
            {
                id: 6,
                name: "Pokemon Base Set Booster Box Sealed",
                category: "Pokemon",
                set: "Base Set",
                currentPrice: 85000,
                currency: "CAD",
                lastSoldPrice: 82000,
                tcgPlayerPrice: 88000,
                priceChartingPrice: 85500,
                buySignal: "Strong Buy",
                sellSignal: "Hold",
                roiPotential: 9.8,
                riskScore: "High",
                liquidityScore: 2.1,
                recentSales: 1,
                priceHistory: [78000, 82000, 85000, 84000, 85000],
                marketTrend: "Upward",
                lastUpdated: "2025-08-22T14:46:00Z"
            }
        ];

        this.filteredData = [...this.marketData];
        this.activeTab = 'scanner';
        this.exchangeRate = 1.3542;
        this.watchlist = [1, 3, 4]; // IDs of watched items
        this.charts = {};
        this.alertCount = 3;
        this.settings = {
            currency: 'CAD',
            minROI: 10,
            riskTolerance: 'medium',
            refreshInterval: 10
        };

        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApp();
            });
        } else {
            this.setupApp();
        }
    }

    setupApp() {
        this.setupEventListeners();
        this.updateDateTime();
        this.updateStats();
        this.renderScannerTable();
        this.initializeCharts();
        
        // Start real-time updates
        this.startRealTimeUpdates();
        
        // Update time every minute
        setInterval(() => this.updateDateTime(), 60000);
    }

    setupEventListeners() {
        // Tab navigation - make sure elements exist
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = e.currentTarget.dataset.tab;
                if (tab) {
                    this.switchTab(tab);
                }
            });
        });

        // Search and filters - with existence checks
        const itemSearch = document.getElementById('itemSearch');
        if (itemSearch) {
            itemSearch.addEventListener('input', (e) => {
                this.applyFilters();
            });
            itemSearch.addEventListener('keyup', (e) => {
                this.applyFilters();
            });
        }

        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', (e) => {
                this.applyFilters();
            });
        }

        const signalFilter = document.getElementById('signalFilter');
        if (signalFilter) {
            signalFilter.addEventListener('change', (e) => {
                this.applyFilters();
            });
        }

        const roiFilter = document.getElementById('roiFilter');
        if (roiFilter) {
            roiFilter.addEventListener('change', (e) => {
                this.applyFilters();
            });
        }

        const riskFilter = document.getElementById('riskFilter');
        if (riskFilter) {
            riskFilter.addEventListener('change', (e) => {
                this.applyFilters();
            });
        }

        // Refresh button
        const refreshBtn = document.getElementById('refreshData');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.refreshData();
            });
        }

        // Modal controls
        const createAlertBtn = document.getElementById('createAlert');
        if (createAlertBtn) {
            createAlertBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openAlertModal();
            });
        }

        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal();
            });
        }

        const modalBackdrop = document.querySelector('.modal-backdrop');
        if (modalBackdrop) {
            modalBackdrop.addEventListener('click', (e) => {
                e.preventDefault();
                this.closeModal();
            });
        }

        // Settings
        this.setupSettingsListeners();

        // Chart timeframe changes
        const timeframeSelect = document.getElementById('timeframeSelect');
        if (timeframeSelect) {
            timeframeSelect.addEventListener('change', (e) => {
                this.updatePriceHistoryChart();
            });
        }

        // Analytics period
        const analyticsPeriod = document.getElementById('analyticsPeriod');
        if (analyticsPeriod) {
            analyticsPeriod.addEventListener('change', (e) => {
                this.updateAnalyticsCharts();
            });
        }

        // Calculator
        this.setupCalculatorListeners();

        // Add to watchlist button
        const addToWatchlistBtn = document.getElementById('addToWatchlist');
        if (addToWatchlistBtn) {
            addToWatchlistBtn.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Select an item from the market scanner to add to watchlist.');
            });
        }
    }

    setupSettingsListeners() {
        const minROI = document.getElementById('minROI');
        if (minROI) {
            minROI.addEventListener('change', (e) => {
                this.settings.minROI = parseInt(e.target.value);
                this.applyFilters();
            });
        }

        const refreshInterval = document.getElementById('refreshInterval');
        if (refreshInterval) {
            refreshInterval.addEventListener('change', (e) => {
                this.settings.refreshInterval = parseInt(e.target.value);
                this.startRealTimeUpdates();
            });
        }

        const darkMode = document.getElementById('darkMode');
        if (darkMode) {
            darkMode.addEventListener('change', (e) => {
                document.body.setAttribute('data-color-scheme', e.target.checked ? 'dark' : 'light');
            });
        }
    }

    setupCalculatorListeners() {
        const cardValue = document.getElementById('cardValue');
        const gradingService = document.getElementById('gradingService');

        if (cardValue && gradingService) {
            const updateCalculator = () => this.updateGradingCalculator();
            cardValue.addEventListener('input', updateCalculator);
            gradingService.addEventListener('change', updateCalculator);
            
            // Initial calculation
            this.updateGradingCalculator();
        }
    }

    switchTab(tabName) {
        console.log('Switching to tab:', tabName); // Debug log

        // Update active tab button
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
        }

        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        const activeTab = document.getElementById(`${tabName}-tab`);
        if (activeTab) {
            activeTab.classList.add('active');
        }

        this.activeTab = tabName;

        // Load tab-specific content with slight delay to ensure DOM is ready
        setTimeout(() => {
            switch (tabName) {
                case 'scanner':
                    this.renderScannerTable();
                    break;
                case 'tracker':
                    this.updatePriceTrackerCharts();
                    this.renderWatchlist();
                    break;
                case 'analytics':
                    this.updateAnalyticsCharts();
                    break;
                case 'alerts':
                    this.renderAlerts();
                    break;
                case 'settings':
                    this.updateGradingCalculator();
                    break;
            }
        }, 100);
    }

    updateDateTime() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            timeZoneName: 'short'
        };
        const timeElement = document.getElementById('currentTime');
        if (timeElement) {
            timeElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    updateStats() {
        const opportunities = this.marketData.filter(item => 
            item.buySignal === 'Strong Buy' || item.roiPotential > 15
        ).length;

        const avgROI = this.marketData.reduce((sum, item) => sum + item.roiPotential, 0) / this.marketData.length;

        const statsElements = {
            activeAlerts: document.getElementById('activeAlerts'),
            opportunities: document.getElementById('opportunities'),
            avgROI: document.getElementById('avgROI'),
            successRate: document.getElementById('successRate')
        };

        if (statsElements.activeAlerts) statsElements.activeAlerts.textContent = this.alertCount;
        if (statsElements.opportunities) statsElements.opportunities.textContent = opportunities;
        if (statsElements.avgROI) statsElements.avgROI.textContent = `${avgROI.toFixed(1)}%`;
        if (statsElements.successRate) statsElements.successRate.textContent = '73%';

        // Update exchange rate
        const rateElement = document.getElementById('exchangeRate');
        const changeElement = document.getElementById('rateChange');
        if (rateElement) rateElement.textContent = this.exchangeRate.toFixed(4);
        if (changeElement) changeElement.textContent = '+0.0012';
    }

    applyFilters() {
        const searchTerm = document.getElementById('itemSearch')?.value.toLowerCase() || '';
        const categoryFilter = document.getElementById('categoryFilter')?.value || '';
        const signalFilter = document.getElementById('signalFilter')?.value || '';
        const roiFilter = document.getElementById('roiFilter')?.value || '';
        const riskFilter = document.getElementById('riskFilter')?.value || '';

        console.log('Applying filters:', { searchTerm, categoryFilter, signalFilter, roiFilter, riskFilter }); // Debug log

        this.filteredData = this.marketData.filter(item => {
            const matchesSearch = !searchTerm || 
                                item.name.toLowerCase().includes(searchTerm) ||
                                item.category.toLowerCase().includes(searchTerm) ||
                                item.set.toLowerCase().includes(searchTerm);
            const matchesCategory = !categoryFilter || item.category === categoryFilter;
            const matchesSignal = !signalFilter || item.buySignal === signalFilter;
            const matchesROI = !roiFilter || item.roiPotential >= parseInt(roiFilter);
            const matchesRisk = !riskFilter || item.riskScore === riskFilter;

            return matchesSearch && matchesCategory && matchesSignal && matchesROI && matchesRisk;
        });

        console.log('Filtered data count:', this.filteredData.length); // Debug log
        this.renderScannerTable();
    }

    renderScannerTable() {
        const tbody = document.getElementById('scannerTableBody');
        if (!tbody) {
            console.log('Scanner table body not found'); // Debug log
            return;
        }

        tbody.innerHTML = '';

        if (this.filteredData.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="11" style="text-align: center; padding: 40px; color: var(--color-text-secondary);">
                        <h3>No items found</h3>
                        <p>Try adjusting your search or filters.</p>
                    </td>
                </tr>
            `;
            return;
        }

        this.filteredData.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="item-info">
                        <strong>${item.name}</strong>
                        <div style="font-size: 11px; color: var(--color-text-secondary);">
                            ${item.category} • ${item.set}
                        </div>
                    </div>
                </td>
                <td class="font-semibold">$${item.currentPrice.toLocaleString()}</td>
                <td>$${item.lastSoldPrice.toLocaleString()}</td>
                <td>${item.tcgPlayerPrice ? '$' + item.tcgPlayerPrice.toLocaleString() : 'N/A'}</td>
                <td>$${item.priceChartingPrice.toLocaleString()}</td>
                <td>
                    <span class="signal-badge signal-${item.buySignal.toLowerCase().replace(/\s+/g, '-')}">
                        ${this.getSignalIcon(item.buySignal)} ${item.buySignal}
                    </span>
                </td>
                <td>
                    <span class="signal-badge signal-${item.sellSignal.toLowerCase().replace(/\s+/g, '-')}">
                        ${this.getSignalIcon(item.sellSignal)} ${item.sellSignal}
                    </span>
                </td>
                <td class="${item.roiPotential >= 0 ? 'roi-positive' : 'roi-negative'}">
                    ${item.roiPotential.toFixed(1)}%
                </td>
                <td class="risk-${item.riskScore.toLowerCase()}">${item.riskScore}</td>
                <td>
                    <div class="liquidity-score">
                        <span>${item.liquidityScore.toFixed(1)}</span>
                        <div class="liquidity-bar">
                            <div class="liquidity-fill" style="width: ${item.liquidityScore * 10}%"></div>
                        </div>
                    </div>
                </td>
                <td>
                    <div style="display: flex; gap: 4px;">
                        <button class="action-btn watch" onclick="tradingApp.addToWatchlist(${item.id})">
                            ${this.watchlist.includes(item.id) ? '👁️' : '👁️‍🗨️'} Watch
                        </button>
                        <button class="action-btn analyze" onclick="tradingApp.analyzeItem(${item.id})">
                            📊 Analyze
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });

        console.log('Rendered', this.filteredData.length, 'items to scanner table'); // Debug log
    }

    getSignalIcon(signal) {
        const icons = {
            'Strong Buy': '🟢',
            'Moderate Buy': '🟡',
            'Hold': '🔵',
            'Moderate Sell': '🟠',
            'Strong Sell': '🔴'
        };
        return icons[signal] || '⚪';
    }

    refreshData() {
        const refreshBtn = document.getElementById('refreshData');
        if (refreshBtn) {
            refreshBtn.classList.add('refreshing');
            setTimeout(() => {
                refreshBtn.classList.remove('refreshing');
                this.simulateDataUpdate();
                this.renderScannerTable();
                this.updateStats();
                this.updateChartsIfVisible();
            }, 1000);
        }
    }

    simulateDataUpdate() {
        this.marketData.forEach(item => {
            // Simulate price fluctuations
            const changePercent = (Math.random() - 0.5) * 0.1; // ±5% change
            const priceChange = Math.round(item.currentPrice * changePercent);
            item.currentPrice = Math.max(1, item.currentPrice + priceChange);
            
            // Update price history
            item.priceHistory.push(item.currentPrice);
            if (item.priceHistory.length > 30) {
                item.priceHistory.shift();
            }
            
            // Recalculate ROI
            const avgMarketPrice = (item.tcgPlayerPrice + item.priceChartingPrice + item.lastSoldPrice) / 3;
            item.roiPotential = ((avgMarketPrice - item.currentPrice) / item.currentPrice * 100);
            
            // Update timestamp
            item.lastUpdated = new Date().toISOString();
        });

        // Simulate exchange rate fluctuation
        const rateChange = (Math.random() - 0.5) * 0.01;
        this.exchangeRate += rateChange;

        // Update filtered data
        this.applyFilters();
    }

    startRealTimeUpdates() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        this.updateInterval = setInterval(() => {
            this.simulateDataUpdate();
            this.updateStats();
            if (this.activeTab === 'tracker') {
                this.renderWatchlist();
            }
        }, this.settings.refreshInterval * 1000);
    }

    initializeCharts() {
        // Initialize charts with a delay to ensure canvases are ready
        setTimeout(() => {
            this.updatePriceHistoryChart();
            this.updateMarketComparisonChart();
        }, 500);
    }

    updatePriceHistoryChart() {
        const canvas = document.getElementById('priceHistoryChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        if (this.charts.priceHistory) {
            this.charts.priceHistory.destroy();
        }

        // Use the first watched item or first item
        const item = this.marketData.find(item => this.watchlist.includes(item.id)) || this.marketData[0];
        const labels = item.priceHistory.map((_, index) => `Day ${index + 1}`);

        this.charts.priceHistory = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: item.name,
                    data: item.priceHistory,
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    updateMarketComparisonChart() {
        const canvas = document.getElementById('marketComparisonChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        if (this.charts.marketComparison) {
            this.charts.marketComparison.destroy();
        }

        const item = this.marketData[0]; // Use first item as example
        
        this.charts.marketComparison = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Current Price', 'eBay Last Sold', 'TCGPlayer', 'PriceCharting'],
                datasets: [{
                    label: 'Price Comparison (CAD)',
                    data: [
                        item.currentPrice,
                        item.lastSoldPrice,
                        item.tcgPlayerPrice,
                        item.priceChartingPrice
                    ],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    updatePriceTrackerCharts() {
        setTimeout(() => {
            this.updatePriceHistoryChart();
            this.updateMarketComparisonChart();
        }, 100);
    }

    updateAnalyticsCharts() {
        setTimeout(() => {
            this.updateROIDistributionChart();
            this.updateMarketTrendsChart();
            this.updateCategoryPerformanceChart();
            this.updateRiskReturnChart();
        }, 100);
    }

    updateROIDistributionChart() {
        const canvas = document.getElementById('roiDistributionChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        if (this.charts.roiDistribution) {
            this.charts.roiDistribution.destroy();
        }

        const roiRanges = ['< 0%', '0-5%', '5-10%', '10-15%', '15-20%', '> 20%'];
        const roiCounts = [0, 0, 0, 0, 0, 0];

        this.marketData.forEach(item => {
            const roi = item.roiPotential;
            if (roi < 0) roiCounts[0]++;
            else if (roi < 5) roiCounts[1]++;
            else if (roi < 10) roiCounts[2]++;
            else if (roi < 15) roiCounts[3]++;
            else if (roi < 20) roiCounts[4]++;
            else roiCounts[5]++;
        });

        this.charts.roiDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: roiRanges,
                datasets: [{
                    data: roiCounts,
                    backgroundColor: ['#B4413C', '#FFC185', '#ECEBD5', '#1FB8CD', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    updateMarketTrendsChart() {
        const canvas = document.getElementById('marketTrendsChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        if (this.charts.marketTrends) {
            this.charts.marketTrends.destroy();
        }

        const trendData = {
            'Upward': this.marketData.filter(item => item.marketTrend === 'Upward').length,
            'Stable': this.marketData.filter(item => item.marketTrend === 'Stable').length,
            'Volatile': this.marketData.filter(item => item.marketTrend === 'Volatile').length,
            'Downward': this.marketData.filter(item => item.marketTrend === 'Downward').length || 0
        };

        this.charts.marketTrends = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(trendData),
                datasets: [{
                    label: 'Number of Items',
                    data: Object.values(trendData),
                    backgroundColor: ['#1FB8CD', '#5D878F', '#FFC185', '#B4413C']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    updateCategoryPerformanceChart() {
        const canvas = document.getElementById('categoryPerformanceChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        if (this.charts.categoryPerformance) {
            this.charts.categoryPerformance.destroy();
        }

        const categoryData = {};
        this.marketData.forEach(item => {
            if (!categoryData[item.category]) {
                categoryData[item.category] = [];
            }
            categoryData[item.category].push(item.roiPotential);
        });

        const avgROIByCategory = Object.keys(categoryData).map(category => {
            const rois = categoryData[category];
            return rois.reduce((sum, roi) => sum + roi, 0) / rois.length;
        });

        this.charts.categoryPerformance = new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: Object.keys(categoryData),
                datasets: [{
                    data: avgROIByCategory,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    updateRiskReturnChart() {
        const canvas = document.getElementById('riskReturnChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        if (this.charts.riskReturn) {
            this.charts.riskReturn.destroy();
        }

        const riskMapping = { 'Low': 1, 'Medium': 2, 'High': 3 };

        this.charts.riskReturn = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Risk vs Return',
                    data: this.marketData.map(item => ({
                        x: riskMapping[item.riskScore],
                        y: item.roiPotential
                    })),
                    backgroundColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Risk Level'
                        },
                        ticks: {
                            callback: function(value) {
                                const labels = { 1: 'Low', 2: 'Medium', 3: 'High' };
                                return labels[value] || '';
                            }
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'ROI Potential (%)'
                        }
                    }
                }
            }
        });
    }

    renderWatchlist() {
        const grid = document.getElementById('watchlistGrid');
        if (!grid) return;

        grid.innerHTML = '';

        this.watchlist.forEach(itemId => {
            const item = this.marketData.find(i => i.id === itemId);
            if (!item) return;

            const watchlistItem = document.createElement('div');
            watchlistItem.className = 'watchlist-item';
            
            const change = Math.random() * 10 - 5; // Simulate price change
            const changeClass = change >= 0 ? 'positive' : 'negative';
            const changeSymbol = change >= 0 ? '+' : '';

            watchlistItem.innerHTML = `
                <h4>${item.name}</h4>
                <div class="watchlist-price">$${item.currentPrice.toLocaleString()}</div>
                <div class="watchlist-change ${changeClass}">
                    ${changeSymbol}${change.toFixed(2)}% (24h)
                </div>
                <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 8px;">
                    ${item.category} • ROI: ${item.roiPotential.toFixed(1)}%
                </div>
            `;

            grid.appendChild(watchlistItem);
        });
    }

    renderAlerts() {
        // Alert rendering is handled in HTML for demo purposes
        // In a real app, this would populate from a data source
        console.log('Alerts tab loaded');
    }

    addToWatchlist(itemId) {
        if (!this.watchlist.includes(itemId)) {
            this.watchlist.push(itemId);
            this.renderScannerTable(); // Update the button state
            if (this.activeTab === 'tracker') {
                this.renderWatchlist();
            }
            
            const item = this.marketData.find(i => i.id === itemId);
            if (item) {
                alert(`Added "${item.name}" to your watchlist!`);
            }
        } else {
            const item = this.marketData.find(i => i.id === itemId);
            if (item) {
                alert(`"${item.name}" is already in your watchlist.`);
            }
        }
    }

    analyzeItem(itemId) {
        const item = this.marketData.find(i => i.id === itemId);
        if (item) {
            alert(`Analysis for ${item.name}:\n\nCurrent Price: $${item.currentPrice.toLocaleString()} CAD\nROI Potential: ${item.roiPotential.toFixed(1)}%\nRisk Level: ${item.riskScore}\nLiquidity Score: ${item.liquidityScore}/10\n\nRecommendation: ${item.buySignal}`);
        }
    }

    openAlertModal() {
        const modal = document.getElementById('alertModal');
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal() {
        const modal = document.getElementById('alertModal');
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    updateGradingCalculator() {
        const cardValueInput = document.getElementById('cardValue');
        const gradingServiceInput = document.getElementById('gradingService');
        
        const cardValue = cardValueInput?.value || 500;
        const gradingService = gradingServiceInput?.value || 'psa';

        const gradingCosts = {
            psa: 25,
            bgs: 30,
            cgc: 20
        };

        const gradingCost = gradingCosts[gradingService];
        const estimatedValue = Math.round(cardValue * 1.5); // Assume 50% increase for PSA 9
        const potentialProfit = estimatedValue - cardValue - gradingCost;

        const gradingCostEl = document.getElementById('gradingCost');
        const estimatedValueEl = document.getElementById('estimatedValue');
        const potentialProfitEl = document.getElementById('potentialProfit');

        if (gradingCostEl) gradingCostEl.textContent = `$${gradingCost} CAD`;
        if (estimatedValueEl) estimatedValueEl.textContent = `$${estimatedValue.toLocaleString()} CAD`;
        if (potentialProfitEl) {
            potentialProfitEl.textContent = `${potentialProfit >= 0 ? '+' : ''}$${potentialProfit.toLocaleString()} CAD`;
            potentialProfitEl.className = potentialProfit >= 0 ? 'text-success' : 'text-error';
            potentialProfitEl.parentElement.className = potentialProfit >= 0 ? 'result-item success' : 'result-item';
        }
    }

    updateChartsIfVisible() {
        if (this.activeTab === 'tracker') {
            this.updatePriceTrackerCharts();
        } else if (this.activeTab === 'analytics') {
            this.updateAnalyticsCharts();
        }
    }
}

// Initialize the application
let tradingApp;

// Make sure DOM is loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        tradingApp = new CollectibleTradingAdvisor();
    });
} else {
    tradingApp = new CollectibleTradingAdvisor();
}

// Handle escape key for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && tradingApp) {
        tradingApp.closeModal();
    }
});

// Expose for global access (for onclick handlers)
window.tradingApp = tradingApp;