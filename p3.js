function withdraw (amount){
     if(amount > balance) return(alert ("You no get shishi"));
    else{ 
       return alert(`Withdrawal Successful, your remaining balance is ${balance - amount} naira`);
    }
}
let balance = 5000;
let amount = prompt ("Enter the amount you want to withdraw");
withdraw(amount)
