let bDayElement = document.getElementById("day");
    let bMonthElement = document.getElementById("month");
    let bYearElement = document.getElementById("year");
const today= new Date();
let rYear= today.getFullYear();
let rday= today.getDate();
let rmonth= today.getMonth()+1;

const py=document.querySelector('.ye');
const pm=document.querySelector('.mo');
const pd=document.querySelector('.da');



function calc(){

   let bdayy = bDayElement.value.trim();
    let bmonthh = bMonthElement.value.trim();
    let bYearr = bYearElement.value.trim();

    let bday = Number(bdayy);
    let bmonth = Number(bmonthh);
    let bYear = Number(bYearr);


    const er=document.querySelector('.input-error');
const inpt=document.querySelector('.input[type= "text"]');

  bDayElement.classList.remove('input-error');
    bMonthElement.classList.remove('input-error');
    bYearElement.classList.remove('input-error');

     let isValid = true;
  
  //here
if( bdayy.length>2|| bdayy==='' ||isNaN(bdayy)||
  bday>31){
  bDayElement.classList.add('input-error');
pd.textContent='invalid';
isValid=false;
  }

    //here
  if(bmonth>12|| isNaN(bmonthh)||bmonthh===''||bmonthh.length>2){
   pm.textContent='invalid';
     bMonthElement.classList.add('input-error');
     isValid=false;
  }

  //here
if(  bYearr===""|| bYear>rYear||
bYearr.length!==4||isNaN(bYearr)){

py.textContent='invalid';
  bYearElement.classList.add('input-error');
  isValid=false;
}

if(isValid===false){
  return;
}

  if(bday > rday){
    let prevdys=new Date(rYear, rmonth-1,0).getDate();
    rday+=prevdys;
    rmonth-=1;
    pd.textContent= rday-bday;
  }else{
      pd.textContent= rday-bday;
  }

if(bmonth> rmonth){
  rmonth+=12;
  rYear-=1;
  pm.textContent=rmonth-bmonth;
}else{
   pm.textContent=rmonth-bmonth;
}

py.textContent=rYear-bYear;
} ;
const btn=document.getElementById('btn');
const b = document.querySelector("body");
const a= document.querySelector('.all');
const q= document.querySelector('.l');
const r= document.querySelector('button');
const i=document.querySelectorAll("input[type='text']");
function t() {
    b.classList.toggle("d");
    a.classList.toggle('n');
  btn.classList.toggle('e');
   i.forEach(inputElement => {
        inputElement.classList.toggle('i');
    });
    r.classList.toggle('q');
    q.classList.toggle('r');
};
