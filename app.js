function foo(){

var name = document.getElementById("name").value
var education = document.getElementById("edu").value
var iq = document.getElementById("iq").value

alert("For kindness, do not refresh your browser and do not press the submit button before completing the test. Take the test with complete honesty.")



document.write(
    `
    
    <style>
    
    
    .q li{
    font-size: 30px;
    list-style-type: decimal;
    margin-bottom: 10px;
}
.q{
    font-size: 20px;
}
.q input{
    margin-left: 30px;
}

.main{
    background-color: whitesmoke;
    display: flex;
    height: 200px;
}
.time{
    /* background-color: blue; */
    display: flex;
    width: 10%;
    align-items: end;
    justify-content: end;
    margin-top: 40px;
    margin-right: 10px;
    padding: 0px;
}
.t{
    margin-right: 5px;
}
.heading{
    width: 90%;
    text-align: center;
    font-size: 25px;
}
.heading h1{
    text-decoration: underline;
    text-shadow: 2px 10px 5px black;
    margin-left: 60px;
}
.main2{
    background-color: whitesmoke;
}
.main4{
    background-color: whitesmoke;
}
p{
    color: red;
}
.end{
    display: flex;
    justify-content: space-evenly;
    margin-top: 20px;
}
.btn{
    height: 40px;
    width: 100px;
    font-size: large;
    background-color: gray;
    color: black;
    border-radius: 10px;
    font-weight: bold;
    box-shadow: 2px 2px 2px black;
}
input:hover{
    cursor: pointer;
}
.btn:hover{
    background-color: black;
    color: white;
}

/* //////jscksmcsc */


.main3{
    background-color: skyblue;
    width: 100%;
    border-style: groove;
    align-items: center;
    align-content: center;
    margin: auto;

}
.form{
    background-color: aqua;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    width: 70%;
    margin: auto;
    
}
.form h1{
    font-style: italic;
    text-decoration: underline;
    text-shadow: 2px 2px 8px  black;
    font-size: 50px;
}
.form .inp1{
    margin-top: 10px;
    margin-bottom: 20px;
    height: 30px;
    font-size: 15px;
    border-radius: 4px;
}
.form .inp2{
    margin-top: 10px;
    margin-bottom: 20px;
    height: 30px;
    font-size: 15px;
    border-radius: 4px;
}.form .inp3{
    margin-top: 10px;
    margin-bottom: 20px;
    height: 30px;
    font-size: 15px;
    border-radius: 4px;
}
.input{
    margin-top: 0px;
    font-size: 20px;
}
.form label{
    font-size: 20px;
}
.form button{
    margin-top: 20px;
    height: 40px;
    width: 100px;
    margin-bottom: 20px;
    background-color: blue;
    color: white;
    border-radius: 50px;
    font-weight: bolder;
    font-size:large;
}
button:hover{
    cursor: pointer;
    background-color: black;
}
    
    </style>
    
    
    
    
    <div class="main4">
    <div class="main">
        <div class="heading">
        <h1>Knowledge Quizz</h1> 
        <h2 style="margin-left: 40px;">By Masab</h2> 
        <h5 id="heading" style="margin-left:40px; ">Hye dear candidate ${name}</br> Education: ${education}</br> Iq level: ${iq}</h5>
        </div> 
        <div class="time">
            <h2 class="t">Time </h2>
        <h2 id="min">10:</h2>
        <h2 id="sec">59</h2>
        </div>
    </div>
   
<div class="main2">
</br>
</br></br></br></br>
    <div class="q" style="margin-top: 60px;">
        <h3>Q1: Who is the first governor-general of Pakistan ?</h3>
        <input type="radio" name="a" id="">  <label for="">Liaqat Ali Khan</label> <br>
        <input onclick="check()" type="radio" name="a" id="ans1">  <label for="">Muhammad Ali Jinnah</label> <br>
        <input type="radio" name="a" id="">  <label for="">Allama Iqbal</label> <br>
    </div>

    <div class="q">
        <h3>Q2: Mom is important than money ?</h3>
        <input onclick="check1()" type="radio" name="b" id="ans2">  <label for="">Offcourse</label> <br>
        <input  type="radio" name="b" id="">  <label for="">Average</label> <br>
        <input type="radio" name="b" id="">  <label for="">No</label> <br>
    </div>

    <div class="q">
        <h3>Q3: Karachi as known as ?</h3>
       <input type="radio" name="c" id="">  <label for="">City of beauty</label> <br>
       <input type="radio" name="c" id="">  <label for="">City of money</label> <br>
       <input onclick="check2()" type="radio" name="c" id="ans3">  <label for="">City of lights</label> <br>
   </div>

   <div class="q">
    <h3>Q4: Select right spelling in given below ?</h3>
   <input type="radio" name="d" id="">  <label for="">Enterval</label> <br>
   <input onclick="check3()" type="radio" name="d" id="ans4">  <label for="">Interval</label> <br>
   <input type="radio" name="d" id="">  <label for="">Entarvel</label> <br>
</div>

<div class="q">
    <h3>Q5:What is "injury" related to ?</h3>
   <input onclick="check4()" type="radio" name="e" id="ans5">  <label for="">Eccidents</label> <br>
   <input type="radio" name="e" id="">  <label for="">Strong</label> <br>
   <input type="radio" name="e" id="">  <label for="">Non of these</label> <br>
</div>

<div class="q">
    <h3>Q6: Ice is the solid form of ?</h3>
   <input type="radio" name="f" id="">  <label for="">Cream</label> <br>
   <input type="radio" name="f" id="">  <label for="">Pop</label> <br>
   <input onclick="check5()" type="radio" name="f" id="ans6">  <label for="">Water</label> <br>
</div>

<div class="q">
    <h3>Q7: The real actors who perform "lo maan liya humne.." official song 😜 ?</h3>
   <input type="radio" name="g" id="">  <label for="">Emraan Hashmi & Isha Sharvani</label> <br>
   <input  onclick="check6()" type="radio" name="g" id="ans7">  <label for="">Emraan Hashmi & Kriti</label> <br>
   <input type="radio" name="g" id="">  <label for="">Isha Sharvani & Shardha Kapoor</label> <br>
</div>

<div class="q">
    <h3>Q8: Mobiles filters is very important for ?</h3>
   <input onclick="check7()" type="radio" name="h" id="ans8">  <label for="">Social girls</label> <br>
   <input type="radio" name="h" id="">  <label for="">Smart boys</label> <br>
   <input type="radio" name="h" id="">  <label for="">Both</label> <br>
</div>
<div class="q">
    <h3>Q9: Life is a ?</h3>
   <input type="radio" name="i" id="">  <label for="">Bubble of water</label> <br>
   <input type="radio" name="i" id="">  <label for="">Exam</label> <br>
   <input onclick="check8()" type="radio" name="i" id="ans9">  <label for="">Both</label> <br>
</div>
<div class="q">
    <h3>Q10: Aalia Bhutt is a famous ?</h3>
    <input onclick="check9()" type="radio" name="j" id="ans10">  <label for="">Actor</label> <br>
   <input type="radio" name="j" id="">  <label for="">Doctor</label> <br>
   <input type="radio" name="j" id="">  <label for="">Designer</label> <br>
</div>
<div class="q">
    <h3>Q11: The biggest reason that is destroying the mindset of this generation is ?</h3>
    <input type="radio" name="k" id="">  <label for="">Mobile</label> <br>
    <input onclick="check10()" type="radio" name="k" id="ans11">  <label for="">Social Media & Status</label> <br>
   <input type="radio" name="k" id="">  <label for="">Job</label> <br>
</div>
<div class="q">
    <h3>Q12: Full form of FSP which related with IT feild is ?</h3>
    <input onclick="check11()" type="radio" name="l" id="ans12">  <label for="">Full Stack Programer</label> <br>
    <input type="radio" name="l" id="">  <label for="">First Stage processor</label> <br>
   <input type="radio" name="l" id="">  <label for="">Form Site Pass</label> <br>
</div>
<div class="q">
    <h3>Q13: My demo portfolio link which located in my instagram id is ?</h3>
    <input type="radio" name="m" id="">  <label for="">ansariportfolio.app</label> <br>
    <input type="radio" name="m" id="">  <label for="">myfolio.netlify.app</label> <br>
    <input onclick="check12()" type="radio" name="m" id="ans13">  <label for="">masabportfolio.netlify.app</label> <br>
</div>
<div class="q">
    <h3>Q14: Divine Retribution is for 🔄 ?</h3>
    <input type="radio" name="n" id="">  <label for="">Me</label> <br>
    <input onclick="check13()" type="radio" name="n" id="ans14">  <label for="">Everyone</label> <br>
    <input type="radio" name="n" id="">  <label for="">You</label> <br>
</div>
<div class="q">
    <h3>Q15: Working is matter not size of 😊 ?</h3>
    <input type="radio" name="o" id="">  <label for="">Pen</label> <br>
    <input type="radio" name="o" id="">  <label for="">Medicine</label> <br>
    <input onclick="check14()" type="radio" name="o" id="ans15">  <label for="">Both</label> <br>
</div>
<div class="q">
    <h3>Q16: Peace is matter not speed in 🤨 ?</h3>
    <input onclick="check15()" type="radio" name="p" id="ans16">  <label for="">None of these</label> <br>
    <input type="radio" name="p" id="">  <label for="">Running</label> <br>
    <input type="radio" name="p" id="">  <label for="">listining</label> <br>
</div>
<div class="q">
    <h3>Q17: Mazar E Quid is located on ?</h3>
    <input type="radio" name="q" id="">  <label for="">Saddar</label> <br>
    <input type="radio" name="q" id="">  <label for="">4k chowrangi</label> <br>
    <input onclick="check16()" type="radio" name="q" id="ans17">  <label for="">Numaish</label> <br>
</div>
<div class="q">
<h3>Q18: Badin is the country of ?</h3>
<input onclick="check17()" type="radio" name="r" id="ans18">  <label for="">None of these</label> <br>
    <input type="radio" name="r" id="">  <label for="">Quetta</label> <br>
    <input type="radio" name="r" id="">  <label for="">Islamabad</label> <br>
</div>
<div class="q">
<h3>Q19: According to reality 70% girls find only money in boys beside love 🤫 ?</h3>
<input type="radio" onclick="checkOthers()" name="s" id="">  <label for="">Ignore it</label> <br>
<input type="radio" name="s" id="">  <label for="">Disagree</label> <br>
<input onclick="check18()" type="radio" name="s" id="ans19">  <label for="">Agree</label> <br>
</div>
<div class="q">
<h3>Q20: If someone continously ignore you then you give him in return ?</h3>
<input type="radio" name="t" id="">  <label for="">Love 💔</label> <br>
<input onclick="check19()" type="radio" name="t" id="ans20">  <label for="">Distance 😊</label> <br>
<input type="radio" name="t" id="">  <label for="">Place on head 😆</label> <br>
</div>
<div class="q">
<h3>Q21: Infront of random girls; look,smile then ignore makes a boy personality ?</h3>
<input type="radio" name="u" id="">  <label for="">Attractive 👀</label> <br>
<input type="radio" name="u" id="">  <label for="">Valueable 🌊</label> <br>
<input onclick="check20()" type="radio" name="u" id="ans21">  <label for="">Both 👀🌊</label> <br>
</div>
<div class="q">
<h3>Q22: Nowadays, there are many girls who wear hijab but beside it get into false relationships easily. 🤷‍♂️ ?</h3>
<input type="radio" name="v" id="">  <label for="">No</label> <br>
<input onclick="check21()" type="radio" name="v" id="ans22">  <label for="">Yes</label> <br>
<input type="radio" onclick="checkOther()" name="v" id="">  <label for="">ignore</label> <br>
</div>
<div class="q">
<h3>Q23: There are many boys and girls here who have neither a business nor any specific reason, yet they are using two SIM cards 😇 ?</h3>
<input onclick="check22()" type="radio" name="w" id="ans23">  <label for="">Right</label> <br>
<input type="radio" name="w" id="">  <label for="">Wrong</label> <br>
<input type="radio" name="w" id="">  <label for="">ignore</label> <br>
</div>
<div class="q">
<h3>Q24: According to Q22 & 23, we should choose a good partner 💎 based on their nature and ?</h3>
<input onclick="check23()" type="radio" name="x" id="ans24">  <label for="">Character</label> <br>
<input type="radio" name="x" id="">  <label for="">Beauty</label> <br>
<input type="radio" name="x" id="">  <label for="">Money</label> <br>
</div>
<div class="q">
<h3>Q25: How many gear in 70cc bike ?</h3>
<input type="radio" name="y" id="">  <label for="">3</label> <br>
<input type="radio" name="y" id="">  <label for="">8</label> <br>
<input onclick="check24()" type="radio" name="y" id="ans25">  <label for="">4</label> <br>
</div>
<div class="q">
<h3>Q26: What happens if you press the TV remote harder when the battery is low ?</h3>
<input type="radio" name="z" id="">  <label for="">The TV understands your frustration and turns on 🤣</label> <br>
<input onclick="check25()" type="radio" name="z" id="ans26">  <label for=""> Nothing, but you feel like a genius 🤣</label> <br>
<input type="radio" name="z" id="">  <label for="">The remote starts working like new 🤣</label> <br>
</div>
<div class="q">
<h3>Q27: Why do some girls open mouth when putting on mascara 😎?</h3>
<input type="radio" name="aa" id="">  <label for="">It's a secret beauty hack</label> <br>
<input type="radio" name="aa" id="">  <label for=""> Mascara companies designed it this way</label> <br>
<input onclick="check26()" type="radio" name="aa" id="ans27">  <label for=""> No one knows, but some girls do it</label> <br>
</div>
<div class="q">
<h3>Q28: How many bones are in the human body ?</h3>
<input onclick="check27()" type="radio" name="bb" id="ans28">  <label for="">206</label> <br>
<input type="radio" name="bb" id="">  <label for="">209</label> <br>
<input type="radio" name="bb" id="">  <label for="">609</label> <br>
</div>
<div class="q">
<h3>Q29: A girl who starts earning outside before marriage has the ability to disrespect her husband during his hard times. ?</h3>
<input onclick="check28()" type="radio" name="cc" id="ans29">  <label for="">But not all girls, maybe 70%</label> <br>
<input type="radio" name="cc" id="">  <label for="">No</label> <br>
<input type="radio" name="cc" id="">  <label for="">Yess all</label> <br>
</div>
<div class="q">
<h3>Q30: So, how did you find the test I created ?</h3>
<input type="radio" name="dd" id="">  <label for="">🏅</label> <br>
<input type="radio" name="dd" id="">  <label for="">🏅🎖</label> <br>
<input onclick="check29()" type="radio" name="dd" id="ans30">  <label for="">Bht achi programing thi 🏅🎖🏆</label> <br>
</div>





</div>
</div>

<div class="end">
<p><span>Notice:</span> kindly recheck your answers before submit...</p>

<p style="color: black;">After submit your result show in last</p>

<button id="btn" onclick="fooo()" class="btn" type="submit">Submit</button>
</div>



<script src="./app.js"></script>

    


`)

}



