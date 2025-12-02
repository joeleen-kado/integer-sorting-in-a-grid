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
const discontinueSwitch = false;
       
function findRow (number) {///////////
    if (sortedRows.length < 5) {
        sortedRows.push([]);
        currentRow = sortedRows[sortedRows.length() - 1];
        currentRow.push(number)
        // return console.log('NOT POSSIBLE');
    }
    
    
    // fillRow(descNumbers.shift(), currentRow);
    // if (discrow.length > 0) {
    //     discRow = sortedrows;
    // }
            // if (discRow.length() > 0) {currentRow = discRow}

    // fillRow(descNumbers.shift(), discRow)
    function fillRow(discontinueStatus, row) 
    {
        if (!discontinueSwitch) {
            if (row.length > 5) {
            findRow(number)
            } 


            if (number < row[row.length() - 1] || row[row.length() - 1] == undefined) {
            // findRow(number);
            currentRow.push(number);
             fillRow(descNumbers.shift(), currentRow)
        } 
        else { 

!discontinueSwitch;
            findRow(number);
            // return findrow(nextRow);/////////
        }  /////     

            fillRow(descNumbers.shift(), row)     
    }
    // fillRow(descNumbers.pop()); 
    fillRow(discontinueSwitch, currentRow);
    // fillRow(descNumbers.shift, discRow);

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
