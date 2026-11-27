$(document).ready(function () {
    // Basic hide/show effects.
    $("#hide").click(function () { $(".banner").hide(); });
    $("#show").click(function () { $(".banner").show(); });

    // Slide effects.
    $("#slideUp").click(function () { $(".banner").slideUp(); });
    $("#slideDown").click(function () { $(".banner").slideDown(); });

    // Fade effects.
    $("#fadeOut").click(function () { $(".banner").fadeOut(); });
    $("#fadeIn").click(function () { $(".banner").fadeIn(); });

    // Automatically rotate through banners every 5 seconds.
    let currentBanner = 0;
    $(".banner").hide().eq(currentBanner).fadeIn();

    setInterval(function () {
        $(".banner").eq(currentBanner).fadeOut();
        currentBanner = (currentBanner + 1) % $(".banner").length;
        $(".banner").eq(currentBanner).fadeIn();
    }, 5000);
});
