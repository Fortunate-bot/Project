const ResultChecker = (score) => {
    if (score >=80) {
        alert ("Excellent");
    }else if (score >=60) {
        alert ("Good");
    }else if (score >=40) {
        alert ("Pass");
    } else if (score >=0) {
        alert ("Fail");
    } else {
        alert ("Invalid input");
    }
}
let score = prompt ("enter your score");
ResultChecker (score);