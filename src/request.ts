export async function getData(url: string) {
  const userWrapper = document.getElementById("userWrapper")!;
  const isResult = document.getElementById("isResult")!;
  try {
    const req = await fetch(url);

    if (!req.ok) {
      userWrapper.style.visibility = "hidden";
    } else {
      userWrapper.style.visibility = "visible";
    }
    
    if (!req.ok) {
      throw new Error("No result");
    } else {
      isResult.style.display = "none";
    }
    
    const data = await req.json();
    
    return data;
  } catch (error) {
    isResult.style.display = "block";
    isResult.style.position = "absolute";
    isResult.style.right = "110px";
  } finally {
    // stop loading...
  }
}
