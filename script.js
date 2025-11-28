// Design Your Glow Configurator
document.addEventListener('DOMContentLoaded', function() {
    const organismType = document.getElementById('organismType');
    const primaryColor = document.getElementById('primaryColor');
    const accentColor = document.getElementById('accentColor');
    const glowPattern = document.getElementById('glowPattern');
    const sizeSlider = document.getElementById('sizeSlider');
    const organismPreview = document.getElementById('previewOrganism');
    
    // Light Intensity Simulator
    const intensitySlider = document.getElementById('intensitySlider');
    const intensityValue = document.getElementById('intensityValue');
    const timeOfDay = document.getElementById('timeOfDay');
    const roomGlow = document.getElementById('roomGlow');
    const simulatedPlant = document.getElementById('simulatedPlant');
    
    // Update preview when configurator changes
    function updatePreview() {
        const type = organismType.value;
        const primary = primaryColor.value;
        const accent = accentColor.value;
        const pattern = glowPattern.value;
        const size = parseFloat(sizeSlider.value);
        
        // Clear previous preview
        organismPreview.innerHTML = '';
        
        // Create organism based on type
        const organism = document.createElement('div');
        organism.className = 'preview-organism-item';
        organism.style.width = (200 + size * 40) + 'px';
        organism.style.height = (200 + size * 40) + 'px';
        organism.style.position = 'relative';
        organism.style.margin = '0 auto';
        
        switch(type) {
            case 'leaf':
                createLeafOrganism(organism, primary, accent, pattern, size);
                break;
            case 'vine':
                createVineOrganism(organism, primary, accent, pattern, size);
                break;
            case 'flower':
                createFlowerOrganism(organism, primary, accent, pattern, size);
                break;
            case 'moss':
                createMossOrganism(organism, primary, accent, pattern, size);
                break;
        }
        
        organismPreview.appendChild(organism);
    }
    
    function createLeafOrganism(container, primary, accent, pattern, size) {
        const stem = document.createElement('div');
        stem.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: ${6 + size}px;
            height: ${80 + size * 20}px;
            background: linear-gradient(to top, ${primary}, ${shadeColor(primary, -30)});
            border-radius: ${3 + size}px;
            box-shadow: 0 0 ${10 + size * 2}px ${primary};
        `;
        container.appendChild(stem);
        
        for (let i = 0; i < 4; i++) {
            const leaf = document.createElement('div');
            const angle = i * 90;
            const distance = 40 + size * 10;
            const x = 50 + Math.cos(angle * Math.PI / 180) * distance;
            const y = 50 + Math.sin(angle * Math.PI / 180) * distance;
            
            leaf.style.cssText = `
                position: absolute;
                top: ${y}%;
                left: ${x}%;
                transform: translate(-50%, -50%) rotate(${angle}deg);
                width: ${60 + size * 10}px;
                height: ${80 + size * 15}px;
                background: radial-gradient(ellipse, ${primary}, ${shadeColor(primary, -40)});
                border-radius: 0 100% 0 100%;
                filter: drop-shadow(0 0 ${15 + size * 2}px ${primary});
                animation: ${getPatternAnimation(pattern)} 3s ease-in-out infinite;
                animation-delay: ${i * 0.3}s;
            `;
            container.appendChild(leaf);
        }
    }
    
    function createVineOrganism(container, primary, accent, pattern, size) {
        const vine = document.createElement('div');
        vine.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: ${4 + size}px;
            height: ${100 + size * 30}px;
            background: linear-gradient(to top, ${primary}, ${accent});
            border-radius: ${2 + size}px;
            box-shadow: 0 0 ${8 + size * 2}px ${primary};
        `;
        container.appendChild(vine);
        
        // Create spiraling leaves
        for (let i = 0; i < 6; i++) {
            const leaf = document.createElement('div');
            const angle = i * 60;
            const distance = 30 + size * 8;
            const height = 60 + i * 15;
            
            leaf.style.cssText = `
                position: absolute;
                bottom: ${height}px;
                left: 50%;
                transform: translateX(-50%) rotate(${angle}deg);
                width: ${40 + size * 8}px;
                height: ${50 + size * 10}px;
                background: radial-gradient(ellipse, ${i % 2 === 0 ? primary : accent}, ${shadeColor(primary, -40)});
                border-radius: 0 100% 0 100%;
                filter: drop-shadow(0 0 ${12 + size * 2}px ${i % 2 === 0 ? primary : accent});
                animation: ${getPatternAnimation(pattern)} 3s ease-in-out infinite;
                animation-delay: ${i * 0.2}s;
            `;
            container.appendChild(leaf);
        }
    }
    
    function createFlowerOrganism(container, primary, accent, pattern, size) {
        const stem = document.createElement('div');
        stem.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: ${5 + size}px;
            height: ${70 + size * 20}px;
            background: linear-gradient(to top, ${primary}, ${shadeColor(primary, -30)});
            border-radius: ${2.5 + size}px;
            box-shadow: 0 0 ${10 + size * 2}px ${primary};
        `;
        container.appendChild(stem);
        
        // Create petals
        for (let i = 0; i < 8; i++) {
            const petal = document.createElement('div');
            const angle = i * 45;
            const distance = 35 + size * 8;
            const x = 50 + Math.cos(angle * Math.PI / 180) * distance;
            const y = 50 + Math.sin(angle * Math.PI / 180) * distance;
            
            petal.style.cssText = `
                position: absolute;
                top: ${y}%;
                left: ${x}%;
                transform: translate(-50%, -50%) rotate(${angle}deg);
                width: ${30 + size * 6}px;
                height: ${40 + size * 8}px;
                background: radial-gradient(ellipse, ${i % 2 === 0 ? primary : accent}, ${shadeColor(primary, -30)});
                border-radius: 50% 50% 50% 0;
                filter: drop-shadow(0 0 ${12 + size * 2}px ${i % 2 === 0 ? primary : accent});
                animation: ${getPatternAnimation(pattern)} 2.5s ease-in-out infinite;
                animation-delay: ${i * 0.15}s;
            `;
            container.appendChild(petal);
        }
        
        // Center
        const center = document.createElement('div');
        center.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: ${20 + size * 4}px;
            height: ${20 + size * 4}px;
            background: radial-gradient(circle, ${accent}, ${primary});
            border-radius: 50%;
            box-shadow: 0 0 ${15 + size * 3}px ${accent};
            animation: ${getPatternAnimation(pattern)} 2s ease-in-out infinite;
        `;
        container.appendChild(center);
    }
    
    function createMossOrganism(container, primary, accent, pattern, size) {
        // Create multiple small moss clusters
        for (let cluster = 0; cluster < 5; cluster++) {
            const clusterX = 20 + cluster * 15;
            const clusterY = 60 + Math.random() * 20;
            
            for (let i = 0; i < 8; i++) {
                const moss = document.createElement('div');
                const angle = Math.random() * 360;
                const distance = Math.random() * (15 + size * 3);
                const x = clusterX + Math.cos(angle * Math.PI / 180) * distance;
                const y = clusterY + Math.sin(angle * Math.PI / 180) * distance;
                
                moss.style.cssText = `
                    position: absolute;
                    top: ${y}%;
                    left: ${x}%;
                    transform: translate(-50%, -50%);
                    width: ${8 + size * 2}px;
                    height: ${12 + size * 3}px;
                    background: radial-gradient(ellipse, ${Math.random() > 0.5 ? primary : accent}, ${shadeColor(primary, -40)});
                    border-radius: 50% 50% 50% 0;
                    filter: drop-shadow(0 0 ${8 + size}px ${Math.random() > 0.5 ? primary : accent});
                    animation: ${getPatternAnimation(pattern)} ${2 + Math.random()}s ease-in-out infinite;
                    animation-delay: ${Math.random() * 2}s;
                `;
                container.appendChild(moss);
            }
        }
    }
    
    function getPatternAnimation(pattern) {
        switch(pattern) {
            case 'uniform':
                return 'glow-uniform 3s ease-in-out infinite';
            case 'pulsing':
                return 'glow-pulse 2s ease-in-out infinite';
            case 'wave':
                return 'glow-wave 3s ease-in-out infinite';
            case 'spots':
                return 'glow-spots 2.5s ease-in-out infinite';
            default:
                return 'glow-pulse 2s ease-in-out infinite';
        }
    }
    
    function shadeColor(color, percent) {
        const num = parseInt(color.replace("#",""), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, Math.max(0, (num >> 16) + amt));
        const G = Math.min(255, Math.max(0, (num >> 8 & 0x00FF) + amt));
        const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
        return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }
    
    // Add pattern animations to style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes glow-uniform {
            0%, 100% { opacity: 0.9; filter: drop-shadow(0 0 10px currentColor); }
        }
        @keyframes glow-pulse {
            0%, 100% { opacity: 0.7; filter: drop-shadow(0 0 10px currentColor); }
            50% { opacity: 1; filter: drop-shadow(0 0 20px currentColor); }
        }
        @keyframes glow-wave {
            0%, 100% { opacity: 0.8; filter: drop-shadow(0 0 10px currentColor); transform: scale(1); }
            25% { opacity: 1; filter: drop-shadow(0 0 15px currentColor); transform: scale(1.05); }
            50% { opacity: 0.9; filter: drop-shadow(0 0 12px currentColor); transform: scale(1); }
            75% { opacity: 1; filter: drop-shadow(0 0 18px currentColor); transform: scale(1.03); }
        }
        @keyframes glow-spots {
            0%, 100% { opacity: 0.6; filter: drop-shadow(0 0 8px currentColor); }
            33% { opacity: 1; filter: drop-shadow(0 0 20px currentColor); }
            66% { opacity: 0.7; filter: drop-shadow(0 0 12px currentColor); }
        }
    `;
    document.head.appendChild(style);
    
    // Event listeners for configurator
    organismType.addEventListener('change', updatePreview);
    primaryColor.addEventListener('input', updatePreview);
    accentColor.addEventListener('input', updatePreview);
    glowPattern.addEventListener('change', updatePreview);
    sizeSlider.addEventListener('input', updatePreview);
    
    // Initial preview
    updatePreview();
    
    // Light Intensity Simulator
    function updateSimulator() {
        const intensity = parseInt(intensitySlider.value);
        const time = timeOfDay.value;
        
        // Update intensity value display
        let intensityText = '';
        if (intensity < 25) intensityText = 'Dim';
        else if (intensity < 75) intensityText = 'Medium';
        else intensityText = 'Bright';
        intensityValue.textContent = `${intensityText} (${intensity}%)`;
        
        // Calculate glow based on intensity and time of day
        let baseOpacity = intensity / 100;
        let glowColor = '#64DD17';
        
        switch(time) {
            case 'dawn':
                baseOpacity *= 0.6;
                glowColor = '#FFB300';
                break;
            case 'day':
                baseOpacity *= 0.3;
                glowColor = '#64DD17';
                break;
            case 'dusk':
                baseOpacity *= 0.7;
                glowColor = '#FF6F00';
                break;
            case 'night':
                baseOpacity *= 1.0;
                glowColor = '#64DD17';
                break;
        }
        
        // Update room glow
        roomGlow.style.background = `radial-gradient(circle at 50% 80%, rgba(100, 221, 23, ${baseOpacity * 0.4}), transparent 60%)`;
        roomGlow.style.filter = `drop-shadow(0 0 ${intensity * 2}px ${glowColor})`;
        
        // Update plant glow
        const leaves = simulatedPlant.querySelectorAll('.sim-leaf');
        leaves.forEach((leaf, index) => {
            const delay = index * 0.2;
            leaf.style.filter = `drop-shadow(0 0 ${8 + intensity * 0.2}px ${glowColor})`;
            leaf.style.opacity = 0.7 + baseOpacity * 0.3;
            leaf.style.animation = `glow-pulse ${2 + delay}s ease-in-out infinite`;
        });
        
        // Update stem
        const stem = simulatedPlant.querySelector('.sim-stem');
        if (stem) {
            stem.style.boxShadow = `0 0 ${6 + intensity * 0.1}px ${glowColor}`;
        }
        
        // Update background based on time
        const room = document.getElementById('simulationRoom');
        switch(time) {
            case 'dawn':
                room.style.background = 'linear-gradient(to bottom, #FFB300, #1A1F2B)';
                break;
            case 'day':
                room.style.background = 'linear-gradient(to bottom, #87CEEB, #1A1F2B)';
                break;
            case 'dusk':
                room.style.background = 'linear-gradient(to bottom, #FF6F00, #1A1F2B)';
                break;
            case 'night':
                room.style.background = 'linear-gradient(to bottom, #0a0f1a, #1A1F2B)';
                break;
        }
    }
    
    // Event listeners for simulator
    intensitySlider.addEventListener('input', updateSimulator);
    timeOfDay.addEventListener('change', updateSimulator);
    
    // Initial simulator update
    updateSimulator();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

