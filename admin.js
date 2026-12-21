
const SUPABASE_URL = "https://gnmfvgvaajrrjqpsozxr.supabase.co";

// Copy your Publishable key from script.js
const SUPABASE_KEY = "sb_publishable_KhJLTB3edPYOBYEFg6_kqQ_MvP2EGij";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const loginForm = document.getElementById("login-form");
const loginStatus = document.getElementById("login-status");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    loginStatus.textContent = "Logging in...";

    const email = document.getElementById("admin-email").value;
    const password = document.getElementById("admin-password").value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        loginStatus.textContent = "Login failed: " + error.message;
        return;
    }

    loginStatus.textContent = "Login successful!";

    showCustomerMessages();
});

async function showCustomerMessages() {

    const { data: messages, error } = await supabaseClient
        .from("customer_messages")
        .select("*");

    if (error) {
        loginStatus.textContent = "Could not load messages: " + error.message;
        return;
    }

    const dashboard = document.createElement("section");
    dashboard.innerHTML = "<h2>Your Customer Messages</h2>";

    const logoutButton = document.createElement("button");
    logoutButton.textContent = "Log Out";

    logoutButton.addEventListener("click", async function() {
        await supabaseClient.auth.signOut();
        window.location.reload();
    });

    dashboard.appendChild(logoutButton);

    if (messages.length === 0) {
        dashboard.append("No customer messages yet.");
    }

    messages.forEach(function(item) {
        const card = document.createElement("div");
        const name = document.createElement("h3");
        const email = document.createElement("p");
        const message = document.createElement("p");

        name.textContent = item.customer_name;
        email.textContent = "Email: " + item.customer_Email;
        message.textContent = "Message: " + item.Messages;

        card.append(name, email, message);
        dashboard.appendChild(card);
    });

    document.body.replaceChildren(dashboard);
}
