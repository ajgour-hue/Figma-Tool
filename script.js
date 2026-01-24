// theme 
function themeToggle() {
    const themeBtn = document.querySelector('#theme');

    themeBtn.addEventListener('click', () => {
        document.documentElement.classList.toggle('light');
    });
}
themeToggle();


let selectedElement = null;
const canvas = document.querySelector('.canvas');


//  dragging
let isDragging = false;
let offsetX = 0;
let offsetY = 0;

// resizing.
let isResizing = false;
let resizeDir = '';
let startX, startY, startW, startH, startL, startT;
const MIN_W = 120;
const MIN_H = 30;


// layers panel
const layersList = document.querySelector('#layersList');
let idCount = 0;



//  + rect
function addRectangle() {
 
    const addRectBtn = document.querySelector('#addRect');

    addRectBtn.addEventListener('click', () => {
 idCount++; 
        const rect = document.createElement('div');
rect.dataset.id = idCount;
        rect.style.width = '160px';
        rect.style.height = '100px';
        rect.style.background = '#6366F1';
        rect.style.position = 'absolute';
        rect.style.left = '20px';
        rect.style.top = '20px';
        rect.dataset.type = 'rect';

        // Select rectangle
        rect.addEventListener('click', (e) => {
            e.stopPropagation();
            selectElement(rect);
        });

        // dragging rectangle
        rect.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.stopPropagation();
            selectElement(rect);
            offsetX = e.offsetX;
            offsetY = e.offsetY;
        });

        canvas.appendChild(rect);
        addLayerItem(rect);

        // save directly after adding
        saveProject();
    });
}
addRectangle();


// +text
function addTextBox() {
  idCount++; 
    const addTextBtn = document.querySelector('#addText');

    addTextBtn.addEventListener('click', () => {
idCount++; 
        const textBox = document.createElement('div');
        textBox.dataset.id = idCount;
        textBox.style.width = '120px';
        textBox.style.height = '80px';
        textBox.style.position = 'absolute';
        textBox.style.left = '20px';
        textBox.style.top = '20px';
        textBox.contentEditable = 'true';
        textBox.textContent = 'Text here';
        textBox.style.border = '1px solid #ccc';
        textBox.style.padding = '8px';
        textBox.style.border = 'none';
        textBox.dataset.type = 'text';

        // select text box
        textBox.addEventListener('click', (e) => {
            e.stopPropagation();
            selectElement(textBox);
        });

        // dragging text box
        textBox.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.stopPropagation();
            selectElement(textBox);
            offsetX = e.offsetX;
            offsetY = e.offsetY;
        });

        canvas.appendChild(textBox);
        addLayerItem(textBox);

        // save directly after adding
        saveProject();
    });
}
addTextBox();



// properties panel elements
function selectElement(el) {

    if (selectedElement) {
        selectedElement.classList.remove('selected');
        selectedElement.layerItem?.classList.remove('active-layer');
        selectedElement.querySelectorAll('.resize').forEach(h => h.remove());
    }

    selectedElement = el;
    el.classList.add('selected');
    el.layerItem?.classList.add('active-layer');

    ['br','bl','tr','tl'].forEach(dir => {
        const h = document.createElement('div');
        h.className = 'resize ' + dir;

        h.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            isResizing = true;
            resizeDir = dir;

            startX = e.pageX;
            startY = e.pageY;
            startW = el.offsetWidth;
            startH = el.offsetHeight;
            startL = el.offsetLeft;
            startT = el.offsetTop;
        });

        el.appendChild(h);
    });

    // properties update
    propWidth.value = el.offsetWidth;
    propHeight.value = el.offsetHeight;
}


// deselect on canvas click
canvas.addEventListener('click', () => {
    if (selectedElement) {
        selectedElement.classList.remove('selected');
        selectedElement.layerItem?.classList.remove('active-layer');
        selectedElement.querySelectorAll('.resize').forEach(h => h.remove());
        selectedElement = null;
    }
});

// dragging 
document.addEventListener('mousemove', (e) => {
    if (!isDragging || !selectedElement) return;

    let x = e.pageX - canvas.offsetLeft - offsetX;
    let y = e.pageY - canvas.offsetTop - offsetY;

    // boundaries
    x = Math.max(0, Math.min(x, canvas.offsetWidth - selectedElement.offsetWidth));
    y = Math.max(0, Math.min(y, canvas.offsetHeight - selectedElement.offsetHeight));

    selectedElement.style.left = x + 'px';
    selectedElement.style.top  = y + 'px';
});



// resizing
document.addEventListener('mousemove', (e) => {
    if (!isResizing || !selectedElement) return;

    let dx = e.pageX - startX;
    let dy = e.pageY - startY;

    let newW = startW;
    let newH = startH;
    let newL = startL;
    let newT = startT;

    if (resizeDir.includes('r')) newW = startW + dx;
    if (resizeDir.includes('l')) { newW = startW - dx; newL = startL + dx; }
    if (resizeDir.includes('b')) newH = startH + dy;
    if (resizeDir.includes('t')) { newH = startH - dy; newT = startT + dy; }

    newW = Math.max(MIN_W, newW);
    newH = Math.max(MIN_H, newH);

    if (newL + newW > canvas.offsetWidth)  newW = canvas.offsetWidth - newL;
    if (newT + newH > canvas.offsetHeight) newH = canvas.offsetHeight - newT;

    selectedElement.style.width  = newW + 'px';
    selectedElement.style.height = newH + 'px';
    selectedElement.style.left   = newL + 'px';
    selectedElement.style.top    = newT + 'px';

    propWidth.value  = newW;
    propHeight.value = newH;
});