var jsMin = 10
var jsSec = 59
var min = document.getElementById("min").innerHTML
var sec = document.getElementById("sec").innerHTML
var interval;


interval = setInterval(function(){
    jsSec --
    document.getElementById("sec").innerHTML = jsSec
    if(jsSec == 0){
        jsMin --
        document.getElementById("min").innerHTML = jsMin + ":" 
        jsSec = 59
    }

    else if(jsMin == 0){
        jsSec = 0
        jsMin = 0
        clearInterval(interval)
        document.getElementById("min").innerHTML = 0 + ":"
        document.getElementById("sec").innerHTML = 0 + "0"
        alert("sorry! time up")
        document.getElementById("btn").disabled = true;

    }
}, 1000)

//// end time function

// check section

var ans1 = 0
var ans2 = 0
var ans3 = 0
var ans4 = 0
var ans5 = 0
var ans6 = 0
var ans7 = 0
var ans8 = 0
var ans9 = 0
var ans10 = 0
var ans11 = 0
var ans12 = 0
var ans13 = 0
var ans14 = 0
var ans15 = 0
var ans16 = 0
var ans17 = 0
var ans18 = 0
var ans19 = 0
var ans20 = 0
var ans21 = 0
var ans22 = 0
var ans23 = 0
var ans24 = 0
var ans25 = 0
var ans26 = 0
var ans27 = 0
var ans28 = 0
var ans29 = 0
var ans30 = 0




