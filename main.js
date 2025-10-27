  const display = document.getElementById('display');
  const buttons = document.querySelectorAll('button');
  let currentInput = '';

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      if(btn.id === 'clear'){
        currentInput = '';
        display.textContent = '0';
      } else if(btn.id === 'equals'){
        try {
          currentInput = eval(currentInput); // Evaluate the expression
          display.textContent = currentInput;
        } catch {
          display.textContent = 'Error';
        }
      } else if(btn.dataset.num){
        currentInput += btn.dataset.num;
        display.textContent = currentInput;
      } else if(btn.dataset.op){
        currentInput += btn.dataset.op;
        display.textContent = currentInput;
      }
    });
  });
