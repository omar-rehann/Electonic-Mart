let data = JSON.parse(localStorage.getItem("product")) || [];
let icon = document.querySelector(".icon");
let all_produts = document.querySelectorAll(".products .box");
let login = document.querySelector(".login");
let signup = document.querySelector(".sign");
icon.addEventListener("click", function() {
    if (icon.classList.contains("fa-bars")) {
        icon.classList.add("fa-x");
        icon.classList.remove("fa-bars");

    } else {
        icon.classList.remove("fa-x");
        icon.classList.add("fa-bars");

    }



});
// start save in local storage
all_produts.forEach((e) => {
    e.onclick = function() {
        let box = e.parentElement;
        let product = {
            name_product: box.querySelector("h3").textContent,
            img_product: box.querySelector("img").src,
            price_product: box.querySelector("h5").textContent,
            matrial_product: box.querySelector("p").textContent,

        }

        data.push(product);
        window.localStorage.setItem("product", JSON.stringify(data));
        showMessage();
        showdata();

    }

});

function showdata() {
    let body_table = document.querySelector(".all_proucts table .content");
    body_table.innerHTML = ""
    for (let i = 0; i <= data.length; i++) {
        let result = `
     <tr>
                                <td>${i}</td>
                                <td>${data[i].name_product}/td>
                                <td><img src="${data[i].img_product}" alt=""></td>
                                <td>$30</td>

                                <td>${data[i].matrial_product}</td>
                                <td>
                                    <div class="icon text-start">
                                        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                        <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                    </div>


                                </td>

<td>
    <i class="fa-solid fa-trash" style="color: red; cursor: pointer;" onclick="removeitem(${i})"></i>
</td>
                            </tr>

    
    `
        body_table.innerHTML += result

    }

};

function removeitem(i) {
    data.splice(i, 1);
    window.localStorage.getItem("product", JSON.stringify(data));
    showdata();
};

function showMessage() {
    Swal.fire({
        title: 'Added!',
        text: 'The product has been successfully added to the cart.',
        icon: 'success',
        confirmButtonText: 'Okay',
        confirmButtonColor: '#0d6efd'
    });

};
// end local storage and function
// start event
login.addEventListener("click", function() {
    Swal.fire({
        title: 'Login',
        html: `
            <form id="loginForm">
                <input type="text" id="username" class="swal2-input" placeholder="Username" required>
                <input type="password" id="password" class="swal2-input" placeholder="Password" required>
            </form>
        `,
        showCancelButton: true,
        confirmButtonText: 'Login',
        cancelButtonText: 'Cancel',
        focusConfirm: false,
        preConfirm: () => {
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            if (!username || !password) {
                Swal.showValidationMessage('Please enter username and password');
                return false;
            }
            return { username, password };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            // Here you can add code to process the form data
            console.log('Username:', result.value.username);
            console.log('Password:', result.value.password);
            Swal.fire('Logged in successfully!', '', 'success');
        }
    });
});
signup.addEventListener("click", function() {
    Swal.fire({
        title: 'Sign Up',
        html: `
            <form id="signupForm">
                <input type="text" id="name" class="swal2-input" placeholder="Full Name" required>
                <input type="email" id="email" class="swal2-input" placeholder="Email" required>
                <input type="password" id="password" class="swal2-input" placeholder="Password" required>
            </form>
        `,
        showCancelButton: true,
        confirmButtonText: 'Sign Up',
        cancelButtonText: 'Cancel',
        focusConfirm: false,
        preConfirm: () => {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            if (!name || !email || !password) {
                Swal.showValidationMessage('Please enter all required fields');
                return false;
            }
            // Basic email format validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                Swal.showValidationMessage('Please enter a valid email address');
                return false;
            }
            return { name, email, password };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            // Here you can add code to process the form data
            console.log('Full Name:', result.value.name);
            console.log('Email:', result.value.email);
            console.log('Password:', result.value.password);
            Swal.fire('Signed up successfully!', '', 'success');
        }
    });


})
showdata();