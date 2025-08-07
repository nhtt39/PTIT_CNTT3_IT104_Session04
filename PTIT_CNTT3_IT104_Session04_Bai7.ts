
function processInput(input: string | number | boolean): void {
    if (typeof input === "string") {
        let isAllDigits = true;
        for (let i = 0; i < input.length; i++) {
            if (isNaN(parseInt(input[i]))) {
                isAllDigits = false;
                break;
            }
        }
        
        if (isAllDigits) {
            const num = parseInt(input);
            console.log(num * num);
        } else {
            let letterCount = 0;
            for (let i = 0; i < input.length; i++) {
                const char = input[i].toLowerCase();
                if (char >= 'a' && char <= 'z') {
                    letterCount++;
                }
            }
            console.log(`${letterCount} ký tự chữ cái`);
        }
    } else if (typeof input === "number") {
        function isPrime(num: number): boolean {
            if (num <= 1) return false;
            for (let i = 2; i <= Math.sqrt(num); i++) {
                if (num % i === 0) return false;
            }
            return true;
        }
        console.log(isPrime(input) ? "Là số nguyên tố" : "Không phải số nguyên tố");
    } else if (typeof input === "boolean") {
        console.log(input 
            ? "Giá trị là true - tiến hành xử lý" 
            : "Giá trị là false - dừng xử lý");
    }
}

processInput("123");          
processInput("abc123!");   
processInput(17);         
processInput(4);       
processInput(true);         
processInput(false);         