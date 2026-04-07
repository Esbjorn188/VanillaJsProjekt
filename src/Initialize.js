import data from "../public/assets/json/temperature.json";
import gsap from "gsap";

class Initialize {
  constructor() {
    this.weather = data;

    this.header = document.createElement("header");
    this.header.id = "header";
    document.body.appendChild(this.header);
    document.getElementById("header").innerHTML = "Agents From New Eradu";

    this.Mcontainer = document.createElement("main");
    this.Mcontainer.id = "maincontainer";
    document.body.appendChild(this.Mcontainer);

    this.container = document.createElement("div");
    this.container.id = "container";
    this.Mcontainer.appendChild(this.container);

    this.agentsig = document.createElement("figure");
    this.agentsig.id = "agentsig";
    this.container.appendChild(this.agentsig);
    const showImg = document.createElement("img");
    showImg.id = "showImg";
    showImg.src = "../assets/images/Agent_1.png";
    this.agentsig.appendChild(showImg);

    this.agenttxarea = document.createElement("agenttxarea");
    this.agenttxarea.id = "agenttxarea";
    this.container.appendChild(this.agenttxarea);

    this.agentfac = document.createElement("div");
    this.agentfac.id = "agentfac";
    this.agenttxarea.appendChild(this.agentfac);

    this.agentd = document.createElement("div");
    this.agentd.id = "agentd";
    this.agenttxarea.appendChild(this.agentd);

    this.anameContainer = document.createElement("div");
    this.anameContainer.id = "anameContainer";
    document.body.appendChild(this.anameContainer);


    data.agents.forEach((item, index) => {

      const menuItems = document.createElement("div");
      menuItems.className = "txagent";
      menuItems.setAttribute("data-index", index);
      this.anameContainer.appendChild(menuItems);
      menuItems.textContent = item.aname;

      this.agent1v = document.createElement("video");
      this.agent1v.src = "./assets/mp4/Agent1V.mp4";
      this.agent1v.id = "agent1v";
      
      if (index === 0) menuItems.classList.add("active");

      if (index === 0) this.agentfac.innerHTML = item.faction;

      if (index === 0) this.agentd.innerHTML = item.deskription;

      menuItems.addEventListener("click", (e) => {


        this.agent1v.onended = function () {
          document.querySelector("#agent1v").style.display = "none";
        };

        if (index === 0) {
          this.agent1v.style.display = "block";
          this.agent1v.play();
          document.body.appendChild(this.agent1v);
        }

        this.anameContainer
          .querySelector(".active")
          ?.classList.remove("active");

        menuItems.classList.add("active");

        document.querySelector("#agentfac").textContent = item.faction;

        document.querySelector("#agentd").textContent = item.deskription;

        const imageSrc = item.img;
        console.log(imageSrc); //image name
        const img = "../assets/images/" + imageSrc; //image name
        let mImg = document.querySelector("#showImg"); //image path
        mImg.src = img; //DOM element

        this.imageSrc = gsap
          .timeline()
          .to("#showImg", { opacity: 0, duration: 0.1 })
          .to("#showImg", { opacity: 1, duration: 1 });
      }); //end addeventlistener
    }); //end loop
  } // END constructor
} // } // END class

export default Initialize;
