// Start Validation
document.forms[0].onsubmit = function (e) {
  let inputName = document.getElementById("name").value;
  let inputEmail = document.getElementById("email").value;
  let inputPhone = document.getElementById("phone").value;
  let inputDoctor = document.getElementById("doctor").value;
  let firstDate = document.getElementById("first-date").value;
  let secondDate = document.getElementById("second-date").value;
  let describe = document.getElementById("describe").value;

  if (
    inputName === "" ||
    inputEmail === "" ||
    inputPhone === "" ||
    inputDoctor === "" ||
    firstDate === "" ||
    secondDate === "" ||
    describe === ""
  ) {
    e.preventDefault();
  }
};

window.onscroll = function () {
  let topBtn = document.querySelector("#topBtn");
  if (window.scrollY > 100) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.scroll({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};
