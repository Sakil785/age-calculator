let userInput=document.getElementById("date");
let t = new Date();
userInput.max = `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;
let result =document.getElementById("result");
function calculateAge(){
  if (userInput.value === "") {
  result.innerHTML = "Please select your date of birth.";
  return;
}
let [y1, m1, d1] = userInput.value.split("-").map(Number);
  let today = new Date();
  
  let d2 = today.getDate();
  let m2 = today.getMonth()+1;
  let y2 = today.getFullYear();

  let d3,m3,y3;
  y3=y2-y1;
  if (m2 >= m1){
    m3 = m2-m1;
    }
    else {
      y3--;
      m3 = 12+m2-m1;
    }
    if(d2>=d1){
     d3=d2-d1;
    }
    else{
      m3--;
      d3 = getDaysInMonth(y2, m2 - 1) + d2 - d1;
    }
    if(m3<0){
      m3=11;
      y3--;
    }
    
    result.innerHTML =`<div class="result-card">
    <h2>${y3}</h2>
    <h3>Years</h3>
  </div>

  <div class="result-card">
    <h2>${m3}</h2>
    <h3>Months</h3>
  </div>

  <div class="result-card">
    <h2>${d3}</h2>
    <h3>Days</h3>
  </div>
`;
}
function getDaysInMonth(year,month) {
  return new Date(year,month,0).getDate();
}