//Write a function findMax(a, b, c) that returns the largest of three numbers.//

function largest(a , b, c){
    if (a > b){
        return a;
    }
    else if ( b > c){
        return b;
    }
    else{
        return c;
    }
}

console.log(largest(7, 4, 5))