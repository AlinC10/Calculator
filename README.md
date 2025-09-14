# Calculator
## About the project
This project was made as part of The Odin Project <a href="https://www.theodinproject.com/">curriculum</a>.

This project is a calculator that does the basic mathematical operations: add, subtract, multiply, divide. The calculator only takes 2 numbers and one operator and shows the result under the equation when "=" is pressed. If the user tries to add a second operator to the equation, the calculation will be done, the result will be shown as the first number and the operator will be added. 

For example, 12+7+2 will be done in the following order: 12+7 will be calculated and the result (19) will be used to for 19+2.

Live preview: https://alinc10.github.io/Calculator/

## How It's Made
Tech used: HTML, CSS, JavaScript.

The project was made using 2 event listener, one for keyboard input and one for mouse input, and multiple functions:
- calculator(selectedValue, deleteAll = "AC", backspace = "C", enter = "=") is the main function of the project. Here, the input from keyboard, or mouse is checked and is added or not in the calculation. The default declaration of the deleteAll, backspace and enter variables are for the mouse input, for keyboard input the values for this variables are given in the function call.
- round(num) function returns the same number rounded with 4 decimals
- evaluate(text) function takes the equation given, extracts the 2 number given and uses the operator to decide what to calculate
- addOperator(selectedValue) function checks if the operator can be added or not. The operator cannot be added if the user does not have any number in the calculator(because it does not have what to calculate) or if it already added one operator and it did not write the second number. If the user already has 2 numbers and it wants to add another operator, first the equation will be evaluated, the result will be used as the first number in the next calculation and after that, the operator will be added. 
- checkWhereToPutDot(text) function checks if the user entered a digit before adding ".". If not, the calculator will add "0.", to make a number, else only "." will be used.