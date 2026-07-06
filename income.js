// Splash → Login
setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("login").style.display = "block";
}, 2000);

// Login
function login() {
    let name = document.getElementById("username").value;

    if(name === "") {
        alert("Please enter your name");
        return;
    }

    localStorage.setItem("user", name);

    document.getElementById("login").style.display = "none";
    document.getElementById("home").style.display = "block";

    document.getElementById("welcomeText").innerText = "Hello " + name + " 👋";
}

// Select Waste
function selectWaste(type) {
    document.getElementById("home").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("resultText").innerText = "Loading...";

    setTimeout(() => {
        let text = "";

        if(type === "crop") {
            text = "🌱 Compost (ఎరువు)\n💰 ₹3000/month";
        }
        else if(type === "animal") {
            text = "🔥 Biogas (గ్యాస్)\n💰 ₹5000/month";
        }
        else if(type === "leaves") {
            text = "🌿 Organic Fertilizer\n💰 ₹2000/month";
        }

        document.getElementById("resultText").innerText = text;
    }, 1000);
}

// Show Buyers
function showBuyers() {
    document.getElementById("result").style.display = "none";
    document.getElementById("buyers").style.display = "block";
}

// Back
function goHome() {
    document.getElementById("home").style.display = "block";
    document.getElementById("result").style.display = "none";
    document.getElementById("buyers").style.display = "none";
}