// Vehicle Controller - Manages vehicle representations and SVG generation

export class VehicleController {
    constructor() {
        this.vehicles = {
            car: this.generateCarSVG(),
            helicopter: this.generateHelicopterSVG(),
            plane: this.generatePlaneSVG(),
            boat: this.generateBoatSVG(),
            cruise: this.generateCruiseSVG()
        };
    }
    
    getVehicleSVG(vehicleType) {
        return this.vehicles[vehicleType] || this.vehicles.car;
    }
    
    generateCarSVG() {
        return `
            <svg width="222px" height="477px" viewBox="0 0 222 477" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <filter id="carGlow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                <g id="car-body" filter="url(#carGlow)" opacity="0.85" transform="translate(6, 6)">
                    <!-- Hood -->
                    <path d="M31,126 C31,126 30,132.666667 28,146 L17,141 L17,121 L15,110 L15,53 C20.3333333,39 25,30 29,26 C49.3333333,12.6666667 66.6666667,4.33333333 81,1 L105,0 L129,1 C143.333333,4.33333333 160.666667,12.6666667 181,26 C185,30 189.666667,39 195,53 L195,53 L195,110 L193,121 L193,141 L182,146 C180,132.666667 179,126 179,126 C157.666667,112.666667 133,106 105,106 L105,106 C77,106 52.3333333,112.666667 31,126 Z" 
                          stroke="#53F9FF" stroke-width="2" fill="#1A1F2E"/>
                    
                    <!-- Back -->
                    <path d="M39,361 L46,357 L164,357 L171,361 L171,445 C145.666667,455.666667 128.333333,462 119,464 C119,464 114,465 105,465 C96,465 91,464 91,464 C83,462 65.6666667,455.666667 39,445 L39,361 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#1A1F2E"/>
                    
                    <!-- Front doors -->
                    <path d="M17,141 L27,146 C25,154 24,170.333333 24,195 C24,219.666667 24,238.333333 24,251 L18,249 L17,141 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#1A1F2E"/>
                    <path d="M183,141 L193,146 C191,154 190,170.333333 190,195 C190,219.666667 190,238.333333 190,251 L184,249 L183,141 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#1A1F2E"/>
                    
                    <!-- Trunk -->
                    <path d="M48,358 L162,358 L160,404 C157.333333,427.333333 139,439 105,439 C71,439 52.6666667,427.333333 50,404 L48,358 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#1A1F2E"/>
                    
                    <!-- Windshield -->
                    <path d="M40,209 C59.3333333,199 81,194 105,194 C129,194 150.666667,198.666667 170,208 L170,224 C149.333333,214.000648 127.666667,209.000648 105,209 C82.3333333,208.999352 60.6666667,213.999352 40,224 L40,209 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#0A0E1A" opacity="0.6"/>
                    
                    <!-- Side windows -->
                    <path d="M33,37 L65,11 C57.6666667,21.6666667 52,33.6666667 48,47 C39.9284783,73.9050724 34.5951449,98.9050724 32,122 L28,117 C27.3333333,97 27.3333333,82 28,72 C28.6666667,62 30.3333333,50.3333333 33,37 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#0A0E1A" opacity="0.6"/>
                    <path d="M150,37 L182,11 C174.666667,21.6666667 169,33.6666667 165,47 C156.928478,73.9050724 151.595145,98.9050724 149,122 L145,117 C144.333333,97 144.333333,82 145,72 C145.666667,62 147.333333,50.3333333 150,37 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#0A0E1A" opacity="0.6"/>
                    
                    <!-- Top/Roof -->
                    <path d="M41,224 C61.6666667,214.666667 83,210 105,210 C127,210 148.333333,214.666667 169,224 L162,358 L48,358 L41,224 Z"
                          stroke="#53F9FF" stroke-width="2" fill="#1A1F2E"/>
                    
                    <!-- Headlights -->
                    <ellipse cx="195" cy="70" rx="6" ry="12" fill="#53F9FF" opacity="0.8">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
                    </ellipse>
                    <ellipse cx="15" cy="70" rx="6" ry="12" fill="#53F9FF" opacity="0.8">
                        <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
                    </ellipse>
                    
                    <!-- Taillights -->
                    <circle cx="39" cy="430" r="8" fill="#FF5368" opacity="0.7"/>
                    <circle cx="171" cy="430" r="8" fill="#FF5368" opacity="0.7"/>
                    
                    <!-- Charging port indicator -->
                    <circle cx="175" cy="250" r="6" fill="#10B981" stroke="#53F9FF" stroke-width="1">
                        <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite"/>
                    </circle>
                </g>
            </svg>
        `;
    }
    
