export async function getAzentaData() {
  const resp = await fetch("https://dnalc.cshl.edu/genewiz/json-new");
  const data = await resp.json();
  return data.data;
}

function convertToObject(data) {
  return data.reduce((result, item) => {
    const id = item.id;
    const fileName = item.file.split('/').pop().split('.').slice(0, -1).join('.');
    result[id] = fileName;
    return result;
  }, {});
} 

export async function getAzentaFiles(orderId) {
  const resp = await fetch(`https://dnalc.cshl.edu/genewiz/files-new?o=${orderId}`);
  const data = await resp.json();
  return convertToObject(data);
}

export function fixup(path) {
  const origin = document.location.origin.indexOf(":3003") !== -1 ? "http://zmeu.cshl.edu:8003" : (document.location.origin.indexOf("zmeu") !== -1 ? "http://zmeu.cshl.edu:8000" : document.location.origin);

  // Ensure the path starts with "/backend/" if it's not a full URL
  if (!path.startsWith("http://") && !path.startsWith("https://")) {
    if (!path.startsWith("/backend/")) {
      if (!path.startsWith("/")) {
          path = "/" + path;
      }
      path = "/backend" + path;
    }
  }

  // Use the URL constructor to generate the full URL based on origin
  const fullUrl = new URL(path, origin);
  
  return fullUrl.toString();
}
export async function postData(url, jsonData) {
  const fixedURL = fixup(url);
  try {
    const csrfToken = await getCSRF();
    const response = await fetch(fixedURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken, // Include CSRF token in request headers
      },
      credentials: "include", // Include credentials in the request
      body: JSON.stringify(jsonData),
    });
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("Failed to parse JSON response", err);
      data = { status: "error", message: "Invalid response from server" };
    }
    if (data && data.redirect) {
        document.location.href = data["redirect"];
    }
    if (data && data.error) {
      alert(`Error: ${data.error}`);
    } 
    if (data && data.status === "error") {
      alert(`Error: ${"message" in data ? data.message : "unknown error"}`);  
    }     
    if (data && data.warnings && data.warnings.length) {
      alert(data.warnings.join("\n"));
    }     

    return data;
  } catch (err) {
    return { status: "error" };
  }
}

export async function getData(url, jsonData) {
  const fixedURL = fixup(url);
  const queryString = new URLSearchParams(jsonData).toString();
  try {
    const csrfToken = await getCSRF();
    const response = await fetch(`${fixedURL}?${queryString}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken, // Include CSRF token in request headers
      },
      credentials: "include", // Include credentials in the request
    });
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.error("Failed to parse JSON response", err);
      data = { status: "error", message: "Invalid response from server" };
    }
    return data;
  } catch (err) {
    return { status: "error" };
  }
}

let cachedCsrfToken = null;
export async function getCSRF() {
  if (cachedCsrfToken) {
    return cachedCsrfToken;
  }
  const origin = document.location.origin.indexOf(":3003") !== -1 ? "http://zmeu.cshl.edu:8003" : (document.location.origin.indexOf("zmeu") !== -1 ? "http://zmeu.cshl.edu:8000" : document.location.origin);
  const csrfResponse = await fetch(origin + "/backend/csrf_token", {
    credentials: "include",
  });
  const { csrfToken } = await csrfResponse.json();
  cachedCsrfToken = csrfToken;
  return csrfToken;
}
