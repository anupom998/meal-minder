// Configuration
const PEOPLE = ["Alice", "Bob", "Charlie", "Diana", "Eve"]; // Replace with your names

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  generateMealTracker();
});



function generateMealTracker() {
  const today = new Date();
  const month = today.toLocaleString('default', {
    month: 'long'
    });
   const year = today.getFullYear();
  
  // Update heading
  document.getElementById('month-year').textContent = `${month} ${year}`;
  
  // Generate dates (1 to 31)
  const daysInMonth = new Date(year, today.getMonth() + 1, 0).getDate();
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  
  // Create table
  const table = document.createElement('table');
  table.className = 'meal-table';
  
  // Create header row (dates)
  const headerRow = document.createElement('tr');
  headerRow.innerHTML = '<th>Name</th>'; // Empty top-left cell
  dates.forEach(date => {
    const th = document.createElement('th');
    th.textContent = date;
    headerRow.appendChild(th);
  });
  table.appendChild(headerRow);
  
  // Create rows for each person
  PEOPLE.forEach(person => {
    const row = document.createElement('tr');
    
    // Name cell
    const nameCell = document.createElement('td');
    nameCell.textContent = person;
    nameCell.className = 'name-cell';
    row.appendChild(nameCell);
    
    // Input cells for each date
    dates.forEach(date => {
      const inputCell = document.createElement('td');
      const input = document.createElement('input');
      input.type = 'number';
      input.min = 0;
      input.value = 0;
      input.dataset.person = person;
      input.dataset.date = `${date}-${month}-${year}`;
      
      // Save on input change
      input.addEventListener('change', saveMealData);
      inputCell.appendChild(input);
      row.appendChild(inputCell);
    });
    
    table.appendChild(row);
  });
  
  // Add to container
  const container = document.getElementById('meal-container');
  container.innerHTML = '';
  container.appendChild(table);
  
  // Load saved data
  loadSavedData();
}

function saveMealData(e) {
  const input = e.target;
  const key = input.dataset.date;
  const person = input.dataset.person;
  const value = input.value;
  
  // Get existing data or initialize
  const dayData = JSON.parse(localStorage.getItem(key)) || {};
  
  // Update person's meal count
  dayData[person] = value;
  
  // Save back to localStorage
  localStorage.setItem(key, JSON.stringify(dayData));
}

function loadSavedData() {
  // Get all inputs
  const inputs = document.querySelectorAll('input[type="number"]');
  
  inputs.forEach(input => {
    const key = input.dataset.date;
    const person = input.dataset.person;
    const savedData = JSON.parse(localStorage.getItem(key)) || {};
    
    if (savedData[person]) {
      input.value = savedData[person];
    }
  });
}

