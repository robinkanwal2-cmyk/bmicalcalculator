// console.log(document)
// console.log(a)

// function changeheading(){

//     let a = document.getElementById('heading')
//     a.innerHTML='hi <br> from suny'
    
// }

// let value = document.getElementById('heading').innerText
// console.log(value)


function bmi(){
    let height= document.getElementById('height').value
    let weight= document.getElementById('weight').value
    let h=height/100
    let result = weight/(h*h)
    rs=(result.toFixed(2));
    
    let category=''

        if (rs<18){
            category='underweight'
        }
        else if (rs>18 && rs<=30){
            category='good health'
        }

        else{
            category='obese'
        }
        console.log(category,rs)
        document.getElementById("bmiResult").innerText=`${rs}: ${category}` //string formatting
        
    }
    