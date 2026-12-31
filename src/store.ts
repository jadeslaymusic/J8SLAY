// j8slay.store: tick a box and it drops into a little basket that follows the cursor.
import "./store.css"

const shelf = document.getElementById("shelf") as HTMLFormElement
const basket = document.getElementById("basket")!
const inside = document.getElementById("inside")!
const count = document.getElementById("count")!

shelf.addEventListener("change", () => {
  const picked = [...shelf.querySelectorAll<HTMLInputElement>("input:checked")]
  count.textContent = String(picked.length)
  inside.replaceChildren(...picked.map((box) => {
    const item = document.createElement("li")
    item.textContent = box.value
    return item
  }))
})

// On a mouse or trackpad the basket trails the cursor. On touch screens it sits under the shelf.
if (matchMedia("(pointer: fine)").matches) {
  basket.classList.add("follows")
  addEventListener("pointermove", ({ clientX, clientY }) => {
    const x = Math.min(clientX + 22, innerWidth - basket.offsetWidth - 8)
    const y = Math.min(clientY + 22, innerHeight - basket.offsetHeight - 8)
    basket.style.transform = `translate(${x}px, ${y}px)`
    basket.classList.add("here")
  })
}
