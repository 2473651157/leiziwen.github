let currentData = null;
let currentTab = 'excel';
let colorScheme = 'redblue';

// 配色方案定义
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

// 更新滑块显示值
document.getElementById('cellSize').addEventListener('input', (e) => {
    document.getElementById('cellSizeValue').textContent = e.target.value;
});
document.getElementById('fontSize').addEventListener('input', (e) => {
    document.getElementById('fontSizeValue').textContent = e.target.value;
});

// 切换标签页
function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    if (tab === 'excel') {
        document.querySelector('.tab:nth-child(1)').classList.add('active');
        document.getElementById('excelTab').classList.add('active');
    } else {
        document.querySelector('.tab:nth-child(2)').classList.add('active');
        document.getElementById('textTab').classList.add('active');
    }
}

// 选择配色方案
function selectColorScheme(scheme) {
    colorScheme = scheme;
    document.querySelectorAll('.color-scheme-option').forEach(opt => {
        opt.classList.remove('active');
    });
    event.target.closest('.color-scheme-option').classList.add('active');
}

// 初始化表格
function initTable() {
    const tbody = document.getElementById('excelTableBody');
    tbody.innerHTML = '';
    for (let i = 0; i < 10; i++) {
        addRow();
    }
}

// 添加行
function addRow() {
    const tbody = document.getElementById('excelTableBody');
    const header = document.getElementById('excelTableHeader');
    const colCount = header.cells.length;

    const row = tbody.insertRow();
    for (let i = 0; i < colCount; i++) {
        const cell = row.insertCell();
        const input = document.createElement('input');
        input.type = 'text';
        cell.appendChild(input);
    }
}

// 添加列
function addColumn() {
    const header = document.getElementById('excelTableHeader');
    const tbody = document.getElementById('excelTableBody');

    const th = document.createElement('th');
    th.textContent = `Sample${header.cells.length}`;
    header.appendChild(th);

    for (let row of tbody.rows) {
        const cell = row.insertCell();
        const input = document.createElement('input');
        input.type = 'text';
        cell.appendChild(input);
    }
}

// 清空表格
function clearTable() {
    if (confirm('确定要清空表格吗？')) {
        initTable();
    }
}

// 生成随机数据
function generateRandomData() {
    const geneCount = 20;
    const sampleCount = 8;

    const header = document.getElementById('excelTableHeader');
    header.innerHTML = '<th>Gene</th>';
    for (let i = 1; i <= sampleCount; i++) {
        const th = document.createElement('th');
        th.textContent = `Sample${i}`;
        header.appendChild(th);
    }

    const tbody = document.getElementById('excelTableBody');
    tbody.innerHTML = '';

    for (let i = 0; i < geneCount; i++) {
        const row = tbody.insertRow();

        for (let j = 0; j <= sampleCount; j++) {
            const cell = row.insertCell();
            const input = document.createElement('input');
            input.type = 'text';

            if (j === 0) {
                input.value = `Gene${i + 1}`;
            } else {
                const value = (Math.random() * 10).toFixed(2);
                input.value = value;
            }

            cell.appendChild(input);
        }
    }

    alert(`成功生成 ${geneCount} × ${sampleCount} 随机数据！\n点击"生成热图"查看可视化。`);
}

// 处理粘贴事件
document.addEventListener('DOMContentLoaded', () => {
    const table = document.getElementById('excelTable');

    table.addEventListener('paste', (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text');
        const rows = pastedData.split('\n').filter(row => row.trim());

        let currentCell = e.target.closest('td') || e.target.closest('th');
        if (!currentCell) return;

        const tbody = document.getElementById('excelTableBody');
        const header = document.getElementById('excelTableHeader');

        if (currentCell.tagName === 'TH') {
            const firstRow = rows[0].split('\t');

            header.innerHTML = '';
            firstRow.forEach(value => {
                const th = document.createElement('th');
                th.textContent = value.trim() || 'Column';
                header.appendChild(th);
            });

            tbody.innerHTML = '';
            const dataRows = rows.slice(1);

            dataRows.forEach(rowData => {
                const cells = rowData.split('\t');
                const row = tbody.insertRow();

                cells.forEach(cellData => {
                    const cell = row.insertCell();
                    const input = document.createElement('input');
                    input.type = 'text';
                    input.value = cellData.trim();
                    cell.appendChild(input);
                });
            });
        } else {
            let currentRow = currentCell.parentElement;
            let startColIndex = Array.from(currentRow.cells).indexOf(currentCell);
            let rowIndex = Array.from(tbody.rows).indexOf(currentRow);

            while (tbody.rows.length < rowIndex + rows.length) {
                addRow();
            }

            rows.forEach((rowData, i) => {
                const cells = rowData.split('\t');
                const targetRow = tbody.rows[rowIndex + i];

                cells.forEach((cellData, j) => {
                    const targetColIndex = startColIndex + j;
                    if (targetColIndex < targetRow.cells.length) {
                        const input = targetRow.cells[targetColIndex].querySelector('input');
                        if (input) {
                            input.value = cellData.trim();
                        }
                    }
                });
            });
        }

        alert('数据粘贴成功！');
    });
});

