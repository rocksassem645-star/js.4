document.querySelector("#form").addEventListener("submit", function (event) {
  event.preventDefault();

  var job = document.querySelector("#job").value.trim();

  if (job === "") {
    alert("Please enter a job");
    return;
  }

  var jobList = document.querySelector("#job-list");

  // Create li
  var li = document.createElement("li");
  li.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2");

  // Job text
  var span = document.createElement("span");
  span.textContent = job;

  // Delete button
  var btn = document.createElement("button");
  btn.textContent = "x";
  btn.classList.add("btn", "btn-danger", "btn-sm");

  // When clicking remove → delete the li
  btn.addEventListener("click", function () {
    li.remove();
  });

  // Add elements
  li.appendChild(span);
  li.appendChild(btn);
  jobList.appendChild(li);

  // Clear input
  document.querySelector("#job").value = "";
});
