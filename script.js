document.getElementById("registrationForm").addEventListener("submit", function(event){

event.preventDefault();

let fname=document.getElementById("fname").value.trim();
let lname=document.getElementById("lname").value.trim();
let father=document.getElementById("father").value.trim();
let mother=document.getElementById("mother").value.trim();
let dob=document.getElementById("dob").value;

let photo=document.getElementById("photo").files.length;
let sign=document.getElementById("sign").files.length;

let namePattern=/^[A-Za-z ]+$/;

if(fname==""){
alert("First Name is required");
return;
}

if(!namePattern.test(fname)){
alert("First Name should contain only alphabets");
return;
}

if(lname==""){
alert("Last Name is required");
return;
}

if(!namePattern.test(lname)){
alert("Last Name should contain only alphabets");
return;
}

if(father==""){
alert("Father Name is required");
return;
}

if(!namePattern.test(father)){
alert("Father Name should contain only alphabets");
return;
}

if(mother==""){
alert("Mother Name is required");
return;
}

if(!namePattern.test(mother)){
alert("Mother Name should contain only alphabets");
return;
}

if(dob==""){
alert("Please Select Date of Birth");
return;
}

let today=new Date();
let birthDate=new Date(dob);

if(birthDate>=today){
alert("Invalid Date of Birth");
return;
}

let per10=document.getElementById("per10").value;
let per12=document.getElementById("per12").value;
let perug=document.getElementById("perug").value;

if(per10!="" && (per10<0 || per10>100)){
alert("10th Percentage should be between 0 and 100");
return;
}

if(per12!="" && (per12<0 || per12>100)){
alert("12th Percentage should be between 0 and 100");
return;
}

if(perug!="" && (perug<0 || perug>100)){
alert("Graduation Percentage should be between 0 and 100");
return;
}

if(photo==0){
alert("Upload your Photo");
return;
}

if(sign==0){
alert("Upload your Signature");
return;
}

alert("Registration Submitted Successfully!");

document.getElementById("registrationForm").reset();

});