// 从表格获取数据
function getTableData() {
    const header = document.getElementById('excelTableHeader');
    const tbody = document.getElementById('excelTableBody');

    const colNames = [];
    for (let i = 1; i < header.cells.length; i++) {
        colNames.push(header.cells[i].textContent.trim());
    }

    const data = [];
    const rowNames = [];

    for (let row of tbody.rows) {
        const inputs = row.querySelectorAll('input');
        const rowData = [];

        let rowName = inputs[0].value.trim();
        if (!rowName) continue;

        rowNames.push(rowName);

        for (let i = 1; i < inputs.length; i++) {
            const value = parseFloat(inputs[i].value);
            rowData.push(isNaN(value) ? 0 : value);
        }

        if (rowData.length > 0) {
            data.push(rowData);
        }
    }

    return { data, rowNames, colNames };
}

// 从文本解析数据
function parseTextData() {
    const text = document.getElementById('dataInput').value.trim();
    if (!text) return { data: [], rowNames: [], colNames: [] };

    const lines = text.split('\n').filter(line => line.trim());
    if (lines.length < 2) return { data: [], rowNames: [], colNames: [] };

    const colNames = lines[0].split(',').slice(1).map(s => s.trim());

    const data = [];
    const rowNames = [];

    for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(',').map(s => s.trim());
        if (parts.length > 1) {
            rowNames.push(parts[0]);
            const rowData = parts.slice(1).map(v => {
                const num = parseFloat(v);
                return isNaN(num) ? 0 : num;
            });
            data.push(rowData);
        }
    }

    return { data, rowNames, colNames };
}

// 获取颜色
function getColor(value, min, max) {
    const colors = colorSchemes[colorScheme];
    const normalized = (value - min) / (max - min);

    const segments = colors.length - 1;
    const segmentIndex = Math.floor(normalized * segments);
    const segmentProgress = (normalized * segments) - segmentIndex;

    const idx = Math.min(segmentIndex, segments - 1);
    const color1 = colors[idx];
    const color2 = colors[Math.min(idx + 1, colors.length - 1)];

    const r = Math.round(color1[0] + (color2[0] - color1[0]) * segmentProgress);
    const g = Math.round(color1[1] + (color2[1] - color1[1]) * segmentProgress);
    const b = Math.round(color1[2] + (color2[2] - color1[2]) * segmentProgress);

    return `rgb(${r},${g},${b})`;
}

