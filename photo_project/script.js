function filterPhotos(category){

let photos = document.querySelectorAll(".photo");

photos.forEach(function(photo){

if(category === "all" || photo.classList.contains(category)){
photo.style.display = "block";
}
else{
photo.style.display = "none";
}

});
closeImage();

}

function openImage(img){
let popup = document.getElementById("popup");
let popupImg = document.getElementById("popup-img");

popup.style.display = "flex";
popupImg.src = img.src;
}

function closeImage(){
let popup = document.getElementById("popup");
popup.style.display = "none";
}