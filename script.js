function previewImage(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      document.getElementById("cardPhoto").src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}

function generateCard() {
  // Get values
  const name = document.getElementById("name").value;
  const father = document.getElementById("father").value;
  const email = document.getElementById("email").value;
  const course = document.getElementById("course").value;
  const batch = document.getElementById("batch").value;
  const cnic = document.getElementById("cnic").value;
  const phone = document.getElementById("phone").value;

  // Fill Card
  document.getElementById("cardName").textContent = name;
  document.getElementById("cardFather").textContent = father;
  document.getElementById("cardEmail").textContent = email;
  document.getElementById("cardCourse").textContent = course;
  document.getElementById("cardBatch").textContent = batch;
  document.getElementById("cardCnic").textContent = cnic;
  document.getElementById("cardPhone").textContent = phone;

  // Hide form, show card
  document.getElementById("formSection").style.display = "none";
  document.getElementById("cardSection").style.display = "flex";
}