    generateHelicopterSVG() {
        return `
            <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
                <!-- Helicopter -->
                <g id="helicopter-body">
                    <!-- Main Rotor (Animated) -->
                    <g transform="translate(300, 120)">
                        <line x1="-140" y1="0" x2="140" y2="0" stroke="#53F9FF" stroke-width="4" opacity="0.7">
                            <animateTransform 
                                attributeName="transform" 
                                type="rotate" 
                                from="0" 
                                to="360" 
                                dur="0.8s" 
                                repeatCount="indefinite"/>
                        </line>
                        <line x1="0" y1="-140" x2="0" y2="140" stroke="#53F9FF" stroke-width="4" opacity="0.7">
                            <animateTransform 
                                attributeName="transform" 
                                type="rotate" 
                                from="0" 
                                to="360" 
                                dur="0.8s" 
                                repeatCount="indefinite"/>
                        </line>
                    </g>
                    
                    <!-- Rotor Hub -->
                    <circle cx="300" cy="120" r="20" fill="#1A1F2E" stroke="#53F9FF" stroke-width="3"/>
                    <circle cx="300" cy="120" r="10" fill="#53F9FF"/>
                    
                    <!-- Rotor Mast -->
                    <rect x="295" y="120" width="10" height="40" fill="#1A1F2E" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Main Body -->
                    <ellipse cx="300" cy="200" rx="70" ry="90" fill="#1A1F2E" stroke="#53F9FF" stroke-width="3"/>
                    
                    <!-- Cockpit Glass -->
                    <ellipse cx="300" cy="180" rx="50" ry="60" fill="#0A0E1A" stroke="#53F9FF" stroke-width="2" opacity="0.6"/>
                    <path d="M 260 180 Q 300 160 340 180" fill="none" stroke="#53F9FF" stroke-width="1" opacity="0.4"/>
                    
                    <!-- Tail Boom -->
                    <rect x="340" y="190" width="140" height="20" rx="10" fill="#1A1F2E" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Tail Rotor -->
                    <g transform="translate(490, 200)">
                        <circle cx="0" cy="0" r="25" fill="none" stroke="#53F9FF" stroke-width="2" opacity="0.5">
                            <animateTransform 
                                attributeName="transform" 
                                type="rotate" 
                                from="0" 
                                to="360" 
                                dur="0.3s" 
                                repeatCount="indefinite"/>
                        </circle>
                        <line x1="-20" y1="0" x2="20" y2="0" stroke="#53F9FF" stroke-width="3" opacity="0.7">
                            <animateTransform 
                                attributeName="transform" 
                                type="rotate" 
                                from="0" 
                                to="360" 
                                dur="0.3s" 
                                repeatCount="indefinite"/>
                        </line>
                    </g>
                    
                    <!-- Landing Skids -->
                    <g id="skids">
                        <!-- Left Skid -->
                        <path d="M 240 270 L 240 280 L 360 280 L 360 270" 
                              fill="none" stroke="#53F9FF" stroke-width="3" stroke-linecap="round"/>
                        <line x1="260" y1="250" x2="260" y2="280" stroke="#53F9FF" stroke-width="2"/>
                        <line x1="340" y1="250" x2="340" y2="280" stroke="#53F9FF" stroke-width="2"/>
                    </g>
                    
                    <!-- Windows/Details -->
                    <circle cx="280" cy="185" r="8" fill="#53F9FF" opacity="0.3"/>
                    <circle cx="320" cy="185" r="8" fill="#53F9FF" opacity="0.3"/>
                    
                    <!-- Door outline -->
                    <rect x="325" y="210" width="30" height="50" rx="5" fill="none" stroke="#53F9FF" stroke-width="2" opacity="0.6"/>
                    
                    <!-- Navigation Lights -->
                    <circle cx="240" cy="200" r="5" fill="#FF5368">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="360" cy="200" r="5" fill="#10B981">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                </g>
            </svg>
        `;
    }
    
