// forward counting
function showForward() {
  document.getElementById("app").innerHTML = `
    <h2>Forward Counting</h2>
    <div class="input-group">
    <input id="start" placeholder="Start">
    <input id="end" placeholder="End"><br> 
     </div>
    <button class="start-b" onclick="forward()">Result</button>
    <div class="result" id="result"></div>
  
  `;
}
function forward() {
  let s = +document.getElementById("start").value;
  let e = +document.getElementById("end").value;
  let output = "";

  for (let i = s; i <= e; i++) {
    output += `<div class="box">${i}</div>`;
  }

  document.getElementById("result").innerHTML = output;
}


// table
function showTable() {
  document.getElementById("app").innerHTML = `
    <h2>Multiplication Table</h2>
     <div class="input-group">
    <input id="num" placeholder="Number">
    <input id="start" placeholder="Start">
    <input id="end" placeholder="End"><br>
    </div>
    <button class="start-b "  onclick="table()">Result</button>
    <div class="result" id="result"></div>
  `;
}

function table() {
    
  let n = +document.getElementById("num").value;
  let s = +document.getElementById("start").value;
  let e = +document.getElementById("end").value;
  let output = "";

  for (let i = s; i <= e; i++) {
    output += `<div class="box">${n} × ${i} = ${n*i}</div>`;
  }

  document.getElementById("result").innerHTML = output;
}


// backward counting
function showBackward() {
  document.getElementById("app").innerHTML = `
    <h2>Backward Counting</h2>
     <div class="input-group">
    <input id="start" placeholder="Start">
    <input id="end" placeholder="End"><br>
    </div>
    <button class="start-b" onclick="Backward()">Result</button>
    <div class="result" id="result"></div>
  `;
}
function Backward() {
  let s = +document.getElementById("start").value;
  let e = +document.getElementById("end").value;    
  let output = "";

  for (let i = s; i >= e; i--) {
    output += `<div class="box">${i}</div>`;
  }

  document.getElementById("result").innerHTML = output;
}





