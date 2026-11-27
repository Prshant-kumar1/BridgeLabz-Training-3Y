$(document).ready(function () {
    // parent() gets the team container; find() gets all direct reports.
    $(".manager").click(function () {
        $(this).parent().find(".employee").addClass("highlight");
    });

    // next() is used to access the contact information after each employee.
    $(".employee").hover(
        function () { $(this).find(".contact").show(); },
        function () { $(this).find(".contact").hide(); }
    );

    // parent() -> department, children() -> team, find() -> employees.
    $(".department-title").click(function () {
        $(this).parent().children(".team").find(".employee")
            .css("background-color", "lightyellow");
    });

    // Pick a random employee and highlight its sibling employees.
    $("#randomEmployee").click(function () {
        $(".employee").removeClass("highlight");
        let employees = $(".employee");
        let selected = employees.eq(Math.floor(Math.random() * employees.length));
        selected.siblings(".employee").addClass("highlight");
        selected.addClass("highlight");
    });

    // parent() and find() demonstrate team collapse/expand.
    $("#collapseTeams").click(function () {
        $(".department-title").parent().find(".team").slideToggle();
    });
});
