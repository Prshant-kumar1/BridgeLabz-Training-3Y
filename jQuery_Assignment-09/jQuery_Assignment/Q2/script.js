$(document).ready(function () {
    // Highlight the clicked product.
    $(".product").click(function () {
        $(".product").removeClass("highlight");
        $(this).addClass("highlight");

        // Read the data-stock attribute and alert when out of stock.
        if ($(this).data("stock") === "out") {
            alert("Sorry! This product is currently out of stock.");
        }
    });

    // Show extra details while hovering over a product.
    $(".product").hover(
        function () { $(this).find(".details").stop(true, true).slideDown(); },
        function () { $(this).find(".details").stop(true, true).slideUp(); }
    );

    // Toggle the selected class on the Favorite icon.
    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        $(this).text($(this).hasClass("selected") ? "♥" : "♡");
    });

    // Attribute selector: style products that have a discount.
    $('[data-discount]').css("border", "2px solid red");
});
