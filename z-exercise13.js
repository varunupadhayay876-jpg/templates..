function createCard(title, cName, views, monthsold, duration, thumbnail) {
     let viewsCount
     if(views<1000000){
           viewsCount =views/1000+"k";
     }
     else if(views>1000000){
          viewsCount=views/1000000+"M";
     }
     else{
          viewsCount=views/1000+ "k"
     }
     let html = ` <div class="card">
            <div class="image">
                <img src="${thumbnail}"
                    alt="">
                    <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cName}. ${viewsCount}views. ${monthsold }year ago</p>
            </div>

          </div>`
          document.querySelector(".container").innerHTML=document.querySelector(".container").innerHTML+html
}


createCard("Don't watch my a to z Dsa" ,"Take u forward" , 2450000,2,"8:24","https://i.ytimg.com/vi/0bHoB32fuj0/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLAVoKegUccqztFRzv1Twe84uE9aJg"
           )