console.log('JS is CONNECTED');
$(document).ready(readyNow);

// $(function() {
//     $( "p" ).text( "The DOM is now loaded and can be manipulated." );
//     });




function intSorter (array, rows, columns) {
    // $( "body" ).append( "<h1>help</h1>" );
    // var myNewElement = $( "<p>New element</p>" );
    // myNewElement.appendTo( "#row1" );
    const htmlRows = $("div");
    htmlRows[5].append("<h1>test</h1>");
    //first we need to sort the numbers is decending ordger
const numericalArray = array.sort((a, b) => b - a);
//next we will create a sorted array of numbers
const sortedRows = [];
const limbo = [];
for (let i = 0; sortedRows.length() < rows; i ++) {
    //for each row we have 6 columns
   const sortedArray = [];
 sortedArray.push(limbo.shift()); 

for (let i = 0; sortedArray.length() < columns; i++) {
    if (numericalArray[i] == numericalArray[i - 1]) {
        limbo.push(i);
    } else { sortedArray.push(numericalArray[i]) }
    sortedRows.push(sortedArray); //
}
return sortedRows;
}
}
intSorter();
function readyNow() {
    // ENTER readyNow
    console.log('JQ is READY');
    // $('#addCarButton').on('click', parkCar);
    intSorter();
  };
  //EXIT readyNow

// const rows = [];
// const chunkSize = 6;
// for (let i = 0; i < numericalArray.length; i += chunkSize) {
//     const chunk = array.slice(i, i + chunkSize);
//     if (numericalArray[i] ==) {
//         skip that number
//     }
    // do whatever
    // rows.push(chunk);

    //then we need to take each series of 6 integeres and put them into a row array. we need to to this 6 times
//so we are returnnin an array of row arrys
    // return rows
// }