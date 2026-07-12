loadPage("https://www.google.com");
async function loadPage(url) {
    const response = await fetch(url);
    const html = await response.text();
    console.log(html);
    document.getElementById("content-area").innerHTML = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)[1];
}