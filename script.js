

let modal_button = document.getElementById("closeModal");
let contactModal = document.getElementById("contactModal");

modal_button.addEventListener("click",function(){
    contactModal.style.display = "none";
});

let contact = document.getElementById("contact");
contact.addEventListener("click",function(){
    contactModal.style.display = "flex";
});

let about_button = document.getElementById("About_button");
let about_container = document.getElementById("about");


let timer;

function showAbout(){

    clearTimeout(timer);
    

    let rect = about_button.getBoundingClientRect();

    about_container.style.left = rect.left - 500 + "px";
    about_container.style.top = rect.bottom + "px";

    about_container.style.display = "flex";
    about_button.style.backgroundColor = "rgba(0, 0, 0, 0.3)"; 


}

function hideAbout(){
    timer = setTimeout(function() {
        about_button.style.backgroundColor = "transparent";
        about_container.style.display = "none";
    }, 300); 
}

about_button.addEventListener("mouseenter", showAbout);

about_button.addEventListener("mouseleave",hideAbout);
about_container.addEventListener("mouseenter", showAbout);

about_container.addEventListener("mouseleave",hideAbout);