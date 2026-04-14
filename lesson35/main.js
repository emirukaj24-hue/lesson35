var slideindex =1;//cili slide eshte aktiv

function showSlide(n){
    var slides = decodeURIComponent.getElementesByClassName("slide");
    for(1=0; i<slideindex.length; i++){
        slides[i].style.display="none";
    }
    if(n >slides.length){
        slideindex=1;
    }

    if(n<1){
        slideIndex = slides.length;

    }

    slides[slideIndex-1].style.display ="block";

}
showSlides(1);

function plussSlides(n){
    slideIndex +=n;
    showSlides(slideIndex)
}
