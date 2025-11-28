//this is from problem 5
const arr1 = [1,2,3], arr2=[4,5,6];
arrTot = [...arr1,...arr2];
console.log(arrTot);
//6
let day = 2;
switch(day)
{
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
    console.log("Saturday");
    break;     
}
//7
const arr7 = ["a", "ab", "abc"];
const newArr = arr7.map(ele => ele.length);
console.log(newArr);

//8
function isDivisible(n)
{
    (n%5 == 0) && (n%3 == 0) && console.log("Divisible by both");
}
isDivisible(15);
//9
const sqNum = n => n**2;
sqNum(5);

//10
function destObj(person)
{
    console.log(`${person.name} is ${person.age} years old.`);
}
const person = {
    name: "John",
    age: 25,
}
destObj(person);

//11
function sumOfAll(...nums)
{
    return nums.reduce((total, num) => total + num, 0)
}
sumOfAll(1,2,3,4,5);

//12
const delayS = () => new Promise(resolve =>
    setTimeout(() => resolve("Success"),3000)
);
delayS().then(message => console.log(message));

//13
const largestN = (arr) => {
    console.log(Math.max(...arr));
}
largestN([1,3,7,2,4]);

//14
const getKeys = (obj) => Object.keys(obj);
getKeys({name: "John", age: 30});

//15
const string = "The quick brown fox";
const arr15 = string.split(" ");
console.log(arr15)