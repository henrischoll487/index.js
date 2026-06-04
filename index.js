
// Exercise one 
let a = 20
let b = 4
console.log(a); 
console.log(b);
// Declaring sum Operator 
let c = (a + b);
console.log(c);
// Declaring minus operator 
let minus;
minus = a - b;
let d = (a - b); 
console.log(d);
// Declaring Multiplication Operator 
let e = (a * b);
console.log(e);
// Declaring division Operator
let f = (a / b);
console.log(f);

//  Adding numner and string together 
// exercise two

 let num = 11
let str = "11"
let  str2 = "eleven";
let isPresent = true;
let firstName = "Frodo";
let lastName = "Baggins";

// convert number to string 
let strNum = num.toString();
console.log(strNum);
console.log(typeof strNum);

// solution one(value of num+str)
console.log(num.toString() + "11");

// solution two(value of num+str2)
console.log(num.toString() + "eleven");

// solution three(value of num+isPresent)
console.log(num + isPresent);

// solution four(value of firstName+num)
console.log(firstName + num.toString());

// solution five(value of isPresent+str)
console.log(isPresent.toString() + str);

// solution six(value of fistName+lastName)

console.log(firstName + lastName);
 
// exercise three 

// The variables 
let val = 5;
let str3 = "5";
let str4 = "five";
let isAwake = false;

// answer question one 
// 5 == "5"(loose equality)
let numVal = parseInt(val);
console.log(numVal);
console.log(typeof numVal);
console.log(val ==  str3);

// answer question two
// 5 ==="5"(strict equality) 
console.log(val === str3); 
 
// answer question three(value of !isAwake)
// isAwake is=false
// !isAwake = true
console.log(!isAwake);

// answer for question four(value of "eleven == str4" && val >= str3)
// "eleven"=="five" (false)
// false && true(AND OPERATOR Rule result in false)
console.log("eleven" == str4 && val >= str3);

// answer for question five(value of !isAwake || isAwake)
//  !isAwake has become true
// isAwake is already false
// true || false(OR OPERATOR Rule result in true) 
console.log(!isAwake || isAwake);

// answer for question six(value of 0 == false)
console.log(0 == false);

// / answer for question seven(value of 0 === false)
console.log(0 === false);

// / answer for question eight(value of 0! = false)
console.log(0  != false );
// / answer for question Nine(value of 0! == false)

console.log(0 !== false);
console.log(!0 == false);

// Assignment dated 2/6/2026
 
// qualification for discounted ticket 
let thestudent = true;
let theWeekdays = true;
let theSeniorCitizen = false;
if((thestudent && theWeekdays) || theSeniorCitizen){
console.log("you qualify for discount.");

}
else{
    console.log( "regular ticket pricing applied");
}

// regular ticket pricing applied 

let isstudent = true;
let isWeekdays = false;
let isSeniorCitizen = false;
if((isstudent && isWeekdays) || isSeniorCitizen){
console.log("you qualify for discount.");

}
else{
    console.log( "regular ticket pricing applied");
}



