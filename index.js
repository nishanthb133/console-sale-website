let imageContainer=document.getElementById("bg-img");
let buttonContainer=document.getElementById("button1");

imageContainer.style.position="relative";

let img = document.createElement("img");
img.src="https://images.pexels.com/photos/7562249/pexels-photo-7562249.jpeg";
img.style.width="100%" ;
img.style.height="100vh";
img.style.objectFit="cover"
img.alt="My Image"

imageContainer.appendChild(img);


let text=document.createElement("h1");

text.innerHTML="Modern Gadgets";

text.style.position="absolute";
text.style.top="50%";
text.style.left="50%";
text.style.transform="translate(-50%,-50%)";
text.style.color="white";
text.style.fontSize="50px";
text.style.textAlign = "center";

imageContainer.appendChild(text);

let para =document.createElement("p");

para.innerHTML = 
"Welcome to Modern Gadgets Explore the latest technology <br>" +
"New Games in an Gaming World";


para.style.position ="absolute";
para.style.top="70%";
para.style.left="50%";
para.style.transform="translate(-50%, -50%)";
para.style.color="white";
para.style.fontSize="25px";
para.style.textAlign="center";

imageContainer.appendChild(para);


document.getElementById('animatedBtn').addEventListener('click', function() {
   this.classList.add('active');
   setTimeout(() => this.classList.remove('active'), 300);
});

function  seachPage(){
   let search = document.getElementById("searchBox").value.toLowerCase();

   let blockedwords=[
      "porn",
      "xxx",
      "violence",
      "hack",
      "illegal",
      "drugs",
      "kill"
   ];

   let found=blockedwords.some(word => search.includes(word));
   
   if (search ===""){
      alert("Enter something to search");
      return;
   }

   if(found){
      alert("This search is not allowed");
      return;
   }

   if (search==="ps5"){
      window.location.href="https://www.playstation.com/en-in/ps5/";
   }
   else if (search==="xbox"){
      window.location.href="https://www.xbox.com/en-IN/";
   }
   else if(search==="nintendo"){
      window.location.href="https://www.nintendo.com/us/";
   }
   else {
      window.location.href= "https://www.google.com/search?q=" + search;
   }
}





let btn = document.getElementById("animatedBtn");

btn.addEventListener("click",function(){

    window.location.href="Newpage.html";

});