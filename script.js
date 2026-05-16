//DIGITAL CLOCK PROGRAM

function updateClock(){

    const now = new Date();
    //.padStart(2,0) for the first two characters pad them with a zero 
    let hours = now.getHours();

    //To check whether its AM or PM we can add
    const meridiem = hours >= 12 ? "PM":"AM"//use a ternary operator to check if the hours is >= 12
    hours = hours % 12 || 12;
    hours = hours.toString().padStart(2,0);

    const min = now.getMinutes().toString().padStart(2,0);
    const sec = now.getSeconds().toString().padStart(2,0);

    const timeString = `${hours}:${min}:${sec} ${meridiem}`;
    document.getElementById("clock").textContent = timeString;

}
updateClock();
//To make the clock to run repeadtedlty use the setInterval() method and a callback
// setInterval(updateClock, 10000milliseconds);
setInterval(updateClock, 1000);