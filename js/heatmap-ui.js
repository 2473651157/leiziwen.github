(() => {
    const { setCurrentTab, setColorScheme } = window.heatmapState;

    const cellSizeInput = document.getElementById('cellSize');
    const cellSizeValue = document.getElementById('cellSizeValue');
    if (cellSizeInput && cellSizeValue) {
        cellSizeInput.addEventListener('input', (e) => {
            cellSizeValue.textContent = e.target.value;
        });
    }

    const fontSizeInput = document.getElementById('fontSize');
    const fontSizeValue = document.getElementById('fontSizeValue');
    if (fontSizeInput && fontSizeValue) {
        fontSizeInput.addEventListener('input', (e) => {
            fontSizeValue.textContent = e.target.value;
        });
    }

    function switchTab(tab) {
        setCurrentTab(tab);
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        if (tab === 'excel') {
            document.querySelector('.tab:nth-child(1)')?.classList.add('active');
            document.getElementById('excelTab')?.classList.add('active');
        } else {
            document.querySelector('.tab:nth-child(2)')?.classList.add('active');
            document.getElementById('textTab')?.classList.add('active');
        }
    }

    function selectColorScheme(scheme, evt) {
        setColorScheme(scheme);
        document.querySelectorAll('.color-scheme-option').forEach(opt => {
            opt.classList.remove('active');
        });
        const target = evt?.currentTarget || evt?.target || window.event?.target;
        const activeOption = target?.closest('.color-scheme-option') ||
            Array.from(document.querySelectorAll('.color-scheme-option'))
                .find(opt => opt.textContent.includes(scheme));
        activeOption?.classList.add('active');
    }

    window.switchTab = switchTab;
    window.selectColorScheme = selectColorScheme;
})();
