document.addEventListener("DOMContentLoaded", function () {
  var tabs = document.querySelectorAll(".day-tab[data-day]");
  var rows = document.querySelectorAll(".schedule-row[data-days]");

  if (!tabs.length || !rows.length) return;

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var day = tab.getAttribute("data-day");
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      rows.forEach(function (row) {
        var days = row.getAttribute("data-days").split(/\s+/);
        row.hidden = day !== "all" && !days.includes(day);
      });
    });
  });
});
