//1
console.log(Number("123") + 7);
//2
const n = 0; //enter a variable
(n==false || n==0 || n=="" || n==null == n==undefined || n==NaN)?
console.log("invalid"):console.log("valid");
//3
for(let i=1; i<=10; i++)
{
    ((i^1)==(i+1)) && console.log(i)
}
//4
console.log("////")
const arr = [0,1,2,3,4,5];
const newArr = arr.filter(element => (element^1)==(element+1))
console.log(newArr);
console.log("///")