function checkOther(){
    alert("'Acha jee' ok continue")
}
function checkOthers(){
    alert("'Oh acha' ok continue")
}



// var add = 0

function check(){
    ans1 = 1
    // console.log(ans1)
}
function check1(){
    ans8 = 1
    // console.log(ans1)
}
function check2(){
    ans2 = 1
    // console.log(ans2)
}
function check3(){
    ans3 = 1
    // console.log(ans3)
}
function check4(){
    ans4 = 1
    // console.log(ans4)
}
function check5(){
    ans5 = 1
    // console.log(ans5)
}
function check6(){
    ans6 = 1
    // console.log(ans6)
}
function check7(){
    ans7 = 1
    // console.log(ans7)
}
function check8(){
    ans9 = 1
    // console.log(ans7)
}
function check9(){
    ans10 = 1
    // console.log(ans7)
}
function check10(){
    ans11 = 1
    // console.log(ans7)
}
function check11(){
    ans12 = 1
    // console.log(ans7)
}
function check12(){
    ans13 = 1
    // console.log(ans7)
}
function check13(){
    ans14 = 1
    // console.log(ans7)
}
function check14(){
    ans15 = 1
    // console.log(ans7)
}
function check15(){
    ans16 = 1
    // console.log(ans7)
}
function check16(){
    ans17 = 1
    // console.log(ans7)
}
function check17(){
    ans18 = 1
    // console.log(ans7)
}
function check18(){
    ans19 = 1
    // console.log(ans7)
}
function check19(){
    ans20 = 1
    // console.log(ans7)
}
function check20(){
    ans21 = 1
    // console.log(ans7)
}
function check21(){
    ans22 = 1
    // console.log(ans7)
}
function check22(){
    ans23 = 1
    // console.log(ans7)
}
function check23(){
    ans24 = 1
    // console.log(ans7)
}
function check24(){
    ans25 = 1
    // console.log(ans7)
}
function check25(){
    ans26 = 1
    // console.log(ans7)
}function check26(){
    ans27 = 1
    // console.log(ans7)
}
function check27(){
    ans28 = 1
    // console.log(ans7)
}
function check28(){
    ans29 = 1
    // console.log(ans7)
}function check29(){
    ans30 = 1
    // console.log(ans7)
}



