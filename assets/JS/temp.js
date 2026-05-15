// ^ https://regex101.com/
// ^ https://regex-vis.com/

/[0-9][gbf]ear[A-Za-z]/;

// ear and before it must following by a digit from 0 to 9 and g, b or f
// and after it must following by any letter from a to z or A to Z.

/[^gbf]ear/;
// ear and before it must folowing by any charecter except g, b or f

/[A-Z][a-z]{3,8}/;
// first letter must be capital and after it must be 3 to 8 small letters

/[A_Z][a-z]?/;
// first letter must be capital and after it must be 0 or 1 small letter

/[A-Z][a-z]+/;
// first letter must be capital and after it must be one or more small letters

/[A-Z][a-z]*/;
// first letter must be capital and after it must be zero or more small letters

/web (design|development)/;
// web and after it must be design or development

/^(\+2)?01[0125][0-9]{8}$/;
// start with +2 (optional) and then 01 and then 0, 1, 2 or 5 and then 8 digits from 0 to 9 and end of string

/\d/; // same as [0-9]
/\w/; //same as [A-Za-z0-9_]

/\s/; // space

/\S/; // any charecter except space

/./; // any charecter except new line => [^\n]




let text = "The rain in SPAIN ain ain stays mainly in the plain";
console.log(text.match("ain"));
console.log(text.match(/ain/));
console.log(text.match(/ain/g));
console.log(text.match(/ain/gi));





// console.log(imageInput.files); // FileList object containing the selected files
// console.log(imageInput.files[0]); // The first file selected (if any)
// console.log(imageInput.files[0].name); // The name of the first file selected (if any)
