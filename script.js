
// Auto Slideshow for Gallery
      const galleryImgs = document.querySelectorAll(".gallery img");
      let current = 0;

      function showSlide(index) {
        galleryImgs.forEach((img, i) => {
          img.style.display = i === index ? "block" : "none";
        });
      }

      function nextSlide() {
        current = (current + 1) % galleryImgs.length;
        showSlide(current);
      }

      if (galleryImgs.length > 0) {
        showSlide(current);
        setInterval(nextSlide, 3000); // change every 3 seconds
      }

      // CONTACT

      document.getElementById("from").addEventListener("submit", function (e){
    e.preventDefault();
// name 
    const name = document.getElementById("name").value.trim();
  const nameError = document.getElementById("nameError");
  if (name === "") {
    nameError.textContent = "Name is required";
    nameError.style.display = "block";
    valid = false;
  } else {
    nameError.style.display = "none";
    valid = true;
  }

  //Email
  const email = document.getElementById("email").value.trim();
  const emailError = document.getElementById("emailError");
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    emailError.textContent = "Enter a valid email";
    emailError.style.display = "block";
    valid = false;
  } else {
    emailError.style.display = "none";
    valid = true;
    }

    if (valid==true) {
    alert("Form submitted successfully!");
     document.getElementById("from").reset();
 }
});