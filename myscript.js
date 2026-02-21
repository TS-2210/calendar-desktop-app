function update() {
  const now = new Date();
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const month = now.getMonth();
  const year = now.getFullYear();
  const day = now.getDate();
  document.getElementById("days").innerText = day;
  document.getElementById("month").innerText = `${monthNames[month]} ${year}`;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
}
update();
