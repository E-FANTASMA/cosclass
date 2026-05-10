/*let a = 12;
let b = --a;
let c = a--;
let d = c++;
console.log(a);
console.log(b);
console.log(c);
console.log(d); 


5 == '5' //loose equality operator, it does not check for data type//True because it converts the string to a number before comparing
5 === '5' //strict equality operator, it checks for data type   //False because it does not convert the string to a number before comparing
console.log(5 == '5')
console.log(5 === '5')
*/

let score = 50

score += 10

score /= 5

score **=2

let grade = score >= 70 ? 'A': score >= 60 ? 'B':
score >= 50 ? 'C': 'F'

console.log(grade)
console.log(score)

console.log([5, 6, 7].map(z => z - 2))
console.log([5, 6, 7].find(z => z == 5))
console.log([5, 6, 7].filter(z => z > 5))
console.log([5, 6, 7].reduce((x,y) => x + y))