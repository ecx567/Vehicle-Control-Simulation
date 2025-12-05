// Main Application Logic
import { VehicleController } from './vehicleController.js';
import { AnimationController } from './animations.js';

class App {
    constructor() {
        this.currentVehicle = 'car';
        this.currentTab = 'locks';
        
        // Controllers
        this.vehicleController = new VehicleController();
        this.animationController = new AnimationController();
        
        // State
        this.state = {
            locks: {
                left: true,
                right: true,
                bonnet: true,
                trunk: true
            },
            battery: {
                level: 62,
                range: 220,
                charging: true,
                timeRemaining: 18
            },
            temperature: {
                mode: 'cool', // 'cool' or 'heat'
                target: 29,
                inside: 20,
                outside: 35
            },
            systems: {
                tires: [
                    { psi: 23.6, temp: 56, lowPressure: true },
                    { psi: 35.0, temp: 41, lowPressure: false },
                    { psi: 34.6, temp: 41, lowPressure: false },
                    { psi: 34.8, temp: 42, lowPressure: false }
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateTime();
        this.loadVehicle(this.currentVehicle);
        this.showTab(this.currentTab);
        
        // Update time every minute
        setInterval(() => this.updateTime(), 60000);
    }
    
    setupEventListeners() {
        // Sidebar Navigation
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                this.handleTabChange(tab);
            });
        });
        
        // Vehicle selector
        const selectorItem = document.querySelector('[data-tab="selector"]');
        if (selectorItem) {
            selectorItem.addEventListener('click', () => {
                this.toggleVehicleSelector();
            });
        }
        
