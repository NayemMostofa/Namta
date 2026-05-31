 const container = document.getElementById("container");

    
    for (let i = 1; i <= 500; i++) {
      let box = document.createElement("div");
      box.className = "namta";
      

      for (let j = 1; j <= 10; j++) {
        let line = document.createElement("p");
        line.innerText = i + "×" + j + "=" + i*j
        box.appendChild(line);
      }

      container.appendChild(box);
    }