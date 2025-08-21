//Signup Form

const signupForm= document.getElementById("signupForm");
if(signupForm){
  signupForm.addEventListener("submit", function(e)
{
    e.preventDefault();

let username= document.getElementById("username").value;
let email =document.getElementById("email").value;
let password = document.getElementById("password").value;

let user={username, email, password};
localStorage.setItem("user", JSON.stringify(user));

document.getElementById("message").style.color ="green";
document.getElementById("message").innerText="Signup Successful";
setTimeout(()=> window.location.href="login.html", 1500);
});
}

//loginForm

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("loggedInUser", storedUser.username);
      window.location.href = "index.html";
    } else {
      document.getElementById("loginMessage").innerText = "Invalid email or password ❌";
    }
  });
}

// Home Page (Welcome + Logout)
const welcome = document.getElementById("welcome");
if (welcome) {
  let loggedInUser = localStorage.getItem("loggedInUser");
  if (loggedInUser) {
    welcome.innerText = `Welcome, ${loggedInUser} `;
  } else {
    window.location.href = "login.html"; 
  }
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

