regForm.onsubmit = function(e)
{
    e.preventDefault();

    users = JSON.parse(localStorage.users || "[]");

    users.push(
    {
        name: name.value,
        email: email.value,
        password: password.value
    });

    localStorage.users = JSON.stringify(users);

    open("list.html");
}