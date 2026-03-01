//                                                                                                                   basic static var declaration
var result = 0;
var addNum = function (num1, num2) {
    return (result = num1 + num2);
};
console.log(addNum(1, 2));
//                                                                                                                          dynamic
var mixedArray = [7, true, "name"]; // for the array to received a mixed data types we need to assign the type as ANY = any can handle any type of var
mixedArray.forEach(function (element) {
    console.log("basic static var declaration = " + element);
});
//                                                                                           union let us control the variable data type we it can accept 2 or more data types
var age;
age = 21;
age = "21";
var mixedArray2 = [];
mixedArray2.push(21);
// mixedArray2.push(true); // will error because we declare a union of string and number only
mixedArray2.push("hahaha");
mixedArray2.forEach(function (element) {
    console.log("union = " + element);
});
//                                                                                                                              object
var object = {
    name: "Cornelio",
    role: "Developer",
    age: 21,
};
console.log(object);
