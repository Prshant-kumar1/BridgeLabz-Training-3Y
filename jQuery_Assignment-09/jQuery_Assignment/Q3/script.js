$(document).ready(function () {
    // Toggle the answer belonging to the clicked question.
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    // Change question color while hovering.
    $(".question").hover(
        function () { $(this).css("color", "blue"); },
        function () { $(this).css("color", ""); }
    );

    // Double-clicking a question collapses all answers.
    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // Focus highlights the parent question.
    $(".answer input").focus(function () {
        $(this).parent().prev(".question").addClass("active");
    });

    // Blur removes the highlight.
    $(".answer input").blur(function () {
        $(this).parent().prev(".question").removeClass("active");
    });
});
