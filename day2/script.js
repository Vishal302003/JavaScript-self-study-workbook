//Task 1: Write greet(name) that returns Hello, Ravi! .
const name="Vishal";

function greet(name){
    return `Hello, ${name}`;
}

console.log(greet(name));



//Task 2: In [4, 9, 2, 15, 7], find the biggest and smallest number. (Hint:Math.max(...arr) or a loop)
let arr=[4,9,2,15,7];
let min=Number.MAX_SAFE_INTEGER;
let max=Number.MIN_SAFE_INTEGER;
for(let i=0;i<arr.length;i++){
    if(arr[i]>max){
        max=arr[i];
    }
    if(arr[i]<min){
        min=arr[i];
    }
}
console.log(max);
console.log(min);
//alternative method
let store =Math.max(...arr);
console.log(store)

let store1=Math.min(...arr)
console.log(store1);




//Task 3: Use map to square every number in [1,2,3,4] .
let arr1=[1,2,3,4];
const square = arr1.map(n => n*n);
console.log(square);



//Task 4: From ages = [12, 25, 17, 30, 18], use filter to keep only 18 or above
let ages = [12, 25, 17, 30, 18];
let adultAge=ages.filter(age => age>=18);
console.log(adultAge);



//Task 5: Reverse a string: "hello" becomes "olleh". (Hint: split("") , reverse() ,join(""))
let a="hello";
console.log(a.split("").reverse().join(""))

//Task 6: Check for a palindrome (same when reversed, like "madam", "level"). Return true or false 
let check="racecar";

function checkPalindromeOrNot(check){
let left=0;
let right=check.length-1;
while(left < right){
    if(check.charAt(left)!=check.charAt(right)){
        return "Not Palindrome";
    }
        left++;
        right--;       
}
         return "Palindrome";
}

console.log(checkPalindromeOrNot(check));



//Task 7: Remove duplicates from new Set(arr) and [1, 2, 2, 3, 3, 3, 4] to get [1, 2, 3, 4]. (Hint:[...] )
let duplicate = [1, 2, 2, 3, 3, 3, 4];
let set = new Set(duplicate);
console.log(set);
let result =[...set];
console.log(result);




//Task 8: From [5, 12, 8, 3, 20], keep the even numbers (filter), square them (map),and find their total (reduce). 
// Chain all three methods

let arr2=[5, 12, 8, 3, 20];
let result1=arr2.filter(n=>n%2===0).map(n=>n*n).reduce((total,n)=>total+n,0)
console.log(result1);