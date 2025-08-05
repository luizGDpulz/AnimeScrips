$(document).ready(function() {
    let currentAnimation = null;
    let animationConfig = {
        targets: '.animated-box',
        translateX: 0,
        translateY: 0,
        translateZ: 0,
        scaleX: 1,
        scaleY: 1,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        skewX: 0,
        skewY: 0,
        opacity: 1,
        backgroundColor: '#00d4ff',
        color: '#ffffff',
        borderColor: '#39ff14',
        duration: 1000,
        delay: 0,
        endDelay: 0,
        loop: 1,
        direction: 'normal',
        easing: 'easeInOutQuad',
        staggerValue: 0,
        staggerFrom: 'first'
    };

    const presets = {
        fadeIn: {
            opacity: [0, 1],
            duration: 1000,
            easing: 'easeInOutQuad'
        },
        fadeOut: {
            opacity: [1, 0],
            duration: 1000,
            easing: 'easeInOutQuad'
        },
        slideInLeft: {
            translateX: [-300, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutCubic'
        },
        slideInRight: {
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutCubic'
        },
        slideInUp: {
            translateY: [300, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutCubic'
        },
        slideInDown: {
            translateY: [-300, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutCubic'
        },
        bounceIn: {
            scale: [0, 1],
            opacity: [0, 1],
            duration: 1000,
            easing: 'easeOutBounce'
        },
        bounceOut: {
            scale: [1, 0],
            opacity: [1, 0],
            duration: 800,
            easing: 'easeInBack'
        },
        flipInX: {
            rotateX: [90, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutCubic'
        },
        flipInY: {
            rotateY: [90, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutCubic'
        },
        zoomIn: {
            scale: [0.3, 1],
            opacity: [0, 1],
            duration: 600,
            easing: 'easeOutCubic'
        },
        zoomOut: {
            scale: [1, 0.3],
            opacity: [1, 0],
            duration: 600,
            easing: 'easeInCubic'
        },
        pulse: {
            scale: [1, 1.1, 1],
            duration: 1000,
            loop: true,
            easing: 'easeInOutSine'
        },
        shake: {
            translateX: [0, -10, 10, -10, 10, 0],
            duration: 800,
            easing: 'easeInOutSine'
        },
        tada: {
            scale: [1, 0.9, 1.1, 1.1, 1],
            rotateZ: [0, -3, 3, -3, 0],
            duration: 1000,
            easing: 'easeInOutSine'
        },
        wobble: {
            translateX: [0, -25, 20, -15, 10, -5, 0],
            rotateZ: [0, -5, 3, -3, 2, -1, 0],
            duration: 1000,
            easing: 'easeInOutSine'
        },
        swing: {
            rotateZ: [0, 15, -10, 5, -5, 0],
            transformOrigin: 'top center',
            duration: 1000,
            easing: 'easeInOutSine'
        },
        jackInTheBox: {
            opacity: [0, 1],
            scale: [0.1, 1],
            rotateZ: [30, 0],
            duration: 1000,
            easing: 'easeOutBack'
        },
        lightSpeedIn: {
            translateX: [100, 0],
            skewX: [-30, 0],
            opacity: [0, 1],
            duration: 600,
            easing: 'easeOutCubic'
        },
        lightSpeedOut: {
            translateX: [0, 100],
            skewX: [0, 30],
            opacity: [1, 0],
            duration: 600,
            easing: 'easeInCubic'
        },
        rollIn: {
            opacity: [0, 1],
            translateX: [-100, 0],
            rotateZ: [-120, 0],
            duration: 1000,
            easing: 'easeOutCubic'
        },
        rollOut: {
            opacity: [1, 0],
            translateX: [0, 100],
            rotateZ: [0, 120],
            duration: 1000,
            easing: 'easeInCubic'
        }
    };

    function initializeApp() {
        setupEventListeners();
        setupAccordions();
        updateCodeDisplay();
        loadSavedPresets();
        syncInputs();
    }

    function setupEventListeners() {
        $('#animateBtn').on('click', runAnimation);
        $('#resetBtn').on('click', resetAllControls);
        $('#fullscreenBtn').on('click', toggleFullscreen);
        $('#downloadBtn').on('click', downloadConfig);
        
        $('#playBtn').on('click', runAnimation);
        $('#pauseBtn').on('click', pauseAnimation);
        $('#resetPreviewBtn').on('click', resetPreview);
        $('#fullscreenPreviewBtn').on('click', togglePreviewFullscreen);
        
        $('#copyCodeBtn').on('click', copyCode);
        $('#toggleCodeBtn').on('click', toggleCodeVisibility);
        
        $('#presetSelect').on('change', loadPreset);
        $('#savePresetBtn').on('click', showSavePresetModal);
        $('#loadPresetBtn').on('click', loadCustomPreset);
        $('#exportPresetBtn').on('click', exportPresets);
        $('#importPresetBtn').on('click', importPresets);
        
        $('#elementType').on('change', changeElementType);
        
        $('#sidebarToggle').on('click', toggleSidebar);
        
        $('.slider, .number-input, .text-input, .color-input, .select-input').on('input change', function() {
            updateConfigFromControls();
            updateCodeDisplay();
        });
        
        $('.number-input').on('input', function() {
            const target = $(this).data('target');
            if (target) {
                $(`#${target}`).val($(this).val());
            }
        });
        
        $('.color-input').on('input', function() {
            const target = $(this).attr('id');
            $(`.text-input[data-target="${target}"]`).val($(this).val());
        });
        
        $('.text-input').on('input', function() {
            const target = $(this).data('target');
            if (target && target.includes('Color')) {
                $(`#${target}`).val($(this).val());
            }
        });
        
        $('#infiniteLoop').on('change', function() {
            $('#loop').prop('disabled', $(this).is(':checked'));
        });
        
        setupModalEvents();
    }

    function setupModalEvents() {
        $('#closeSaveModal, #cancelSaveBtn').on('click', hideSavePresetModal);
        $('#confirmSaveBtn').on('click', saveCustomPreset);
        
        $('.modal').on('click', function(e) {
            if (e.target === this) {
                $(this).removeClass('active');
            }
        });
        
        $('#importFileInput').on('change', handleFileImport);
    }

    function setupAccordions() {
        $('.section-header').on('click', function() {
            const section = $(this).data('section');
            const content = $(`#${section}`);
            const isActive = content.hasClass('active');
            
            if (isActive) {
                content.removeClass('active').slideUp(200);
                $(this).removeClass('active');
            } else {
                content.addClass('active').slideDown(200);
                $(this).addClass('active');
            }
        });
        
        $('.section-header').first().click();
    }

    function syncInputs() {
        $('.slider').each(function() {
            const id = $(this).attr('id');
            const value = $(this).val();
            $(`.number-input[data-target="${id}"]`).val(value);
        });
    }

    function updateConfigFromControls() {
        animationConfig.translateX = parseFloat($('#translateX').val()) || 0;
        animationConfig.translateY = parseFloat($('#translateY').val()) || 0;
        animationConfig.translateZ = parseFloat($('#translateZ').val()) || 0;
        animationConfig.scaleX = parseFloat($('#scaleX').val()) || 1;
        animationConfig.scaleY = parseFloat($('#scaleY').val()) || 1;
        animationConfig.rotateX = parseFloat($('#rotateX').val()) || 0;
        animationConfig.rotateY = parseFloat($('#rotateY').val()) || 0;
        animationConfig.rotateZ = parseFloat($('#rotateZ').val()) || 0;
        animationConfig.skewX = parseFloat($('#skewX').val()) || 0;
        animationConfig.skewY = parseFloat($('#skewY').val()) || 0;
        animationConfig.opacity = parseFloat($('#opacity').val()) || 1;
        animationConfig.backgroundColor = $('#backgroundColor').val();
        animationConfig.color = $('#color').val();
        animationConfig.borderColor = $('#borderColor').val();
        animationConfig.duration = parseInt($('#duration').val()) || 1000;
        animationConfig.delay = parseInt($('#delay').val()) || 0;
        animationConfig.endDelay = parseInt($('#endDelay').val()) || 0;
        animationConfig.loop = $('#infiniteLoop').is(':checked') ? true : (parseInt($('#loop').val()) || 1);
        animationConfig.direction = $('#direction').val();
        animationConfig.easing = $('#easing').val();
        animationConfig.staggerValue = parseInt($('#staggerValue').val()) || 0;
        animationConfig.staggerFrom = $('#staggerFrom').val();
    }

    function updateCodeDisplay() {
        const config = { ...animationConfig };
        
        if (config.translateX === 0) delete config.translateX;
        if (config.translateY === 0) delete config.translateY;
        if (config.translateZ === 0) delete config.translateZ;
        if (config.scaleX === 1) delete config.scaleX;
        if (config.scaleY === 1) delete config.scaleY;
        if (config.rotateX === 0) delete config.rotateX;
        if (config.rotateY === 0) delete config.rotateY;
        if (config.rotateZ === 0) delete config.rotateZ;
        if (config.skewX === 0) delete config.skewX;
        if (config.skewY === 0) delete config.skewY;
        if (config.opacity === 1) delete config.opacity;
        if (config.delay === 0) delete config.delay;
        if (config.endDelay === 0) delete config.endDelay;
        if (config.loop === 1) delete config.loop;
        if (config.direction === 'normal') delete config.direction;
        if (config.staggerValue === 0) {
            delete config.staggerValue;
            delete config.staggerFrom;
        }
        
        delete config.targets;
        delete config.staggerFrom;
        
        let code = 'anime({\n  targets: \'.animated-box\'';
        
        Object.keys(config).forEach(key => {
            if (key === 'staggerValue') return;
            
            let value = config[key];
            if (typeof value === 'string' && !value.startsWith('#')) {
                value = `'${value}'`;
            }
            code += `,\n  ${key}: ${value}`;
        });
        
        if (config.staggerValue && config.staggerValue > 0) {
            code += `,\n  stagger: anime.stagger(${config.staggerValue}`;
            if (animationConfig.staggerFrom !== 'first') {
                code += `, { from: '${animationConfig.staggerFrom}' }`;
            }
            code += ')';
        }
        
        code += '\n});';
        
        $('#generatedCode').text(code);
    }

    function runAnimation() {
        if (currentAnimation) {
            currentAnimation.pause();
        }
        
        resetPreview();
        
        const config = { ...animationConfig };
        
        if (config.staggerValue > 0) {
            config.stagger = anime.stagger(config.staggerValue, {
                from: config.staggerFrom
            });
        }
        
        delete config.staggerValue;
        delete config.staggerFrom;
        
        currentAnimation = anime(config);
        
        $('#animateBtn').addClass('loading').prop('disabled', true);
        
        setTimeout(() => {
            $('#animateBtn').removeClass('loading').prop('disabled', false);
        }, config.duration + config.delay + config.endDelay);
    }

    function pauseAnimation() {
        if (currentAnimation) {
            currentAnimation.pause();
        }
    }

    function resetPreview() {
        if (currentAnimation) {
            currentAnimation.pause();
        }
        
        anime({
            targets: '.animated-box',
            translateX: 0,
            translateY: 0,
            translateZ: 0,
            scaleX: 1,
            scaleY: 1,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            skewX: 0,
            skewY: 0,
            opacity: 1,
            backgroundColor: '#00d4ff',
            color: '#ffffff',
            borderColor: '#39ff14',
            duration: 0
        });
    }

    function resetAllControls() {
        $('#translateX, #translateY, #translateZ').val(0);
        $('#scaleX, #scaleY').val(1);
        $('#rotateX, #rotateY, #rotateZ').val(0);
        $('#skewX, #skewY').val(0);
        $('#opacity').val(1);
        $('#backgroundColor').val('#00d4ff');
        $('#color').val('#ffffff');
        $('#borderColor').val('#39ff14');
        $('#duration').val(1000);
        $('#delay, #endDelay').val(0);
        $('#loop').val(1);
        $('#infiniteLoop').prop('checked', false);
        $('#direction').val('normal');
        $('#easing').val('easeInOutQuad');
        $('#staggerValue').val(0);
        $('#staggerFrom').val('first');
        $('#presetSelect').val('');
        
        syncInputs();
        updateConfigFromControls();
        updateCodeDisplay();
        resetPreview();
    }

    function loadPreset() {
        const presetName = $('#presetSelect').val();
        if (!presetName || !presets[presetName]) return;
        
        const preset = presets[presetName];
        
        resetAllControls();
        
        Object.keys(preset).forEach(key => {
            if (key === 'targets') return;
            
            const value = preset[key];
            const $control = $(`#${key}`);
            
            if ($control.length) {
                if (Array.isArray(value)) {
                    $control.val(value[1]);
                } else {
                    $control.val(value);
                }
            }
        });
        
        syncInputs();
        updateConfigFromControls();
        updateCodeDisplay();
    }

    function changeElementType() {
        const type = $('#elementType').val();
        const $element = $('.animated-box');
        
        $element.removeClass('circle text');
        
        if (type === 'circle') {
            $element.addClass('circle');
        } else if (type === 'text') {
            $element.addClass('text');
        }
    }

    function toggleSidebar() {
        $('.sidebar').toggleClass('active');
    }

    function toggleFullscreen() {
        $('body').toggleClass('fullscreen');
    }

    function togglePreviewFullscreen() {
        $('.preview-section').toggleClass('fullscreen');
    }

    function toggleCodeVisibility() {
        const $container = $('#codeContainer');
        const $icon = $('#toggleCodeBtn i');
        
        if ($container.hasClass('hidden')) {
            $container.removeClass('hidden');
            $icon.removeClass('fa-eye-slash').addClass('fa-eye');
        } else {
            $container.addClass('hidden');
            $icon.removeClass('fa-eye').addClass('fa-eye-slash');
        }
    }

    function copyCode() {
        const code = $('#generatedCode').text();
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(code).then(() => {
                showNotification('Código copiado para a área de transferência!');
            });
        } else {
            const textArea = document.createElement('textarea');
            textArea.value = code;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification('Código copiado para a área de transferência!');
        }
    }

    function downloadConfig() {
        const config = {
            ...animationConfig,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };
        
        const blob = new Blob([JSON.stringify(config, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `animescripts-config-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('Configuração baixada com sucesso!');
    }

    function showSavePresetModal() {
        $('#savePresetModal').addClass('active');
        $('#presetName').focus();
    }

    function hideSavePresetModal() {
        $('#savePresetModal').removeClass('active');
        $('#presetName').val('');
    }

    function saveCustomPreset() {
        const name = $('#presetName').val().trim();
        if (!name) {
            showNotification('Por favor, digite um nome para o preset.', 'error');
            return;
        }
        
        const savedPresets = JSON.parse(localStorage.getItem('animescripts-presets') || '{}');
        savedPresets[name] = { ...animationConfig };
        localStorage.setItem('animescripts-presets', JSON.stringify(savedPresets));
        
        updatePresetSelect();
        hideSavePresetModal();
        showNotification(`Preset "${name}" salvo com sucesso!`);
    }

    function loadCustomPreset() {
        const savedPresets = JSON.parse(localStorage.getItem('animescripts-presets') || '{}');
        const presetNames = Object.keys(savedPresets);
        
        if (presetNames.length === 0) {
            showNotification('Nenhum preset personalizado encontrado.', 'warning');
            return;
        }
        
        const selectedPreset = prompt(`Presets disponíveis:\n${presetNames.join('\n')}\n\nDigite o nome do preset para carregar:`);
        
        if (selectedPreset && savedPresets[selectedPreset]) {
            loadPresetData(savedPresets[selectedPreset]);
            showNotification(`Preset "${selectedPreset}" carregado com sucesso!`);
        } else if (selectedPreset) {
            showNotification('Preset não encontrado.', 'error');
        }
    }

    function loadPresetData(presetData) {
        Object.keys(presetData).forEach(key => {
            const $control = $(`#${key}`);
            if ($control.length) {
                $control.val(presetData[key]);
            }
        });
        
        syncInputs();
        updateConfigFromControls();
        updateCodeDisplay();
    }

    function exportPresets() {
        const savedPresets = JSON.parse(localStorage.getItem('animescripts-presets') || '{}');
        
        if (Object.keys(savedPresets).length === 0) {
            showNotification('Nenhum preset personalizado para exportar.', 'warning');
            return;
        }
        
        const blob = new Blob([JSON.stringify(savedPresets, null, 2)], {
            type: 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `animescripts-presets-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('Presets exportados com sucesso!');
    }

    function importPresets() {
        $('#importFileInput').click();
    }

    function handleFileImport(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importedPresets = JSON.parse(e.target.result);
                const savedPresets = JSON.parse(localStorage.getItem('animescripts-presets') || '{}');
                
                Object.assign(savedPresets, importedPresets);
                localStorage.setItem('animescripts-presets', JSON.stringify(savedPresets));
                
                updatePresetSelect();
                showNotification('Presets importados com sucesso!');
            } catch (error) {
                showNotification('Erro ao importar presets. Verifique o arquivo.', 'error');
            }
        };
        reader.readAsText(file);
        
        event.target.value = '';
    }

    function loadSavedPresets() {
        updatePresetSelect();
    }

    function updatePresetSelect() {
        const savedPresets = JSON.parse(localStorage.getItem('animescripts-presets') || '{}');
        const $select = $('#presetSelect');
        
        $select.find('option[data-custom="true"]').remove();
        
        Object.keys(savedPresets).forEach(name => {
            $select.append(`<option value="custom-${name}" data-custom="true">${name} (Personalizado)</option>`);
        });
    }

    function showNotification(message, type = 'success') {
        const notification = $(`
            <div class="notification notification-${type}">
                <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'exclamation'}"></i>
                ${message}
            </div>
        `);
        
        $('body').append(notification);
        
        setTimeout(() => {
            notification.addClass('show');
        }, 100);
        
        setTimeout(() => {
            notification.removeClass('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            $('.modal.active').removeClass('active');
            if ($('.sidebar').hasClass('active')) {
                $('.sidebar').removeClass('active');
            }
        }
        
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'Enter') {
                e.preventDefault();
                runAnimation();
            } else if (e.key === 'r') {
                e.preventDefault();
                resetAllControls();
            }
        }
    });

    initializeApp();
});

$('head').append(`
<style>
.notification {
    position: fixed;
    top: 100px;
    right: 20px;
    background-color: var(--bg-secondary);
    color: var(--text-primary);
    padding: 1rem 1.5rem;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow-lg);
    border-left: 4px solid var(--accent-green);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transform: translateX(100%);
    transition: var(--transition);
    z-index: 1001;
    max-width: 300px;
    font-size: 0.875rem;
}

.notification.notification-error {
    border-left-color: var(--accent-red);
}

.notification.notification-warning {
    border-left-color: var(--accent-yellow);
}

.notification.show {
    transform: translateX(0);
}

@media (max-width: 768px) {
    .notification {
        right: 10px;
        left: 10px;
        max-width: none;
    }
}
</style>
`);

