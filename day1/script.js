// Task 1: Store your name, age and city in variables. Print I am Ravi, 24 years old from Surat
const name="Vishal";
const age=23;
const city="Surat";

console.log("I am " + name + ", " + age + " years old from " + city);



//Task 2: Take two numbers. Print their sum, difference, product and division.
const num1=30;
const num2=13;

console.log("Sum : " + (num1+num2));
console.log("Difference : " + (num1-num2));
console.log("Product : " + (num1*num2));
console.log("Division : " + (num1%num2));



//Task 3: Given marks, print the grade: 90+ A, 75-89 B, 50-74 C, below 50 Fail.
const marks=10;

if(marks>=90){
    console.log("A");
}
else if(marks>=75 && marks<=89){
    console.log("B");
}
else if(marks>=50 && marks<=74){
    console.log("C");
}
else{
    console.log("Fail");
}



//Task 4: Print the multiplication table of 5 (5 x 1 = 5 ... 5 x 10 = 50). Hint: for loop + template literal.
const n=5;

for(let i=1;i<=10;i++){
    console.log(`${n} x ${i} = ${n*i}`)
}



//Task 5: Print all numbers from 1 to 100 that are divisible by 5.
const n1=5;

for(let i=1;i<=100;i++){
    if(i%n1===0){
        console.log(i);
    }
}



//Task 6: FizzBuzz: for 1 to 30, print "Fizz" if divisible by 3, "Buzz" if divisible by 5,
// "FizzBuzz" if both, otherwise the number.
const n2=3;
const n3=5;

for(let i=1;i<=30;i++){
    if(i%n2===0 && i%n3===0){
        console.log("FizzBuzz")
    }
    else if(i%n2===0){
        console.log("Fizz")
    }
    else if(i%n3===0){
        console.log("Buzz")
    }
    else{
        console.log(i);
    }
}




//Task 7: Print all prime numbers from 1 to 50 (a prime is divisible only by 1 and itself).
for(let i=2;i<=50;i++){
    let c=0;
    for(let j=1;j<=i;j++){
        if(i%j===0){
            c++;
        }
    }
    if(c===2){
        console.log(i);
    }
}



//Task 8: Print this pyramid (Hint: one loop inside another loop):
for(let i=1;i<=5;i++){
    let row="";
    for(let j=1;j<=i;j++){
        row+="*"
    }
    console.log(row);
}