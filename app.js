function student(grade){
  if(grade > 15){
    return "Excellent";
  } else if (grade === 10){
    return "Good";
  } else if (grade < 10) {
   return "Needs Improvement";
  } else {
    return "Average";
  }
}
console.log(student(12));
console.log(student(2));

//////////////////////////

function canVote(age){
    if(age >= 18){
        return true;
    } else {
        return false;
    }
}
console.log(canVote(20));
console.log(canVote(16));

//////////////////////////
function isPassing(grade){
    return grade >= 500;
}
console.log(isPassing(600));
console.log(isPassing(400));
//////////////////////////
function evenOrOdd(number){
    return number % 2 === 0 ? "Even" : "Odd";
}
console.log(evenOrOdd(400));
