let myData = null;

const fetchData = async () => {

  const gender = document.getElementById("gender").value;

  const URL = `https://randomuser.me/api/?gender=${gender}`;

  const query = await fetch(URL);

  const data = await query.json();

  myData = data.results;

  const user = myData[0];

  document.getElementById("output").innerHTML = `
    <img src="${user.picture.large}">
    <p>${user.name.first} ${user.name.last}</p>
    <p>Age: ${user.dob.age}</p>
    <p>Birthday: ${user.dob.date}</p>
  `;

}

document.getElementById("btn").addEventListener("click", fetchData);