    generatePlaneSVG() {
        return `
            <svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Airplane -->
                <g id="plane-body">
                    <!-- Fuselage -->
                    <ellipse cx="200" cy="300" rx="40" ry="150" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Nose Cone -->
                    <path d="M 200 150 L 220 180 L 200 170 L 180 180 Z" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Cockpit Windows -->
                    <ellipse cx="200" cy="200" rx="25" ry="35" fill="#1a4a5a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Wings -->
                    <path d="M 100 280 L 160 290 L 160 310 L 100 330 Z" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    <path d="M 300 280 L 240 290 L 240 310 L 300 330 Z" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Tail -->
                    <path d="M 185 430 L 200 480 L 215 430 Z" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Horizontal Stabilizers -->
                    <path d="M 150 450 L 180 455 L 180 465 L 150 460 Z" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    <path d="M 250 450 L 220 455 L 220 465 L 250 460 Z" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Engines -->
                    <g id="left-engine">
                        <ellipse cx="130" cy="300" rx="15" ry="35" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                        <circle cx="130" cy="285" r="8" fill="#FF5368" opacity="0.8">
                            <animate attributeName="opacity" values="0.8;1;0.8" dur="0.5s" repeatCount="indefinite"/>
                        </circle>
                    </g>
                    <g id="right-engine">
                        <ellipse cx="270" cy="300" rx="15" ry="35" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                        <circle cx="270" cy="285" r="8" fill="#FF5368" opacity="0.8">
                            <animate attributeName="opacity" values="0.8;1;0.8" dur="0.5s" repeatCount="indefinite"/>
                        </circle>
                    </g>
                    
                    <!-- Navigation Lights -->
                    <circle cx="100" cy="305" r="5" fill="#FF5368">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="300" cy="305" r="5" fill="#53F9FF">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    
                    <!-- Passenger Windows -->
                    <circle cx="200" cy="260" r="6" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    <circle cx="200" cy="280" r="6" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    <circle cx="200" cy="300" r="6" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    <circle cx="200" cy="320" r="6" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    <circle cx="200" cy="340" r="6" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                </g>
            </svg>
        `;
    }
    
    generateBoatSVG() {
        return `
            <svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Boat -->
                <g id="boat-body">
                    <!-- Water Waves -->
                    <path d="M 50 400 Q 100 390 150 400 T 250 400 T 350 400" 
                          fill="none" stroke="#53F9FF" stroke-width="2" opacity="0.3">
                        <animate attributeName="d" 
                                 values="M 50 400 Q 100 390 150 400 T 250 400 T 350 400;
                                         M 50 400 Q 100 410 150 400 T 250 400 T 350 400;
                                         M 50 400 Q 100 390 150 400 T 250 400 T 350 400"
                                 dur="3s" repeatCount="indefinite"/>
                    </path>
                    
                    <!-- Hull -->
                    <path d="M 120 380 L 100 350 L 110 280 L 290 280 L 300 350 L 280 380 Z" 
                          fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Deck -->
                    <rect x="110" y="280" width="180" height="20" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Cabin -->
                    <rect x="140" y="200" width="120" height="80" rx="5" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Cabin Windows -->
                    <rect x="150" y="220" width="35" height="40" rx="3" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    <rect x="200" y="220" width="35" height="40" rx="3" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    
                    <!-- Bridge -->
                    <rect x="170" y="170" width="60" height="30" rx="3" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                    <rect x="180" y="180" width="40" height="15" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    
                    <!-- Mast -->
                    <line x1="200" y1="170" x2="200" y2="120" stroke="#53F9FF" stroke-width="3"/>
                    <circle cx="200" cy="120" r="5" fill="#FF5368">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite"/>
                    </circle>
                    
                    <!-- Railing -->
                    <path d="M 110 280 L 110 270 L 290 270 L 290 280" 
                          fill="none" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Navigation Lights -->
                    <circle cx="120" cy="250" r="5" fill="#FF5368">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="280" cy="250" r="5" fill="#53F9FF">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    
                    <!-- Wake Effect -->
                    <path d="M 100 385 Q 90 390 80 400" fill="none" stroke="#53F9FF" stroke-width="1" opacity="0.4">
                        <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" repeatCount="indefinite"/>
                    </path>
                    <path d="M 300 385 Q 310 390 320 400" fill="none" stroke="#53F9FF" stroke-width="1" opacity="0.4">
                        <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2s" repeatCount="indefinite"/>
                    </path>
                </g>
            </svg>
        `;
    }
    
