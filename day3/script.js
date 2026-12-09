// Task 1: Make a product object (name, price, stock). Then change price and add a new key brand .
const product={
    name:"Laptop",
    price:64000,
    stock:2
};
product.price = 100000;
product.brand = "Asus";
console.log(product);



// Task 2: Make an object about yourself (name, age, hobbies array, address object). 
// Use destructuring to get name and city
const myself={
    name:"Vishal",
    age:23,
    hobbies:["Gaming","Learning","Watching anime"],
    address:{
        houseNo:824,
        street:"Abar",
        village:"Mor",
        city:"Surat",
        pincode:394540
    }
};

const{name}=myself;
console.log(name);

const{city}=myself.address;
console.log(city);



// Task 3: Merge {a:1, b:2} and {c:3, d:4} using spread
const a1={
    a:1,
    b:2
};
const b1={
    c:3,
    d:4
};

const joined ={...a1,...b1};
console.log(joined);



// Task 4: From the users array below, make a list of all names (map) and get users who live in Surat (filter).
const users = [
{ name: "Ravi",  age: 22, city: "Surat" },
{ name: "Meera", age: 25, city: "Mumbai" },
{ name: "Amit",  age: 19, city: "Surat" },
{ name: "Neha",  age: 28, city: "Pune" }
];

const store = users.map(user => user.name);
console.log(store);

const store1=users.filter(user => user.city==="Surat");
console.log(store1);



// Task 5: Use JSON.stringify on an object, then JSON.parse it, and check the data is the same.
let json = JSON.stringify(users);
console.log(json);

let obj = JSON.parse(json);
console.log(obj);



// Task 6: Find the youngest user in users .
let youngest = users.reduce((store,user) => user.age < store.age ? user : store );
console.log(youngest);




// Task 7: Sort employees by salary (high to low) and find the total salary.
//  (Hint:[...employees].sort((a, b) => b.salary - a.salary) )
const employees = [
    { name: "Rahul", salary: 30000 },
    { name: "Vishal", salary: 50000 },
    { name: "Amit", salary: 25000 },
    { name: "Meera", salary: 40000 }
];

let highToLow =[...employees].sort((a,b) =>{
    return b.salary-a.salary;
});
console.log(highToLow);

let totalSalary = employees.reduce((total,employee) => total + employee.salary,0);
console.log(totalSalary);



//Task 8: Group users by city: { Surat: [...], Mumbai: [...], Pune: [...] } .(Hint: reduce and {} )
let userByCity = users.reduce((group,user) =>{
    if(!group[user.city]){
        group[user.city]=[];
    }
    group[user.city].push(user);
    return group;
},{})

console.log(userByCity);