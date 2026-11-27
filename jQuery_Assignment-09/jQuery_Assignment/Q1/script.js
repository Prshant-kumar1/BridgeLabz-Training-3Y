$(document).ready(function () {
    // Create a greeting based on the current time.
    let hour = new Date().getHours();
    let greeting = hour < 12 ? "Good Morning!" :
                   hour < 18 ? "Good Afternoon!" : "Good Evening!";
    $("#greeting").text(greeting);

    // Change the greeting to a motivational quote.
    $("#changeGreeting").click(function () {
        $("#greeting").text("Believe in yourself and keep moving forward!");
    });

    // Toggle the welcome message visibility.
    $("#toggleMessage").click(function () {
        $("#welcomeMessage").toggle();
    });

    // Show an alert when the greeting is clicked.
    $("#greeting").click(function () {
        alert("Hello! We are glad to see you.");
    });
});
