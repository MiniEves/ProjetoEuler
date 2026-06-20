function nthPrime(n) {
    let count = 0;
    let num = 1;
  
    function isPrime(x) {
      if (x < 2) return false;
  
      for (let i = 2; i <= Math.sqrt(x); i++) {
        if (x % i === 0) {
          return false;
        }
      }
      return true;
    }
    while (count < n) {
      num++;
  
      if (isPrime(num)) {
        count++;
      }
    }
    return num;
  }
  
  nthPrime(10001);