// 生成热图
function generatePlot() {
    const parsed = currentTab === 'excel' ? getTableData() : parseTextData();

    if (!parsed.data || parsed.data.length === 0) {
        alert('请输入有效数据！');
        return;
    }

    currentData = parsed;
    const { data, rowNames, colNames } = parsed;

    const title = document.getElementById('plotTitle').value;
    const cellSize = parseInt(document.getElementById('cellSize').value);
    const fontSize = parseInt(document.getElementById('fontSize').value);
    const showValues = document.getElementById('showValues').checked;
    const showGrid = document.getElementById('showGrid').checked;

    const plotDiv = document.getElementById('heatmapPlot');

    const rowCount = data.length;
    const colCount = data[0].length;

    const labelWidth = 100;
    const labelHeight = 60;
    const width = labelWidth + colCount * cellSize;
    const height = labelHeight + rowCount * cellSize;

    let html = `<div class="plot-title">${title}</div>`;
    html += `<canvas id="heatmapCanvas" width="${width}" height="${height}"></canvas>`;

    // 添加颜色条
    const allValues = data.flat();
    const minVal = Math.min(...allValues);
    const maxVal = Math.max(...allValues);

    html += '<div class="color-scale">';
    html += '<canvas id="colorBar" width="300" height="30"></canvas>';
    html += `<div class="color-labels"><span>${minVal.toFixed(2)}</span><span>${maxVal.toFixed(2)}</span></div>`;
    html += '</div>';

    plotDiv.innerHTML = html;

    // 绘制热图
    const canvas = document.getElementById('heatmapCanvas');
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, width, height);

    // 绘制单元格
    for (let i = 0; i < rowCount; i++) {
        for (let j = 0; j < colCount; j++) {
            const value = data[i][j];
            const x = labelWidth + j * cellSize;
            const y = labelHeight + i * cellSize;

            ctx.fillStyle = getColor(value, minVal, maxVal);
            ctx.fillRect(x, y, cellSize, cellSize);

            if (showGrid) {
                ctx.strokeStyle = '#ddd';
                ctx.lineWidth = 0.5;
                ctx.strokeRect(x, y, cellSize, cellSize);
            }

            if (showValues && cellSize >= 25) {
                ctx.fillStyle = '#000';
                ctx.font = `${Math.min(fontSize, cellSize / 3)}px Arial`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(value.toFixed(1), x + cellSize / 2, y + cellSize / 2);
            }
        }
    }

    // 绘制行标签
    ctx.fillStyle = '#000';
    ctx.font = `${fontSize}px Arial`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < rowCount; i++) {
        const y = labelHeight + i * cellSize + cellSize / 2;
        ctx.fillText(rowNames[i], labelWidth - 5, y);
    }

    // 绘制列标签
    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    for (let j = 0; j < colCount; j++) {
        const x = labelWidth + j * cellSize + cellSize / 2;
        ctx.translate(x, labelHeight - 5);
        ctx.rotate(-Math.PI / 4);
        ctx.fillText(colNames[j], 0, 0);
        ctx.rotate(Math.PI / 4);
        ctx.translate(-x, -(labelHeight - 5));
    }
    ctx.restore();

    // 绘制颜色条
    const colorBarCanvas = document.getElementById('colorBar');
    if (colorBarCanvas) {
        const colorCtx = colorBarCanvas.getContext('2d');
        const barWidth = 300;
        const barHeight = 30;

        for (let i = 0; i < barWidth; i++) {
            const value = minVal + (maxVal - minVal) * (i / barWidth);
            colorCtx.fillStyle = getColor(value, minVal, maxVal);
            colorCtx.fillRect(i, 0, 1, barHeight);
        }

        colorCtx.strokeStyle = '#000';
        colorCtx.lineWidth = 1;
        colorCtx.strokeRect(0, 0, barWidth, barHeight);
    }
}

function exportPNG() {
    if (!currentData) {
        alert('请先生成热图！');
        return;
    }
    const plot = document.getElementById('heatmapPlot');
    html2canvas(plot, {
        backgroundColor: '#ffffff',
        scale: 2
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'heatmap.png';
        link.href = canvas.toDataURL();
        link.click();
    });
}

