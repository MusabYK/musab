//IMAGE SLIDER
let imgArray = [
    "Introduction_to_java_certificate.jpg",
    "Java_Intermediate_certificate.jpg",
    "HTML_certificate.jpg",
    "CSS_certificate.jpg",
    "Introduction_to_JavaScript_certificate.jpg"
]

let imgIndex = 0;
let img = document.getElementById("certificateImg");

function nextImg(){
    ++imgIndex;
   if(imgIndex >= imgArray.length){
    imgIndex = 0;
    }
    console.log(imgIndex);
    img.src = "certificates/"+imgArray[imgIndex];
}   

function prevImg(){
    --imgIndex;
    if(imgIndex <0){
        imgIndex = imgArray.length-1;
    }
    console.log(imgIndex);
   img.src = "certificates/"+imgArray[imgIndex];
}
setInterval(nextImg, 5000);