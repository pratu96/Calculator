function Solve(val) {
   var v = document.getElementById('res');

   // Operators list
   const operators = ['+', '-', 'x', '/', '%', '.'];

   // If first character is an operator → show error
   if (v.value === '' && operators.includes(val)) {
      alert("Please enter a number first!");
      return;
   }

   // Prevent two operators together
   const lastChar = v.value.slice(-1);
   if (operators.includes(lastChar) && operators.includes(val)) {
      alert("Invalid input! Two operators not allowed together.");
      return;
   }

   v.value += val;
}

function Result() {
   var num1 = document.getElementById('res').value;

   // Check if expression starts with operator
   if (/^[+\-x*/%.]/.test(num1)) {
      alert("Expression cannot start with an operator!");
      return;
   }

   try {
      var num2 = eval(num1.replace('x', '*'));
      document.getElementById('res').value = num2;
   } catch {
      document.getElementById('res').value = 'Error';
   }
}

function Clear() {
   document.getElementById('res').value = '';
}

function Back() {
   var ev = document.getElementById('res');
   ev.value = ev.value.slice(0, -1);
}

document.addEventListener('keydown', function (event) {
   const key = event.key;
   const validKeys = '0123456789+-*/.%';

   if (validKeys.includes(key)) {
      Solve(key === '*' ? 'x' : key);
   } 
   else if (key === 'Enter') {
      Result();
   } 
   else if (key === 'Backspace') {
      Back();
   } 
   else if (key.toLowerCase() === 'c') {
      Clear();
   }
});