function exportSVG() {
    if (!currentData) {
        alert('请先生成热图！');
        return;
    }

    const { data, rowNames, colNames } = currentData;
    const cellSize = parseInt(document.getElementById('cellSize').value);
    const fontSize = parseInt(document.getElementById('fontSize').value);
    const showValues = document.getElementById('showValues').checked;
    const showGrid = document.getElementById('showGrid').checked;

    const rowCount = data.length;
    const colCount = data[0].length;

    const labelWidth = 100;
    const labelHeight = 60;
    const width = labelWidth + colCount * cellSize;
    const height = labelHeight + rowCount * cellSize;

    // 计算数值范围
    const allValues = data.flat();
    const minVal = Math.min(...allValues);
    const maxVal = Math.max(...allValues);

    let svgContent = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <!-- Background -->
    <rect width="${width}" height="${height}" fill="white"/>

    <!-- Heatmap cells -->`;

    // 绘制单元格
    for (let i = 0; i < rowCount; i++) {
        for (let j = 0; j < colCount; j++) {
            const value = data[i][j];
            const x = labelWidth + j * cellSize;
            const y = labelHeight + i * cellSize;
            const color = getColor(value, minVal, maxVal);

            svgContent += `
    <rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" fill="${color}"${showGrid ? ' stroke="#ddd" stroke-width="0.5"' : ''}/>`;

            if (showValues && cellSize >= 25) {
                const textFontSize = Math.min(fontSize, cellSize / 3);
                svgContent += `
    <text x="${x + cellSize / 2}" y="${y + cellSize / 2}" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="${textFontSize}" fill="#000">${value.toFixed(1)}</text>`;
            }
        }
    }

    svgContent += `

    <!-- Row labels -->
    <g font-family="Arial" font-size="${fontSize}" fill="#000">`;

    // 绘制行标签
    for (let i = 0; i < rowCount; i++) {
        const y = labelHeight + i * cellSize + cellSize / 2;
        svgContent += `
        <text x="${labelWidth - 5}" y="${y}" text-anchor="end" dominant-baseline="middle">${rowNames[i]}</text>`;
    }

    svgContent += `
    </g>

    <!-- Column labels -->
    <g font-family="Arial" font-size="${fontSize}" fill="#000">`;

    // 绘制列标签（旋转45度）
    for (let j = 0; j < colCount; j++) {
        const x = labelWidth + j * cellSize + cellSize / 2;
        svgContent += `
        <text x="${x}" y="${labelHeight - 5}" text-anchor="start" transform="rotate(-45, ${x}, ${labelHeight - 5})">${colNames[j]}</text>`;
    }

    svgContent += `
    </g>
</svg>`;

    // 下载SVG
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'heatmap.svg';
    link.click();
    URL.revokeObjectURL(link.href);
}

function exportCSV() {
    if (!currentData) {
        alert('请先生成热图！');
        return;
    }

    const { data, rowNames, colNames } = currentData;
    let csv = ',' + colNames.join(',') + '\n';

    data.forEach((row, i) => {
        csv += rowNames[i] + ',' + row.join(',') + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'heatmap_data.csv';
    link.click();
}

// 文件导入
document.getElementById('fileInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        Papa.parse(file, {
            complete: (results) => {
                const csvText = results.data.map(row => row.join(',')).join('\n');
                document.getElementById('dataInput').value = csvText;
                alert('文件导入成功！');
            },
            error: (error) => {
                alert('文件解析失败：' + error.message);
            }
        });
    }
});

// 页面加载时初始化
window.addEventListener('load', () => {
    initTable();

    // 加载示例数据
    const exampleRows = [
        ['BRCA1', '8.5', '9.2', '7.8', '8.9'],
        ['TP53', '6.2', '7.1', '6.8', '7.5'],
        ['MYC', '5.5', '6.2', '5.9', '6.4'],
        ['EGFR', '4.8', '5.5', '5.2', '5.7'],
        ['KRAS', '3.2', '3.8', '3.5', '4.1'],
        ['PIK3CA', '2.5', '3.1', '2.8', '3.3'],
        ['PTEN', '1.8', '2.4', '2.1', '2.6'],
        ['AKT1', '1.2', '1.8', '1.5', '2.0']
    ];

    const tbody = document.getElementById('excelTableBody');
    exampleRows.forEach((rowData, i) => {
        const row = tbody.rows[i];
        if (row) {
            rowData.forEach((value, j) => {
                const input = row.cells[j].querySelector('input');
                if (input) input.value = value;
            });
        }
    });

    // 文本模式示例数据
    const exampleData = `Gene,Sample1,Sample2,Sample3,Sample4
BRCA1,8.5,9.2,7.8,8.9
TP53,6.2,7.1,6.8,7.5
MYC,5.5,6.2,5.9,6.4
EGFR,4.8,5.5,5.2,5.7
KRAS,3.2,3.8,3.5,4.1
PIK3CA,2.5,3.1,2.8,3.3
PTEN,1.8,2.4,2.1,2.6
AKT1,1.2,1.8,1.5,2.0`;
    document.getElementById('dataInput').value = exampleData;
});
