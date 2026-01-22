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


// add rectangle
function addRectangle() {

    const addRectBtn = document.querySelector('#addRect');

    addRectBtn.addEventListener('click', () => {

        const rect = document.createElement('div');



        rect.style.width = '120px';
        rect.style.height = '80px';
        rect.style.background = '#fbc531';
        rect.style.position = 'absolute';
        rect.style.left = '50%';
        rect.style.top = '50%';
        rect.style.transform = 'translate(-50%, -50%)';

        rect.addEventListener('click', (e) => {
            e.stopPropagation();
             selectElement (rect);
        });
        
        canvas.appendChild(rect);
    });

}
addRectangle();

// add text
function addTextBox() {
    const canvas = document.querySelector('.canvas');
    const addTextBtn = document.querySelector('#addText');      
    addTextBtn.addEventListener('click', () => {

        const textBox = document.createElement('div');  

        textBox.style.width = '120px';
        textBox.style.height = '80px';
        textBox.style.position = 'absolute';
        textBox.style.left = '50%';
        textBox.style.top = '50%';
        textBox.style.transform = 'translate(-50%, -50%)';
        textBox.contentEditable = 'true';
        textBox.textContent = 'Text here';
        textBox.style.border = '1px solid #ccc';
        textBox.style.padding = '8px';
         textBox.addEventListener('click', (e) => {
      e.stopPropagation();
      selectElement(textBox);
    });


        canvas.appendChild(textBox);
    });         
}
addTextBox();


// select element
function selectElement(el) {
  if (selectedElement) {
    selectedElement.classList.remove('selected');
  }
  selectedElement = el;
  selectedElement.classList.add('selected');
}

canvas.addEventListener('click', () => {
  if (selectedElement) {
    selectedElement.classList.remove('selected');
    selectedElement = null;
  }
});