function inWords(n) {
    const a = [
        "", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
        "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
        "seventeen", "eighteen", "nineteen"
    ];
    const b = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

    if (n === 0) return "zero"; 
    if (n < 20) return a[n]; 

    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + a[n % 10] : ""); 

    if (n < 1000) return a[Math.floor(n / 100)] + " hundred" + (n % 100 !== 0 ? " " + inWords(n % 100) : ""); 

    if (n < 1000000) return inWords(Math.floor(n / 1000)) + " thousand" + (n % 1000 !== 0 ? " " + inWords(n % 1000) : ""); 

    if (n < 1000000000) return inWords(Math.floor(n / 1000000)) + " million" + (n % 1000000 !== 0 ? " " + inWords(n % 1000000) : ""); 

    return inWords(Math.floor(n / 1000000000)) + " billion" + (n % 1000000000 !== 0 ? " " + inWords(n % 1000000000) : ""); 
}

function capitalizeWords(str) {
    return str.replace(/\b\w/g, char => char.toUpperCase());
}

export default function amountInWords(amount) {
    const words = inWords(amount);
    return capitalizeWords(words);
}
