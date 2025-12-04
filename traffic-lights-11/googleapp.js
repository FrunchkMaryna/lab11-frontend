const BASE_URL = "https://script.google.com/macros/s/AKfycbzcqvfMQpREY95MgrWkQKHLAY5Ty3_KfryGFUJGG9d0FMje7kc3vLKGEv7jSOPDpI_vQA/exec";

export async function getAllLights() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Failed to fetch lights");
    return await res.json();
}

export async function getLight(id) {
    const res = await fetch(`${BASE_URL}?id=${id}`);
    if (!res.ok) throw new Error("Light not found");
    return await res.json();
}

export async function updateLight(id, newColor) {
   
    const res = await fetch(BASE_URL, {
        method: "POST",
        
        body: JSON.stringify({ id, color: newColor })
    });

    if (!res.ok) throw new Error("Failed to update");
    return await res.json();
}

export async function incrementClick(id) {

    const res = await fetch(BASE_URL, {
        method: "POST",
        body: JSON.stringify({ id, increment: true })
    });

    if (!res.ok) throw new Error("Failed to increment");
    return await res.json();
}