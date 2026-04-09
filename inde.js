function subscribe() {
    let email = document.getElementById("email").value;
    let error = document.getElementById("error");
    let input = document.getElementById("email");
  
    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  
    if(email.match(pattern)) {
      document.getElementById("mainCard").style.display = "none";
      document.getElementById("successCard").style.display = "block";
      document.getElementById("finalText").innerText =
        "A confirmation email has been sent to " + email;
    } else {
      error.style.display = "inline";
      input.classList.add("error");
    }
  }
  
  function dismiss() {
    location.reload();
  }