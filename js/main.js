const singers = [
  {
    name: "Tupac Shakur",
    dob: "06-16-1971",
    songs: ["Changes", "Heaven Ain't Hard To Find"],
    hometown: "East Harlem, New York",
  },
  {
    name: "Notorious B.I.G.",
    dob: "05-21-1972",
    songs: ["Juicy", "Victory"],
    hometown: "Brooklyn, New York",
  },
  {
    name: "Eminem",
    dob: "10-17-1972",
    songs: ["Beautiful", "Darkness"],
    hometown: "Saint Joseph, MO",
  },
  {
    name: "Drake",
    dob: "10-24-1986",
    songs: ["No New Friends", "Fire & Desire"],
    hometown: "Toronto, Canada",
  },
];

// Function to fill the Bootstrap table
function loadTable() {
  const tbody = document.querySelector("#singerTable tbody");
  singers.forEach((singer) => {
    const row = `
      <tr>
        <td>${singer.name}</td>
        <td>${new Date(singer.dob).toLocaleDateString()}</td>
        <td>${singer.songs.join(", ")}</td>
        <td>${singer.hometown}</td>
      </tr>
    `;
    tbody.insertAdjacentHTML("beforeend", row);
  });
}

// Load when page is ready
document.addEventListener("DOMContentLoaded", loadTable);
