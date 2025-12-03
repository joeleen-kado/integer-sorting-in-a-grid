// import { randomNumbers } from "randomNumbers";

console.log('JS is CONNECTED');
const randomNumbers = require('./randomNumbers');
// const arrayedRandomNumbers = randomNumbers.join(",")
console.log(`RANDOM NUMBERS: ${RandomNumbers}`);

$(document).ready(readyNow);


function readyNow() {
    // ENTER readyNow
    console.log('JQ is READY');
    // $('#addCarButton').on('click', parkCar);
    // console.log(intSorter(randomNumbers, 6, 6));
    // findRow(descendingArray);
};
  //EXIT readyNow

// function getRandomInt(max) {
//     return Math.floor(Math.random() * max);
// }

const randomArray = randomNumbers[getRandomInt(102)];
const descendingArray = randomArray.sort((a, b) => b - a); 
const sortedRows = [];
const currentRow = [];
//  sortedRows[sortedRows.length() - 1]
discRow = [8];
const nextRow = [];
const discontinueCount = 0;
       
function findRow (number) {///////////
    if(sortedRows.length > 5) {return console.log('not possible.')}


    sortedRows.push([]);

    if ( discontinueCount == 0) {
        currentRow = sortedRows[sortedRows.length() - 1];
        currentRow.push(number)
    } 
    else {
        // currentRow = sortedRows.pop();
        currentRow = sortedRows[sortedRows.length() - (discontinueCount)];
        currentRow.push(number);    
    }
        function fillRow(array, row) {
        if (row.length > 5) {
            discontinueCount --;
            findRow(descendingArray.shift());
        } 
        if (number < row[row.length() - 1] || row[row.length() - 1] == undefined) {
            // findRow(number);
            currentRow.push(number);
             fillRow(descendingArray, currentRow)
        } 
        else { 
            discontinueCount ++;            
            findRow(number);
        }  /////     

        fillRow(descNumbers.shift(), row)     
    }
    fillRow(descendingArray, currentRow);
}
// const rows = [];
// const chunkSize = 6;
// for (let i = 0; i < numericalArray.length; i += chunkSize) {
//     const chunk = array.slice(i, i + chunkSize);
//     if (numericalArray[i] ==) {
//         skip that number
//     }
    // do whatever
    // rows.push(chunk);
