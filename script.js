document.addEventListener('DOMContentLoaded', () => {
    const inventoryTableBody = document.querySelector('#inventoryTable tbody');
    const sortBtn = document.getElementById('sortBtn');
    const clearColumnsBtn = document.getElementById('clearColumnsBtn');
    const saveBtn = document.getElementById('saveBtn');
    const btnCheck = document.getElementById('modeCheck');
    const btnCross = document.getElementById('modeCross');

    let currentMode = null; // Puede ser 'check', 'cross' o null
    let inventoryData = [];

    // Crear 150 filas iniciales
    for (let i = 1; i <= 150; i++) {
        inventoryData.push({
            product: `Producto ${i}`,
            vals: Array(15).fill('')
        });
    }

        function renderTable() {
        inventoryTableBody.innerHTML = '';
        inventoryData.forEach((item, rowIndex) => {
            const row = inventoryTableBody.insertRow();
            
            // --- COLUMNA PRODUCTO (AHORA EDITABLE) ---
            const pCell = row.insertCell();
            pCell.textContent = item.product;
            pCell.setAttribute('contenteditable', 'true'); // <--- Esto permite editar el nombre
            pCell.style.fontWeight = "bold";
            pCell.style.backgroundColor = "#fff9c4"; // Un color amarillento suave para indicar que es editable

            // Guardar el nombre del producto cuando dejes de escribir
            pCell.addEventListener('blur', (e) => {
                inventoryData[rowIndex].product = e.target.innerText;
            });

            // --- COLUMNAS 1 A 15 ---
            item.vals.forEach((val, colIndex) => {
                const cell = row.insertCell();
                cell.dataset.row = rowIndex;
                cell.dataset.col = colIndex;
                cell.setAttribute('contenteditable', 'true');
                
                updateCellDisplay(cell, val);

                // Lógica de tocar para poner ✔ o ✘
                cell.addEventListener('click', () => {
                    if (currentMode === 'check') {
                        item.vals[colIndex] = '✔';
                        updateCellDisplay(cell, '✔');
                    } else if (currentMode === 'cross') {
                        item.vals[colIndex] = '✘';
                        updateCellDisplay(cell, '✘');
                    }
                });

                // Guardar datos normales
                cell.addEventListener('blur', (e) => {
                    if (!currentMode) {
                        item.vals[colIndex] = e.target.innerText;
                    }
                });
            });
        });
    }
    

    function updateCellDisplay(cell, value) {
        if (value === '✔') {
            cell.innerHTML = '<span class="check-icon" style="color:green; font-weight:bold;">✔</span>';
        } else if (value === '✘') {
            cell.innerHTML = '<span class="cross-icon" style="color:red; font-weight:bold;">✘</span>';
        } else {
            cell.textContent = value;
        }
    }

    // Lógica de los botones de modo
    btnCheck.addEventListener('click', () => {
        currentMode = (currentMode === 'check') ? null : 'check';
        updateButtonStyles();
    });

    btnCross.addEventListener('click', () => {
        currentMode = (currentMode === 'cross') ? null : 'cross';
        updateButtonStyles();
    });

    function updateButtonStyles() {
        btnCheck.classList.toggle('active', currentMode === 'check');
        btnCross.classList.toggle('active', currentMode === 'cross');
        // Cambiar cursor para indicar que estamos en modo "marcar"
        document.body.style.cursor = currentMode ? 'crosshair' : 'default';
    }

    // Ordenar A-Z
    sortBtn.addEventListener('click', () => {
        inventoryData.sort((a, b) => a.product.localeCompare(b.product));
        renderTable();
    });

    // Limpiar solo columnas 1-15 (Producto intacto)
    clearColumnsBtn.addEventListener('click', () => {
        if(confirm("¿Limpiar todos los datos de las columnas 1 a 15?")) {
            inventoryData.forEach(item => item.vals.fill(''));
            renderTable();
        }
    });

    // Descargar CSV
    saveBtn.addEventListener('click', () => {
        let csv = "PRODUCTO,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15\n";
        inventoryData.forEach(row => {
            csv += row.product + "," + row.vals.join(",") + "\n";
        });
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('href', url);
        a.setAttribute('download', 'inventario.csv');
        a.click();
    });

    renderTable();
});
