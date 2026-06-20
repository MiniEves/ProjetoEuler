function smallestMult(n) {
    let num = n;
  
    while (true) {
      let divisible = true;
  
      for (let i = 1; i <= n; i++) {
        if (num % i != 0) {
          divisible = false;
          break;
        }
      }
  
      if (divisible) {
        return num;
      }
      num++;
    }
  }
  
  smallestMult(20);