//Write a function factorial(n) that returns the factorial of n.//

function factorial(n){
    let fact = 1
    for(i=1;i<=n;i++){
        fact *= i
    }
    return fact
}
console.log(factorial(5))