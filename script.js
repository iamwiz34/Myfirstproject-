
const SUPABASE_URL = "https://gnmfvgvaajrrjqpsozxr.supabase.co";

const SUPABASE_KEY = "sb_publishable_KhJLTB3edPYOBYEFg6_kqQ_MvP2EGij"

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Customer Contact Form
const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    statusMessage.textContent = "Sending your message...";

    const customerName = document.getElementById("customer_name").value;
    const customerEmail = document.getElementById("customer_email").value;
    const customerMessage = document.getElementById("customer_message").value;

    const { error } = await supabaseClient
        .from("customer_messages")
        .insert([
            {
                customer_name: customerName,
                customer_Email: customerEmail,
                Messages: customerMessage
            }
        ]);
        if (error) {
    statusMessage.textContent = "Error: " + error.message;
} else {
    statusMessage.textContent = "Your message was sent successfully!";
    form.reset();
}
});
