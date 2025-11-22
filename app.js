// A class to manage the calculator's state and operations
class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.clear();
    }

    // Initialize/Reset all values
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.isResult = false; // Flag to indicate if the current value is a final result
    }

    // Remove the last character
    backspace() {
        if (this.currentOperand.length === 1 || this.currentOperand === 'Error') {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.slice(0, -1);
        }
    }

    // Append a number or decimal point
    appendNumber(number) {
        // If current value is the default '0' or a previous result, start fresh
        if (this.currentOperand === '0' || this.isResult) {
            this.currentOperand = number === '.' ? '0.' : number;
            this.isResult = false;
        } else if (number === '.' && this.currentOperand.includes('.')) {
            return; // Prevent multiple decimals
        } else {
            this.currentOperand += number;
        }
    }

    // Set the operation
    chooseOperation(operation) {
        if (this.currentOperand === '0' && this.previousOperand === '') return;
        
        // If a previous operation exists, compute it before setting the new one
        if (this.previousOperand !== '') {
            this.compute();
        }
        
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '0';
        this.isResult = false;
    }

    // Perform the calculation
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        // Check for invalid input
        if (isNaN(prev) || isNaN(current)) return;

        // Use a switch statement for clear operation handling
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                // Handle division by zero
                if (current === 0) {
                    this.currentOperand = 'Error';
                    this.previousOperand = '';
                    this.operation = undefined;
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        // Final result setup
        this.currentOperand = computation.toString();
        this.operation = undefined;
        this.previousOperand = '';
        this.isResult = true;
    }

    // Update the HTML display
    updateDisplay() {
        this.displayElement.value = this.currentOperand;
    }
}

// --- Initialization and Event Listeners ---

const displayElement = document.getElementById('display');
const calculator = new Calculator(displayElement);
const keys = document.querySelectorAll('.key');

// Loop through all keys and attach an event listener
keys.forEach(key => {
    key.addEventListener('click', () => {
        
        // 1. Number and Decimal Keys
        if (key.classList.contains('number-key')) {
            calculator.appendNumber(key.dataset.val);
        } 
        
        // 2. Operator Keys
        else if (key.classList.contains('operator-key')) {
            calculator.chooseOperation(key.dataset.op);
        } 
        
        // 3. Equals Key
        else if (key.classList.contains('equals-key')) {
            calculator.compute();
        } 
        
        // 4. Utility Keys (AC, DEL)
        else if (key.classList.contains('utility-key')) {
            const type = key.dataset.type;
            
            if (type === 'clear') {
                calculator.clear();
            } else if (type === 'backspace') {
                calculator.backspace();
            }
        }

        calculator.updateDisplay();
    });
});