document.addEventListener("DOMContentLoaded", (event) => {
  const infoBoxes = document.querySelectorAll(".info-box")
  const creditsModal = document.getElementById("credits-modal")
  const creditsBtn = document.getElementById("credits-btn")
  const closeCreditsBtn = document.getElementById("close-credits-btn")
  const exitBtn = document.getElementById("exit-btn")
  const allContainers = document.querySelectorAll(".animal-container, .flora-container")
  const Android = window.Android 

  function hideAllInfoBoxes() {
    infoBoxes.forEach((box) => {
      box.style.display = "none"
    })
  }

  allContainers.forEach((container) => {
    const video = container.querySelector(".animal-video")
    const image = container.querySelector(".flora-image")
    const audio = container.querySelector("audio")
    const infoIcon = container.querySelector(".info-icon")
    const infoBox = container.querySelector(".info-box")

    if (!video && !image) {
      return
    }

   
    if (video) {
      video.addEventListener("click", (e) => {
        
        if (e.target.classList.contains("info-icon")) {
          return
        }

        if (video.paused) {
          container.classList.add("playing")
          video.play()
          if (audio) {
            audio.play()
          }
        } else {
          container.classList.remove("playing")
          video.pause()
          video.currentTime = 0
          if (audio) {
            audio.pause()
            audio.currentTime = 0
          }
        }
      })

      
      video.addEventListener("ended", () => {
        container.classList.remove("playing")
        if (audio) {
          audio.pause()
          audio.currentTime = 0
        }
      })
    }

    
    if (image) {
      image.addEventListener("click", () => {
        if (audio.paused) {
          audio.play()
        } else {
          audio.pause()
          audio.currentTime = 0
        }
        
        image.classList.add("clicked")
        setTimeout(() => {
          image.classList.remove("clicked")
        }, 200)
      })
    }

    
    infoIcon.addEventListener("click", (e) => {
      e.stopPropagation() 
      const isVisible = infoBox.style.display === "block"
      hideAllInfoBoxes() 
      if (!isVisible) {
        infoBox.style.display = "block" 
      }
    })
  })

  
  document.getElementById("mural-container").addEventListener("click", hideAllInfoBoxes)


  creditsBtn.addEventListener("click", () => {
    creditsModal.style.display = "flex"
    hideAllInfoBoxes()
  })

  const xdevlabCard = document.querySelector(".credit-card.xdevlab")
  if (xdevlabCard) {
    xdevlabCard.addEventListener("click", () => {
      xdevlabCard.classList.toggle("flipped")
    })
  }

  closeCreditsBtn.addEventListener("click", () => {
    creditsModal.style.display = "none"
    const xdevlabCard = document.querySelector(".credit-card.xdevlab")
    if (xdevlabCard) {
      xdevlabCard.classList.remove("flipped")
    }
  })

 
  exitBtn.addEventListener("click", () => {
  
    if (typeof Android !== "undefined" && Android.exitApp) {
      
      Android.exitApp()
    } else {
      
      console.log("La función para salir de la App no está disponible en este entorno.")
      window.close()
    }
  })
})
