function latticePaths(gridSize) {

    function factorial(n) {
      let result = 1;
      for (let i = 2; i <= n; i++) {
        result *= i;
      }
      return result;
    }
  
    let n = gridSize;
  
    return factorial(2 * n) / (factorial(n) * factorial(n));
  }
  
  latticePaths(4);