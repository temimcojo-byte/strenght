// redirect.ts

// Define the redirect URL
const redirectUrl = "https://ipfs.io/ipfs/bafkreid7qg4mka27djeskijajc7juvaq2ofelh33uepjive3levggjqvqa"; // Replace with the URL you want to redirect to

// Handle the request
addEventListener("fetch", (event) => {
  event.respondWith(
    new Response(null, {
      status: 302, // HTTP status for redirection
      headers: {
        "Location": redirectUrl, // The URL to redirect to
      },
    })
  );
});
