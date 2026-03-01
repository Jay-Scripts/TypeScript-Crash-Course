//                                                                                                                   basic static var declaration

let result: number = 0;

let addNum = (num1: number, num2: number) => {
  return (result = num1 + num2);
};

console.log(addNum(1, 2));

//                                                                                                                          dynamic

let mixedArray: any[] = [7, true, "name"]; // for the array to received a mixed data types we need to assign the type as ANY = any can handle any type of var

mixedArray.forEach((element) => {
  console.log("basic static var declaration = " + element);
});

//                                                                                           union let us control the variable data type we it can accept 2 or more data types
let age: number | string;
age = 21;
age = "21";

let mixedArray2: (string | number)[] = [];
mixedArray2.push(21);
// mixedArray2.push(true); // will error because we declare a union of string and number only
mixedArray2.push("hahaha");

mixedArray2.forEach((element) => {
  console.log("union = " + element);
});
//                                                                                                                              object
let object = {
  name: "Cornelio",
  role: "Developer",
  age: 21,
};

console.log(object);
