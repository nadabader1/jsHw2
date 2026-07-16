const params = new URLSearchParams(location.search);

const index = params.get("id");

let sites = [];


if (localStorage.getItem("sites") != null) {

  sites = JSON.parse(localStorage.getItem("sites"));

}


if (index != null && sites[index] != undefined) {

  document.querySelector(".siteName").textContent =
    sites[index].name;

  document.querySelector(".siteUrl").textContent =
    sites[index].url;

  document.querySelector(".email").textContent =
    sites[index].email;

  document.querySelector(".password").textContent =
    sites[index].password;

} else {

  document.querySelector(".card-body").innerHTML = `
    <h3>Site not found</h3>

    <a href="./index.html" class="btn btn-primary mt-3">
      Back
    </a>
  `;

}