// mouse up
document.addEventListener('mouseup', () => {
    isDragging = false;
    isResizing = false;
    resizeDir = '';
    saveProject();
});


// delete
function deleteSelectedElement() {
    document.querySelector('#deleteBtn').addEventListener('click', () => {
    if (selectedElement) {
        selectedElement.layerItem?.remove();
        selectedElement.remove();
        selectedElement = null;
        saveProject();
    }
});
}
deleteSelectedElement();


// properties panel elements
function updateProperties() {
    propWidth.addEventListener('input', () => {
    if (!selectedElement || propWidth.value <= 0) return;
    selectedElement.style.width = propWidth.value + 'px';
});

propHeight.addEventListener('input', () => {
    if (!selectedElement || propHeight.value <= 0) return;
    selectedElement.style.height = propHeight.value + 'px';
});

propBg.addEventListener('input', () => {
    if (!selectedElement) return;
    selectedElement.style.background = propBg.value;
    propBgProperty.value = propBg.value;
});

propRot.addEventListener('input', () => {
    if (!selectedElement) return;
    selectedElement.style.transform = `rotate(${propRot.value}deg)`;
});

propText.addEventListener('input', () => {
    if (!selectedElement) return;
    selectedElement.textContent = propText.value;
});

}
updateProperties();


// ket input
function handleKeyInput() {
    
document.addEventListener('keydown', (e) => {
    if (!selectedElement) return;

    if (
        document.activeElement.isContentEditable ||
        ['INPUT','TEXTAREA'].includes(document.activeElement.tagName)
    ) return;

    let step = 5;
    let left = parseInt(selectedElement.style.left) || 0;
    let top  = parseInt(selectedElement.style.top)  || 0;

    if (e.key === 'Delete') {
        selectedElement.layerItem?.remove();
        selectedElement.remove();
        selectedElement = null;
        saveProject();
        return;
    }

    if (e.key === 'ArrowLeft')  left -= step;
    if (e.key === 'ArrowRight') left += step;
    if (e.key === 'ArrowUp')    top  -= step;
    if (e.key === 'ArrowDown')  top  += step;

    left = Math.max(0, Math.min(left, canvas.offsetWidth - selectedElement.offsetWidth));
    top  = Math.max(0, Math.min(top,  canvas.offsetHeight - selectedElement.offsetHeight));

    selectedElement.style.left = left + 'px';
    selectedElement.style.top  = top  + 'px';
});

}
handleKeyInput();



// layers panel
function addLayerItem(el) {
    const layer = document.createElement('div');
    layer.className = 'layer-item';
    layer.textContent =
  (el.dataset.type === 'rect' ? 'Rectangle ' : 'Text ') + el.dataset.id;

    layer.el = el;
    el.layerItem = layer;

    layer.addEventListener('click', () => selectElement(el));

    layersList.appendChild(layer);

    
}


// load
function saveProject() {
    localStorage.setItem('designProject', canvas.innerHTML);
}

function loadProject() {
    const data = localStorage.getItem('designProject');
    if (!data) return;

    canvas.innerHTML = '';
    layersList.innerHTML = '';

    canvas.insertAdjacentHTML('beforeend', data);

    canvas.querySelectorAll('div').forEach(el => {
        el.addEventListener('click', e => {
            e.stopPropagation();
            selectElement(el);
        });

        el.addEventListener('mousedown', e => {
            isDragging = true;
            selectElement(el);
            offsetX = e.offsetX;
            offsetY = e.offsetY;
        });

        addLayerItem(el);
        
    });

    idCount = 0;
canvas.querySelectorAll('[data-id]').forEach(el => {
  const id = parseInt(el.dataset.id);
  if (id > idCount) idCount = id;
});
}

window.addEventListener('load', loadProject);


function movinUpDown(){
    
const moveUpBtn = document.querySelector('#moveUp');
const moveDownBtn = document.querySelector('#moveDown');

/* ===== MOVE UP ===== */
moveUpBtn.addEventListener('click', () => {
  if (!selectedElement) return;

  const next = selectedElement.nextElementSibling;
  if (next) {
    canvas.insertBefore(next, selectedElement);
    moveLayerItem(selectedElement, 'up');
    saveProject();
  }
});

/* ===== MOVE DOWN ===== */
moveDownBtn.addEventListener('click', () => {
  if (!selectedElement) return;

  const prev = selectedElement.previousElementSibling;
  if (prev) {
    canvas.insertBefore(selectedElement, prev);
    moveLayerItem(selectedElement, 'down');
    saveProject();
  }
});

}
movinUpDown();



document.querySelector('#exportJson').addEventListener('click', exportJSON);

// EXPORT JSON
function exportJSON() {
    const data = {
        canvas: canvas.innerHTML
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });

    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'design.json';
    a.click();
}


document.querySelector('#exportHtml').addEventListener('click', exportHTML);

// EXPORT HTML
function exportHTML() {
    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Exported Design</title>
<style>
body { margin:0; padding:20px; }
.canvas { position:relative; width:800px; height:500px; border:1px solid #ccc; }
</style>
</head>
<body>
<div class="canvas">
${canvas.innerHTML}
</div>
</body>
</html>
`;

    const blob = new Blob([html], { type: 'text/html' });

    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'design.html';
    a.click();
}



