//index.html dan ma'lumot charishi ===== document.querySelector
let matn = document.querySelector(".userList")

//main js da tag yaratish ====  document.createElement 
let div = document.createElement("div")




//js da yaratilgan tagni html berib yuboris ===== append

matn.append(div)



//yaratilgan yoki chaqirib olish ntag ichida matn qoshish === textcontent


matn.textContent = "salom"


//yaratilgan yoki chaqirib olingan tag ichiga qandsydur taglar qoshmoqchi bolsak === innerhtml
div.innerHTML=`
<div></div>
`