// end check section
var add = 0
function fooo(){
    clearInterval(interval)
    add = ans1 + ans2 + ans3 + ans4 + ans5 + ans6 + ans7 + ans8 + ans9 + ans10 + ans11 + ans12 + ans13 + ans14 + ans15
    + ans16 + ans17 + ans18 + ans19 + ans20 + ans21 + ans22 + ans23 + ans24 + ans25 + ans26 +ans27 + ans28 + ans29 + ans30
    // console.log(add)

    


    if(add == 0){
        alert("Stupid! you do not attempt test, Now try again to register...")
    }
    else if(add <= 5){
        document.writeln( '<h1 style="color: red;">Oops! you are fail. Try again</h1>')
    }
    else if(add <= 10){
        document.writeln('<h1 style="color: blue;">you got 45% with D grade.</h1>')
    }
    else if(add <= 15){
        document.writeln('<h1 style="color: blue;">you got 50% with D grade.</h1>')
    }
    else if(add <= 20){
        document.writeln('<h1 style="color: blue;">you got 55% with C grade.</h1>')
    }
    else if(add <= 25){
        document.writeln('<h1 style="color: blue;">you got 65% with B grade.</h1>')
    }
    else if(add <= 28){
        document.writeln('<h1 style="color: blue;">Congratulation you got 80% with A grade.</h1>')
    }
    else if(add <= 30){
        document.writeln('<h1 style="color: blue;">Congratulation you got 100% with "A+" grade.</h1>')
    }
   

    document.getElementById("btn").disabled = true;
    
}


