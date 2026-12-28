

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



about_button.addEventListener("mouseenter", function(){
    

    let rect = about_button.getBoundingClientRect();

    about_container.style.left = rect.left - 500 + "px";
    about_container.style.top = rect.bottom + "px";

    about_container.style.display = "flex";


});

about_button.addEventListener("mouseleave", function() {
    setTimeout(function() {
        
    }, 300);

    about_container.style.display = "none";
});
about_container.addEventListener("mouseenter", function(){
    

    let rect = about_button.getBoundingClientRect();

    about_container.style.left = rect.left - 500 + "px";
    about_container.style.top = rect.bottom + "px";

    about_container.style.display = "flex";


});

about_container.addEventListener("mouseleave", function(){
    about_container.style.display = "none";
});