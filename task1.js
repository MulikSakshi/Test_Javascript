function reverseSentenence(str) {
    let words = str.split(" ");
    let result = "";
  
    for (let word of words) {
      result += word.split("")
      .reverse().
      join("") + " ";
    }
  
    return result.trim();
  }
  
  
  console.log(reverseSentenence("Hello World From Wisdom Sprouts IT Training Hub"));  