(() => {
    function addRow() {
        const tbody = document.getElementById('excelTableBody');
        const header = document.getElementById('excelTableHeader');
        if (!tbody || !header) return;

        const colCount = header.cells.length;
        const row = tbody.insertRow();
        for (let i = 0; i < colCount; i++) {
            const cell = row.insertCell();
            const input = document.createElement('input');
            input.type = 'text';
            cell.appendChild(input);
        }
    }

    function addColumn() {
        const header = document.getElementById('excelTableHeader');
        const tbody = document.getElementById('excelTableBody');
        if (!header || !tbody) return;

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

    function initTable() {
        const tbody = document.getElementById('excelTableBody');
        if (!tbody) return;
        tbody.innerHTML = '';
        for (let i = 0; i < 10; i++) {
            addRow();
        }
    }

    function clearTable() {
        if (confirm('确定要清空表格吗？')) {
            initTable();
        }
    }

    function generateRandomData() {
        const geneCount = 20;
        const sampleCount = 8;

        const header = document.getElementById('excelTableHeader');
        const tbody = document.getElementById('excelTableBody');
        if (!header || !tbody) return;

        header.innerHTML = '<th>Gene</th>';
        for (let i = 1; i <= sampleCount; i++) {
            const th = document.createElement('th');
            th.textContent = `Sample${i}`;
            header.appendChild(th);
        }

        tbody.innerHTML = '';

        for (let i = 0; i < geneCount; i++) {
            const row = tbody.insertRow();
            for (let j = 0; j <= sampleCount; j++) {
                const cell = row.insertCell();
                const input = document.createElement('input');
                input.type = 'text';
                input.value = j === 0 ? `Gene${i + 1}` : (Math.random() * 10).toFixed(2);
                cell.appendChild(input);
            }
        }

        alert(`成功生成 ${geneCount} × ${sampleCount} 随机数据！\n点击"生成热图"查看可视化。`);
    }

    function getTableData() {
        const header = document.getElementById('excelTableHeader');
        const tbody = document.getElementById('excelTableBody');
        if (!header || !tbody) return { data: [], rowNames: [], colNames: [] };

        const colNames = [];
        for (let i = 1; i < header.cells.length; i++) {
            colNames.push(header.cells[i].textContent.trim());
        }

        const data = [];
        const rowNames = [];

        for (let row of tbody.rows) {
            const inputs = row.querySelectorAll('input');
            if (!inputs.length) continue;

            const rowData = [];
            const rowName = inputs[0].value.trim();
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

    function handlePaste(e) {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text');
        const rows = pastedData.split('\n').filter(row => row.trim());
        if (!rows.length) return;

        let currentCell = e.target.closest('td') || e.target.closest('th');
        if (!currentCell) return;

        const tbody = document.getElementById('excelTableBody');
        const header = document.getElementById('excelTableHeader');
        if (!tbody || !header) return;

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
            const currentRow = currentCell.parentElement;
            const startColIndex = Array.from(currentRow.cells).indexOf(currentCell);
            const rowIndex = Array.from(tbody.rows).indexOf(currentRow);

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
    }

    document.addEventListener('DOMContentLoaded', () => {
        const table = document.getElementById('excelTable');
        if (table) {
            table.addEventListener('paste', handlePaste);
        }
    });

    window.addRow = addRow;
    window.addColumn = addColumn;
    window.initTable = initTable;
    window.clearTable = clearTable;
    window.generateRandomData = generateRandomData;
    window.getTableData = getTableData;
})();
