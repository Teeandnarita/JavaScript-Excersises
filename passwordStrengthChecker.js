function checkPasswordStrength(password) {
    var score = 0
    var format = /^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/;

    if (password.length >= 8){
      score = score + 1
    }else if (password.length >= 6){
      score = score + 1
    }else {
      score = score
    }
    if (password.includes("0") ||
        password.includes("1") ||
        password.includes("2") ||
        password.includes("3") ||
        password.includes("4") ||
        password.includes("5") ||
        password.includes("6") ||
        password.includes("7") ||
        password.includes("8") ||
        password.includes("9") )
        {
          score = score + 1
        }
    if (password !== password.toUpperCase()) {
        score = score + 1
    }
    if (password !== password.toLowerCase()) {
        score = score + 1
    }
    if (password.match(format)){
      score = score + 1
    }
    if (score >= 4){
      return "Strong"
    }else if (score >= 3){
      return "Medium"
    }else{
      return "Weak"
    }
}
