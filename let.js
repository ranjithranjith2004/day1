// 1.Use let when value can change
// 2.let allows you to change (update) the value
// 3.it works only inside the block scope { } where it is created

let name = "ram";
console.log(name);

let name = "ram";
 name = "Kumar";   --Re-assign value--
console.log(name); 


let name = "ram";
let name = "Kumar";
console.log(name);  --error--

    let x = 10;
    console.log(x); 

let age = 25;
age = 30;   --Re-assign value--
console.log(age);

{
    let x = 10;
    console.log(x); --Block-scoped--
}

for (let i = 1; i < 3; i++) {
    console.log(i);               ---loop--
}



