function processInput(input) {
    if (typeof input === "string") {
        var isAllDigits = true;
        for (var i = 0; i < input.length; i++) {
            if (isNaN(parseInt(input[i]))) {
                isAllDigits = false;
                break;
            }
        }
        if (isAllDigits) {
            var num = parseInt(input);
            console.log(num * num);
        }
        else {
            var letterCount = 0;
            for (var i = 0; i < input.length; i++) {
                var char = input[i].toLowerCase();
                if (char >= 'a' && char <= 'z') {
                    letterCount++;
                }
            }
            console.log("".concat(letterCount, " k\u00FD t\u1EF1 ch\u1EEF c\u00E1i"));
        }
    }
    else if (typeof input === "number") {
        function isPrime(num) {
            if (num <= 1)
                return false;
            for (var i = 2; i <= Math.sqrt(num); i++) {
                if (num % i === 0)
                    return false;
            }
            return true;
        }
        console.log(isPrime(input) ? "Là số nguyên tố" : "Không phải số nguyên tố");
    }
    else if (typeof input === "boolean") {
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