        document.querySelectorAll('.vehicle-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const vehicle = e.currentTarget.dataset.vehicle;
                this.selectVehicle(vehicle);
            });
        });
        
        const closeModalBtn = document.querySelector('.close-modal');
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                this.toggleVehicleSelector();
            });
        }

        const closeButton = document.querySelector('.close-button');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                this.toggleVehicleSelector();
            });
        }

        const modalOverlay = document.querySelector('.modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', () => {
                this.toggleVehicleSelector();
            });
        }
        
        // Door locks
        document.querySelectorAll('.door-lock').forEach(lock => {
            lock.addEventListener('click', (e) => {
                const position = e.currentTarget.dataset.position;
                this.toggleLock(position);
            });
        });
        
        // Temperature controls
        document.querySelectorAll('.temp-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mode = e.currentTarget.dataset.mode;
                if (mode) {
                    this.setTemperatureMode(mode);
                }
            });
        });
        
        const tempUpBtn = document.querySelector('.temp-arrow.up');
        if (tempUpBtn) {
            tempUpBtn.addEventListener('click', () => {
                this.adjustTemperature(1);
            });
        }
        
        const tempDownBtn = document.querySelector('.temp-arrow.down');
        if (tempDownBtn) {
            tempDownBtn.addEventListener('click', () => {
                this.adjustTemperature(-1);
            });
        }
    }
    
    updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const timeElement = document.getElementById('time');
        if (timeElement) {
            timeElement.textContent = `${hours}:${minutes}`;
        }
    }
    
    handleTabChange(tab) {
        if (tab === 'selector') return; // Handled separately
        
        this.currentTab = tab;
        
        // Update active sidebar item
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.toggle('active', item.dataset.tab === tab);
        });
        
        // Update header section title
        const sectionTitles = {
            'locks': 'Control de Puertas',
            'battery': 'Estado de Batería',
            'temperature': 'Control de Clima',
            'systems': 'Monitor de Sistemas'
        };
        
        const currentSection = document.querySelector('.current-section');
        if (currentSection && sectionTitles[tab]) {
            currentSection.textContent = sectionTitles[tab];
        }
        
        this.showTab(tab);
    }
    
    showTab(tab) {
        // Hide all content sections
        document.getElementById('doorLocks').classList.add('hidden');
        document.getElementById('batteryStatus').classList.add('hidden');
        document.getElementById('temperatureControl').classList.add('hidden');
        document.getElementById('systemMonitor').classList.add('hidden');
        
        // Show selected section with animation
        switch (tab) {
            case 'locks':
                this.animationController.showLocks();
                document.getElementById('doorLocks').classList.remove('hidden');
                break;
            case 'battery':
                this.animationController.showBattery();
                document.getElementById('batteryStatus').classList.remove('hidden');
                break;
            case 'temperature':
                this.animationController.showTemperature(this.state.temperature.mode);
                document.getElementById('temperatureControl').classList.remove('hidden');
                break;
            case 'systems':
                this.animationController.showSystems();
                document.getElementById('systemMonitor').classList.remove('hidden');
                this.renderSystemMonitor();
                break;
        }
    }
    
    toggleVehicleSelector() {
        const modal = document.getElementById('vehicleSelector');
        modal.classList.toggle('hidden');
        
        if (!modal.classList.contains('hidden')) {
            modal.style.animation = 'fadeIn 0.3s ease';
        }
    }
    
    selectVehicle(vehicle) {
        this.currentVehicle = vehicle;
        
        // Update active card
        document.querySelectorAll('.vehicle-card').forEach(card => {
            card.classList.toggle('active', card.dataset.vehicle === vehicle);
        });
        
        // Load vehicle
        this.loadVehicle(vehicle);
        
        // Close modal after short delay
        setTimeout(() => {
            this.toggleVehicleSelector();
        }, 300);
    }
    
    loadVehicle(vehicleType) {
        const vehicleDisplay = document.getElementById('vehicleDisplay');
        
        // Get vehicle SVG from controller
        const vehicleSVG = this.vehicleController.getVehicleSVG(vehicleType);
        vehicleDisplay.innerHTML = vehicleSVG;
        
        // Update system monitor data based on vehicle
        this.updateSystemsForVehicle(vehicleType);
        
        // Update info panel
        this.updateInfoPanel(vehicleType);
        
        // Play vehicle load animation
        vehicleDisplay.style.animation = 'scaleIn 0.5s ease';
    }
    
    updateInfoPanel(vehicleType) {
        const vehicleData = {
            'car': {
                name: 'Tesla Model S',
                model: 'Long Range',
                year: '2024',
                status: 'En línea'
            },
            'helicopter': {
                name: 'Bell 407',
                model: 'GXi',
                year: '2024',
                status: 'Listo'
            },
            'plane': {
                name: 'Boeing 787',
                model: 'Dreamliner',
                year: '2024',
                status: 'En tierra'
            },
            'boat': {
                name: 'Sunseeker 74',
                model: 'Sport Yacht',
                year: '2024',
                status: 'Atracado'
            },
            'cruise': {
                name: 'Quantum Class',
                model: 'Royal Caribbean',
                year: '2024',
                status: 'En puerto'
            }
        };

        const data = vehicleData[vehicleType];
        
        // Update info panel (right side)
        const vehicleModel = document.querySelector('.info-panel .vehicle-model');
        const vehicleYear = document.querySelector('.info-panel .vehicle-year');
        const vehicleStatus = document.querySelector('.info-panel .vehicle-status');

        if (vehicleModel) vehicleModel.textContent = data.model;
        if (vehicleYear) vehicleYear.textContent = data.year;
        if (vehicleStatus) vehicleStatus.textContent = data.status;

        // Update sidebar info
        const sidebarVehicleType = document.querySelector('.sidebar-footer .vehicle-type');
        const sidebarStatus = document.querySelector('.sidebar-footer .vehicle-status');
        if (sidebarVehicleType) sidebarVehicleType.textContent = data.name;
        if (sidebarStatus) sidebarStatus.textContent = data.status;
    }
    
    updateSystemsForVehicle(vehicleType) {
        // Update system monitoring data based on vehicle type
        switch (vehicleType) {
            case 'car':
                this.state.systems = {
                    tires: [
                        { psi: 23.6, temp: 56, lowPressure: true },
                        { psi: 35.0, temp: 41, lowPressure: false },
                        { psi: 34.6, temp: 41, lowPressure: false },
                        { psi: 34.8, temp: 42, lowPressure: false }
                    ]
                };
                break;
            case 'helicopter':
                this.state.systems = {
                    rotors: [
                        { rpm: 350, status: 'OK' },
                        { rpm: 1200, status: 'OK' }
                    ]
                };
                break;
            case 'plane':
                this.state.systems = {
                    engines: [
                        { thrust: 85, temp: 450, status: 'OK' },
                        { thrust: 85, temp: 452, status: 'OK' }
                    ]
                };
                break;
            case 'boat':
                this.state.systems = {
                    engines: [
                        { rpm: 2400, temp: 85, status: 'OK' }
                    ]
                };
                break;
            case 'cruise':
                this.state.systems = {
                    engines: [
                        { power: 95, temp: 72, status: 'OK' },
                        { power: 95, temp: 73, status: 'OK' },
                        { power: 94, temp: 71, status: 'OK' },
                        { power: 95, temp: 72, status: 'OK' }
                    ]
                };
                break;
        }
    }
    
    toggleLock(position) {
        this.state.locks[position] = !this.state.locks[position];
        
        const lockButton = document.querySelector(`.door-lock[data-position="${position}"]`);
        if (!lockButton) return;
        
        lockButton.classList.toggle('unlocked');
        
        // Update icon
        const icon = lockButton.querySelector('.lock-icon');
        if (icon) {
            icon.innerHTML = this.state.locks[position] 
                ? '<path d="M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z"/>'
                : '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>';
        }
        
        // Play animation
        lockButton.classList.add('lock-toggle');
        setTimeout(() => {
            lockButton.classList.remove('lock-toggle');
        }, 300);
    }
    
    setTemperatureMode(mode) {
        this.state.temperature.mode = mode;
        
        // Update active button
        document.querySelectorAll('.temp-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.mode === mode);
        });
        
        // Update glow effect
        const glowEffect = document.getElementById('glowEffect');
        glowEffect.className = 'glow-effect';
        glowEffect.classList.add(mode);
        glowEffect.classList.add('temp-glow-enter');
    }
    
    adjustTemperature(delta) {
        this.state.temperature.target += delta;
        
        // Limit temperature range
        this.state.temperature.target = Math.max(16, Math.min(32, this.state.temperature.target));
        
        // Update display
        document.querySelector('.temp-value').textContent = `${this.state.temperature.target}°C`;
        
        // Play animation
        const tempValue = document.querySelector('.temp-value');
        tempValue.style.animation = 'none';
        setTimeout(() => {
            tempValue.style.animation = 'pulse 0.3s ease';
        }, 10);
    }
    
    renderSystemMonitor() {
        const grid = document.querySelector('.monitor-grid');
        grid.innerHTML = '';
        
        const vehicleType = this.currentVehicle;
        const systems = this.state.systems;
        
        switch (vehicleType) {
            case 'car':
                systems.tires.forEach((tire, index) => {
                    const card = this.createTireCard(tire, index);
                    grid.appendChild(card);
                });
                break;
            case 'helicopter':
                systems.rotors.forEach((rotor, index) => {
                    const card = this.createRotorCard(rotor, index);
                    grid.appendChild(card);
                });
                break;
            case 'plane':
                systems.engines.forEach((engine, index) => {
                    const card = this.createEngineCard(engine, index, 'Turbina');
                    grid.appendChild(card);
                });
                break;
            case 'boat':
                systems.engines.forEach((engine, index) => {
                    const card = this.createEngineCard(engine, index, 'Motor');
                    grid.appendChild(card);
                });
                break;
            case 'cruise':
                systems.engines.forEach((engine, index) => {
                    const card = this.createCruiseEngineCard(engine, index);
                    grid.appendChild(card);
                });
                break;
        }
    }
    
    createTireCard(tire, index) {
        const card = document.createElement('div');
        card.className = `monitor-card ${tire.lowPressure ? 'warning' : ''}`;
        
        const positions = ['Frontal Izq.', 'Frontal Der.', 'Trasero Izq.', 'Trasero Der.'];
        
        card.innerHTML = `
            <div class="title">${positions[index]}</div>
            <div>
                <span class="value">${tire.psi}</span>
                <span class="unit">psi</span>
            </div>
            <div class="temp-value">${tire.temp}°C</div>
            ${tire.lowPressure ? '<div class="status" style="color: var(--red-color);">Baja Presión</div>' : ''}
        `;
        
        return card;
    }
    
    createRotorCard(rotor, index) {
        const card = document.createElement('div');
        card.className = 'monitor-card';
        
        const positions = ['Rotor Principal', 'Rotor Cola'];
        
        card.innerHTML = `
            <div class="title">${positions[index]}</div>
            <div>
                <span class="value">${rotor.rpm}</span>
                <span class="unit">RPM</span>
            </div>
            <div class="status" style="color: var(--primary-color);">${rotor.status}</div>
        `;
        
        return card;
    }
    
    createEngineCard(engine, index, label) {
        const card = document.createElement('div');
        card.className = 'monitor-card';
        
        card.innerHTML = `
            <div class="title">${label} ${index + 1}</div>
            <div>
                <span class="value">${engine.rpm || engine.thrust}</span>
                <span class="unit">${engine.rpm ? 'RPM' : '%'}</span>
            </div>
            <div class="temp-value">${engine.temp}°${engine.rpm ? 'C' : 'F'}</div>
            <div class="status" style="color: var(--primary-color);">${engine.status}</div>
        `;
        
        return card;
    }
    
    createCruiseEngineCard(engine, index) {
        const card = document.createElement('div');
        card.className = 'monitor-card';
        
        card.innerHTML = `
            <div class="title">Motor ${index + 1}</div>
            <div>
                <span class="value">${engine.power}</span>
                <span class="unit">%</span>
            </div>
            <div class="temp-value">${engine.temp}°C</div>
            <div class="status" style="color: var(--primary-color);">${engine.status}</div>
        `;
        
        return card;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
