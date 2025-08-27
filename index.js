const roomMates = ["Anirban", "Anupom", "Juwel", "Mithun", "Sabuj"];

document.addEventListener("DOMContentLoaded", () => {
  createTable()
});

const currentMonthYearField = document.querySelector("#current-month-year");

const date = new Date();
const currentMonth = date.toLocaleString("default", {
  month: "long"
});

const year = date.getFullYear();

const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
console.log(daysInMonth);

currentMonthYearField.textContent = `${currentMonth} ${year}`;

const currentMonthYear = `${currentMonth}-${year}`;

const mealTracker = document.querySelector("#meal-tracker");



const createTable = () => {
  const table = document.createElement("table");
  table.classList.add("responsive-table");
  const tr = document.createElement("tr");
  for(i = 0; i <= daysInMonth; i++) {
    const th = document.createElement("th");
    if(i === 0) {
      th.textContent = `Name`;
      th.classList.add("person-name")
    } else{
      th.textContent = i;
      th.classList.add("thead");
    }
    
    tr.appendChild(th);
  }
  table.appendChild(tr);

  const monthsData = JSON.parse(localStorage.getItem(currentMonthYear)) || {}

  
  
  roomMates.forEach((roomMate, index) => {
    const tr = document.createElement("tr");
    tr.id = `${roomMate}`;
    for(i = 0; i <= daysInMonth; i++) {
    const td = document.createElement("td");
    if(i === 0) {
      td.textContent = roomMate;
      td.classList.add("person-name");
    } else{
      const date = `${i}-${currentMonth}-${year}`;
     
      const input = document.createElement("input");
      input.type = "number";
      input.min = 0;
      input.max = 5;
      input.step = 0.5;
       // local storage
      const monthsData = JSON.parse(localStorage.getItem(currentMonthYear));

      if(monthsData && monthsData[date] && monthsData[date][roomMate]) {
        input.value = monthsData[date][roomMate];
      }else{
        input.value = 0;
      }
      
      input.dataset.person = roomMate;
      input.dataset.date = date;
      input.classList.add("active");
      input.addEventListener("change", saveMealData);
      td.appendChild(input);
    }
    
    tr.appendChild(td);
  }
  table.appendChild(tr);
  })

  mealTracker.appendChild(table);
 
  
}



const saveMealData = (e) => {
  const input = e.target;
  const key = input.dataset.date;
  const person = input.dataset.person;
  const value = input.value;
  

  const monthsData = JSON.parse(localStorage.getItem(currentMonthYear)) || {};

  const dayData = monthsData[key] || {};

  dayData[person] = value;

  monthsData[key] = dayData;

  console.log(monthsData[key], key);
  
  localStorage.setItem(currentMonthYear, JSON.stringify(monthsData));

  
  }
  

const totalMealContainer = document.querySelector("#total-meal");


const countTotalMeal = () => {
  totalMealContainer.innerHTML = "";
  const heading = document.createElement("h2");
  heading.textContent = "Everyone's Total Meal";
  totalMealContainer.appendChild(heading);

  const totalMealField = document.createElement("p");

  let totalMealNumber = 0;
  roomMates.forEach((roomMate, index) => {
    const totalFieldValue = document.querySelectorAll(`#${roomMate} .active`);
    const personName = document.createElement("p");
    personName.classList.add("person-total-meal");

    const span = document.createElement("span");

    
    
    let sum = 0;
    totalFieldValue.forEach((inp,index) => {
      const value = parseFloat(inp.value);
      sum += value;
      
    })

    totalMealNumber += sum;

    span.textContent = `${sum}`;
    span.classList.add("meal-number");
    personName.textContent = `${roomMate}: `;
    personName.appendChild(span);
    totalMealContainer.appendChild(personName);

  })

  totalMealField.textContent = `Total Meal: ${totalMealNumber}`;
  totalMealField.classList.add("person-total-meal");
  totalMealField.classList.add("total-meal-number");
  totalMealContainer.appendChild(totalMealField);
}


// daily meal

const dailyMealContainer = document.querySelector("#daily-meal");

const showDailyMeal = (key, date) => {
  dailyMealContainer.textContent = "";
  const heading = document.createElement("h2");
  heading.textContent = `${date}-${currentMonthYear} Everyone's Meal`;
  dailyMealContainer.appendChild(heading)
  try{
     const monthsData = JSON.parse(localStorage.getItem(currentMonthYear));
  const dayData = monthsData[key];
    if(!monthsData && !dayData){
      throw new Error(`${key} has no data`);
    }else{
      for(key in dayData){
        const personName = document.createElement("p");
        personName.classList.add("person-daily-meal");

        const span = document.createElement("span");
        span.classList.add("meal-number");
        span.textContent = `${dayData[key]}`;

        personName.textContent = `${key}: `;
        personName.appendChild(span);

        dailyMealContainer.appendChild(personName);
        console.log(key, dayData[key]);
      }
    }
    
  }catch(err){
    alert(err.message);
  }
 
}

// dialog box
const dailyMealBtn = document.getElementById("dailyMeal");
const dialogOverlay = document.getElementById("dialogOverlay");
const dateForm = document.getElementById("dateForm");
const dateInput = document.getElementById("dateInput");
const cancelDialogBtn = document.getElementById("cancelDialogBtn");


const openDialog = () => {
  dialogOverlay.classList.add("show");
  dateInput.focus();
}

dailyMealBtn.addEventListener("click", openDialog);

const closeDialog = () => {
  dialogOverlay.classList.remove("show");
  dateForm.reset();
}

cancelDialogBtn.addEventListener("click", closeDialog)

dialogOverlay.addEventListener("click", (e) => {
  if(e.target === dialogOverlay){
    closeDialog();
    
  }
})





dateForm.addEventListener("submit", (e) => {
  e.preventDefault();
  try{
    const date = parseInt(dateInput.value);
    const key = `${date}-${currentMonthYear}`;
    closeDialog();
    showDailyMeal(key, date);
    
  }catch(err) {
    alet(err.message);
  }
})

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape") {
    closeDialog();
  }
})

// const saveMealData = (e) => {
//   try {
//     const input = e.target;
//     const key = input.dataset.date;
//     const person = input.dataset.person;
//     const value = input.value;
//     const currentMonthYear = `${currentMonth}-${year}`;

//     // Get data safely
//     const storedData = localStorage.getItem(currentMonthYear);
//     let monthsData = {};
    
//     if (storedData) {
//       // Check if it's already an object (from previous error)
//       if (typeof storedData === 'object') {
//         monthsData = storedData;
//       } else {
//         monthsData = JSON.parse(storedData);
//       }
//     }

//     // Update the data
//     monthsData[key] = {
//       ...(monthsData[key] || {}), // Spread existing day data
//       [person]: value
//     };
    
//     localStorage.setItem(currentMonthYear, JSON.stringify(monthsData));
//     console.log('Saved successfully:', monthsData);

//   } catch (error) {
//     console.error('Error in saveMealData:', error);
    
//     // Clear corrupted data and start fresh
//     localStorage.removeItem(currentMonthYear);
//     console.log('Cleared corrupted data, please try again');
//   }
// }