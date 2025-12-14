(() => {
    const state = {
        currentData: null,
        currentTab: 'excel',
        colorScheme: 'redblue'
    };

    const colorSchemes = {
        redblue: [
            [0, 0, 255],     // 蓝色
            [255, 255, 255], // 白色
            [255, 0, 0]      // 红色
        ],
        greenred: [
            [0, 255, 0],     // 绿色
            [0, 0, 0],       // 黑色
            [255, 0, 0]      // 红色
        ],
        viridis: [
            [68, 1, 84],
            [49, 104, 142],
            [53, 183, 121],
            [253, 231, 36]
        ],
        yellowblue: [
            [255, 255, 0],   // 黄色
            [255, 255, 255], // 白色
            [0, 0, 255]      // 蓝色
        ]
    };

    function setCurrentTab(tab) {
        state.currentTab = tab;
    }

    function setCurrentData(data) {
        state.currentData = data;
    }

    function setColorScheme(scheme) {
        state.colorScheme = scheme;
    }

    function getColor(value, min, max) {
        const colors = colorSchemes[state.colorScheme] || colorSchemes.redblue;
        const safeRange = Math.max(max - min, Number.EPSILON);
        const normalized = (value - min) / safeRange;

        const segments = colors.length - 1;
        const segmentIndex = Math.floor(normalized * segments);
        const segmentProgress = (normalized * segments) - segmentIndex;

        const idx = Math.min(Math.max(segmentIndex, 0), segments - 1);
        const color1 = colors[idx];
        const color2 = colors[Math.min(idx + 1, colors.length - 1)];

        const r = Math.round(color1[0] + (color2[0] - color1[0]) * segmentProgress);
        const g = Math.round(color1[1] + (color2[1] - color1[1]) * segmentProgress);
        const b = Math.round(color1[2] + (color2[2] - color1[2]) * segmentProgress);

        return `rgb(${r},${g},${b})`;
    }

    window.heatmapState = {
        state,
        colorSchemes,
        setCurrentTab,
        setCurrentData,
        setColorScheme,
        getColor
    };
})();
