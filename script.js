let name = document.getElementById("name");
let age = document.getElementById("age");
let symptoms = document.getElementById("symptoms");

let emergencyLevel = document.getElementById("emergencyLevel");
let recommendation = document.getElementById("recommendation");

function analyzeEmergency()
{
    let symptomText = symptoms.value.toLowerCase();

    if(symptomText.includes("chest pain"))
    {
        emergencyLevel.innerHTML = "High Risk 🚨";
        recommendation.innerHTML =
        "Immediate medical attention required";

        // Automatically send SOS
        sendSOS();
    }

    else if(symptomText.includes("fever"))
    {
        emergencyLevel.innerHTML = "Medium Risk ⚠️";
        recommendation.innerHTML =
        "Consult doctor soon";
    }

    else
    {
        emergencyLevel.innerHTML = "Low Risk ✅";
        recommendation.innerHTML =
        "Regular monitoring required";
    }
}



function getLocation()
{
    let location = document.getElementById("location");

    location.innerHTML = "Getting location...";

    if(navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition(
        
        function(position)
        {
            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            location.innerHTML =
            "Latitude: " + latitude +
            "<br>Longitude: " + longitude;

        },

        function(error)
        {
            location.innerHTML =
            "Error:" + error.message;
        });

    }

    else
    {
        location.innerHTML =
        "GPS not supported";
    }
}


function findHospital()
{
    if (navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition(function(position)
        {
            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            let googleMapsURL =
            "https://www.google.com/maps/search/hospitals/@" +
            latitude + "," + longitude + ",15z";

            window.open(googleMapsURL, "_blank");
        });
    }
    else
    {
        alert("GPS not supported");
    }
}



function sendSOS()
{
    let sos = document.getElementById("sosStatus");

    if (navigator.geolocation)
    {
        navigator.geolocation.getCurrentPosition(function(position)
        {
            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            let mapLink =
            "https://www.google.com/maps?q=" +
            latitude + "," + longitude;

            sos.innerHTML =
            "🚨 Emergency Alert Sent!<br><br>" +
            "Message:<br>" +
            "Emergency! I need help.<br>" +
            "Location: <a href='" + mapLink + "' target='_blank'>Open Location</a>";

            alert("SOS Alert Sent Successfully!");
        });
    }
    else
    {
        sos.innerHTML = "GPS not supported.";
    }
}