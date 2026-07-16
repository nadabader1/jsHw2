const bookMarkForm = document.querySelector("#bookMarkForm");

const validator = new window.JustValidate("#bookMarkForm");

let sites = [];




if (localStorage.getItem("sites") != null) {

  sites = JSON.parse(localStorage.getItem("sites"));

}



validator.addField("#url", [

  {
    rule: "required",
    errorMessage: "URL is required"
  }

]);




validator.addField("#siteName", [

  {
    rule: "required",
    errorMessage: "Site name is required"
  },

  {
    rule: "minLength",
    value: 3,
    errorMessage: "Name must be at least 3 characters"
  },

  {
    rule: "maxLength",
    value: 15,
    errorMessage: "Name must not be more than 15 characters"
  }

]);




validator.addField("#email", [

  {
    rule: "required",
    errorMessage: "Email is required"
  },

  {
    rule: "email",
    errorMessage: "Email is not valid"
  }

]);




validator.addField("#password", [

  {
    rule: "required",
    errorMessage: "Password is required"
  },

  {
    rule: "minLength",
    value: 6,
    errorMessage: "Password must be at least 6 characters"
  }

]);




validator.onSuccess((event) => {

  event.preventDefault();

  const site = {

    url: bookMarkForm.url.value,

    name: bookMarkForm.name.value,

    email: bookMarkForm.email.value,

    password: bookMarkForm.password.value

  };

  sites.push(site);

  localStorage.setItem(
    "sites",
    JSON.stringify(sites)
  );

  displaySites();

  bookMarkForm.reset();

  Swal.fire({

    position: "top-end",

    icon: "success",

    title: "Site added successfully",

    showConfirmButton: false,

    timer: 2000

  });

});




function displaySites() {

  const result = sites.map((site, index) => {

    return `
      <tr>

        <td>${index + 1}</td>

        <td>${site.url}</td>

        <td>${site.name}</td>

        <td>

          <button
            type="button"
            class="btn btn-danger"
            onclick="removeSite(${index})"
          >
            Delete
          </button>

          <a
            href="./details.html?id=${index}"
            class="btn btn-info"
          >
            Details
          </a>

        </td>

      </tr>
    `;

  }).join("");

  document.querySelector(".data").innerHTML = result;

}


displaySites();




function removeSite(index) {

  Swal.fire({

    title: "Are you sure?",

    text: "Do you want to delete this site?",

    icon: "warning",

    showCancelButton: true,

    confirmButtonText: "Delete",

    cancelButtonText: "Cancel"

  }).then((result) => {

    if (result.isConfirmed) {

      sites.splice(index, 1);

      localStorage.setItem(
        "sites",
        JSON.stringify(sites)
      );

      displaySites();

      Swal.fire({

        title: "Deleted!",

        icon: "success",

        showConfirmButton: false,

        timer: 1500

      });

    }

  });

}