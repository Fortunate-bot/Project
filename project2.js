function checkGrade (score){
    if (score >=70){
        alert("A");
    } else if (score >=60){
        alert("B");
    } else if (score >=50){
        alert ("C");
    } else if (score >=45){
        alert ("D");
    } else {
        alert ("you are a block head");
    }
}
let score = prompt("enter your score");
checkGrade(score);