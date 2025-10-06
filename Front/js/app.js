
const btnSending = document.getElementById("sending");
const message = document.getElementById("message");
const baseUrl ="http://localhost:4000/api";
const endPointLogin = "/login";

btnSending.addEventListener("click", async(e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const response = await fetch(`${baseUrl}${endPointLogin}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error desconocido");
    }

    // Guardar token
    localStorage.setItem("token", data.token);
    message.className = "success";
    message.textContent = "Sesión iniciada correctamente";

    // Redireccionar o usar token
    // window.location.href = "/dashboard.html";

    console.log("Token:", data.token);
  } catch (err) {
    message.className = "error";
    message.textContent = `${err.message}`;
  }
});

