// Animation Controller - Manages all animations and transitions

export class AnimationController {
    constructor() {
        this.animationDuration = 300; // milliseconds
    }
    
    showLocks() {
        const vehicleDisplay = document.querySelector('.vehicle-svg-wrapper');
        const doorLocks = document.getElementById('doorLocks');
        
        // Center vehicle
        this.centerVehicle(vehicleDisplay);
        
        // Fade in locks
        setTimeout(() => {
            doorLocks.classList.add('animate-fade-in');
        }, this.animationDuration);
    }
    
    showBattery() {
        const vehicleDisplay = document.querySelector('.vehicle-svg-wrapper');
        const batteryStatus = document.getElementById('batteryStatus');
        
        // Shift vehicle slightly
        this.shiftVehicleLeft(vehicleDisplay);
        
        // Animate battery icon
        const batteryIcon = document.getElementById('battery-icon');
        if (batteryIcon) {
            setTimeout(() => {
                this.fadeIn(batteryIcon, 0.5);
            }, 200);
        }
        
        // Show battery status
        setTimeout(() => {
            batteryStatus.classList.add('animate-fade-in');
            this.animateBatteryInfo();
        }, this.animationDuration);
    }
    
    showTemperature(mode) {
        const vehicleDisplay = document.querySelector('.vehicle-svg-wrapper');
        const temperatureControl = document.getElementById('temperatureControl');
        const glowEffect = document.getElementById('glowEffect');
        
        // Shift vehicle
        this.shiftVehicleRight(vehicleDisplay);
        
        // Show temperature controls
        setTimeout(() => {
            temperatureControl.classList.add('animate-fade-in');
            
            // Add glow effect
            glowEffect.className = `glow-effect ${mode}`;
            glowEffect.classList.add('temp-glow-enter');
        }, this.animationDuration * 1.5);
    }
    
    showSystems() {
        const vehicleDisplay = document.querySelector('.vehicle-svg-wrapper');
        const systemMonitor = document.getElementById('systemMonitor');
        
        // Center vehicle
        this.centerVehicle(vehicleDisplay);
        
        // Show system monitor
        setTimeout(() => {
            systemMonitor.classList.add('animate-fade-in');
        }, this.animationDuration);
    }
    
    centerVehicle(element) {
        element.style.transform = 'translateX(0)';
        element.style.transition = `transform ${this.animationDuration}ms ease`;
    }
    
    shiftVehicleLeft(element) {
        element.style.transform = 'translateX(-25%)';
        element.style.transition = `transform ${this.animationDuration}ms ease`;
    }
    
    shiftVehicleRight(element) {
        element.style.transform = 'translateX(25%)';
        element.style.transition = `transform ${this.animationDuration}ms ease`;
    }
    
    fadeIn(element, targetOpacity = 1) {
        element.style.transition = `opacity ${this.animationDuration}ms ease`;
        element.setAttribute('opacity', targetOpacity);
    }
    
    fadeOut(element) {
        element.style.transition = `opacity ${this.animationDuration}ms ease`;
        element.setAttribute('opacity', '0');
    }
    
    animateBatteryInfo() {
        const batteryContent = document.querySelector('.battery-content');
        if (!batteryContent) return;
        
        const children = batteryContent.children;
        Array.from(children).forEach((child, index) => {
            child.style.animation = `slideInFromTop 0.4s ease ${index * 0.1}s backwards`;
        });
    }
    
    animateLockToggle(lockElement) {
        lockElement.classList.add('lock-toggle');
        
        setTimeout(() => {
            lockElement.classList.remove('lock-toggle');
        }, this.animationDuration);
    }
    
    animateTempChange() {
        const tempValue = document.querySelector('.temp-value');
        if (!tempValue) return;
        
        tempValue.style.animation = 'none';
        
        // Trigger reflow
        void tempValue.offsetWidth;
        
        tempValue.style.animation = 'pulse 0.3s ease';
        
        setTimeout(() => {
            tempValue.style.animation = '';
        }, 300);
    }
    
    animateSystemCards() {
        const cards = document.querySelectorAll('.monitor-card');
        
        cards.forEach((card, index) => {
            card.style.animation = `scaleIn 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${index * 0.1}s backwards`;
        });
    }
    
    pulseElement(element) {
        element.classList.add('animate-pulse');
        
        setTimeout(() => {
            element.classList.remove('animate-pulse');
        }, 2000);
    }
    
    glowElement(element, color = 'primary') {
        if (color === 'primary') {
            element.style.boxShadow = '0 0 20px var(--primary-color)';
        } else if (color === 'red') {
            element.style.boxShadow = '0 0 20px var(--red-color)';
        }
        
        setTimeout(() => {
            element.style.boxShadow = '';
        }, 1000);
    }
    
    rippleEffect(element, event) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple-effect');
        
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
    
    shakeElement(element) {
        element.style.animation = 'shake 0.5s ease';
        
        setTimeout(() => {
            element.style.animation = '';
        }, 500);
    }
    
    rotateElement(element, degrees = 360, duration = 1000) {
        element.style.transition = `transform ${duration}ms ease`;
        element.style.transform = `rotate(${degrees}deg)`;
        
        setTimeout(() => {
            element.style.transform = '';
        }, duration);
    }
    
    scaleElement(element, scale = 1.1, duration = 200) {
        element.style.transition = `transform ${duration}ms ease`;
        element.style.transform = `scale(${scale})`;
        
        setTimeout(() => {
            element.style.transform = '';
        }, duration);
    }
}

// Shake animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
