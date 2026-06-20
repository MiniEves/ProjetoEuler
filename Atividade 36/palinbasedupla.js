function doubleBasePalindromes(n) {

    function isPalindrome(srt) {
      return srt === srt.split('').reverse().join('');
    }
  
    let sum = 0;
  
    for (let i = 1; i < n; i++) {
      let decimal = i.toString();
      let binary = i.toString(2);
  
      if (isPalindrome(decimal) && isPalindrome(binary)) {
        sum += i;
      }
    }
    return sum;
  }
  
  doubleBasePalindromes(1000000);