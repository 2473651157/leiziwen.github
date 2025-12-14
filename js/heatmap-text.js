(() => {
    function parseTextData() {
        const textArea = document.getElementById('dataInput');
        if (!textArea) return { data: [], rowNames: [], colNames: [] };

        const text = textArea.value.trim();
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

    function bindFileInput() {
        const fileInput = document.getElementById('fileInput');
        if (!fileInput) return;

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            Papa.parse(file, {
                complete: (results) => {
                    const csvText = results.data.map(row => row.join(',')).join('\n');
                    const textArea = document.getElementById('dataInput');
                    if (textArea) {
                        textArea.value = csvText;
                    }
                    alert('文件导入成功！');
                },
                error: (error) => {
                    alert('文件解析失败：' + error.message);
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', bindFileInput);

    window.parseTextData = parseTextData;
})();