    generateCruiseSVG() {
        return `
            <svg viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Cruise Ship -->
                <g id="cruise-body">
                    <!-- Water Waves -->
                    <path d="M 30 430 Q 80 420 130 430 T 230 430 T 330 430 T 370 430" 
                          fill="none" stroke="#53F9FF" stroke-width="2" opacity="0.3">
                        <animate attributeName="d" 
                                 values="M 30 430 Q 80 420 130 430 T 230 430 T 330 430 T 370 430;
                                         M 30 430 Q 80 440 130 430 T 230 430 T 330 430 T 370 430;
                                         M 30 430 Q 80 420 130 430 T 230 430 T 330 430 T 370 430"
                                 dur="4s" repeatCount="indefinite"/>
                    </path>
                    
                    <!-- Hull -->
                    <path d="M 80 420 L 60 380 L 70 320 L 330 320 L 340 380 L 320 420 Z" 
                          fill="#2a2a2a" stroke="#53F9FF" stroke-width="3"/>
                    
                    <!-- Deck Levels -->
                    <rect x="70" y="270" width="260" height="50" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                    <rect x="80" y="230" width="240" height="40" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                    <rect x="100" y="190" width="200" height="40" fill="#1a1a1a" stroke="#53F9FF" stroke-width="2"/>
                    
                    <!-- Bridge -->
                    <rect x="140" y="150" width="120" height="40" rx="3" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                    <rect x="150" y="160" width="100" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    
                    <!-- Smokestacks -->
                    <g id="smokestack-1">
                        <rect x="170" y="120" width="20" height="30" rx="2" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                        <circle cx="180" cy="115" r="3" fill="#888">
                            <animate attributeName="cy" values="115;90;115" dur="3s" repeatCount="indefinite"/>
                            <animate attributeName="opacity" values="1;0;1" dur="3s" repeatCount="indefinite"/>
                        </circle>
                    </g>
                    <g id="smokestack-2">
                        <rect x="210" y="120" width="20" height="30" rx="2" fill="#2a2a2a" stroke="#53F9FF" stroke-width="2"/>
                        <circle cx="220" cy="115" r="3" fill="#888">
                            <animate attributeName="cy" values="115;90;115" dur="3s" begin="0.5s" repeatCount="indefinite"/>
                            <animate attributeName="opacity" values="1;0;1" dur="3s" begin="0.5s" repeatCount="indefinite"/>
                        </circle>
                    </g>
                    
                    <!-- Windows Pattern -->
                    <g id="windows">
                        <!-- Deck 1 -->
                        <rect x="90" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="120" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="150" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="180" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="210" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="240" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="270" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="300" y="240" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        
                        <!-- Deck 2 -->
                        <rect x="90" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="120" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="150" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="180" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="210" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="240" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="270" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                        <rect x="300" y="280" width="15" height="20" rx="2" fill="#1a4a5a" stroke="#53F9FF" stroke-width="1"/>
                    </g>
                    
                    <!-- Navigation Lights -->
                    <circle cx="75" cy="350" r="8" fill="#FF5368">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    <circle cx="325" cy="350" r="8" fill="#53F9FF">
                        <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
                    </circle>
                    
                    <!-- Anchor -->
                    <g id="anchor" transform="translate(200, 380)">
                        <line x1="0" y1="0" x2="0" y2="20" stroke="#53F9FF" stroke-width="2"/>
                        <path d="M -8 15 L 0 20 L 8 15" fill="none" stroke="#53F9FF" stroke-width="2"/>
                        <line x1="-10" y1="5" x2="10" y2="5" stroke="#53F9FF" stroke-width="2"/>
                    </g>
                </g>
            </svg>
        `;
    }
}
