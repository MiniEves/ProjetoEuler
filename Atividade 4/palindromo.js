function largestPalindromeProduct(n) {
    let max = 0;
    let start = Math.pow(10, n -1);
    let end = Math.pow(10, n) - 1;
  
    for (let i = end; i >= start; i--) {
      for (let j = end; j >= start; j--) {
        let product = i * j;
        let str = product.toString();
  
        if (str === str.split('').reverse().join('')){
          if (product > max) {
            max = product;
          }
        }
      }
    }
  
    return max;
  }
  
 console.log (largestPalindromeProduct(2));
 console.log (largestPalindromeProduct(3));