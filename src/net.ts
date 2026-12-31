// j8slay.net: the live sky. Visitors get music only for what is above their horizon now.
import { Body, Equator, Horizon, Observer } from "astronomy-engine"
import { songs, type Song } from "./songData"
import "./net.css"

const bodies: [string, Body, string][] = [
  ["Sun", Body.Sun, "#ffc72c"], ["Moon", Body.Moon, "#d8e2ec"], ["Mercury", Body.Mercury, "#a9a49b"],
  ["Venus", Body.Venus, "#e8c780"], ["Mars", Body.Mars, "#d45b3e"], ["Jupiter", Body.Jupiter, "#d7a66f"],
  ["Saturn", Body.Saturn, "#d8c58d"], ["Uranus", Body.Uranus, "#91e4e8"], ["Neptune", Body.Neptune, "#477bdf"],
  ["Pluto", Body.Pluto, "#c0a07f"],
]
// Jade's rule: the Sun and Moon always count as visible.
const always = new Set(["Sun", "Moon"])

const $ = (id: string) => document.getElementById(id)!
const svgNS = "http://www.w3.org/2000/svg"

function el(name: string, attrs: Record<string, string | number>, text?: string) {
  const node = document.createElementNS(svgNS, name)
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value))
  if (text) node.textContent = text
  return node
}

function play(song: Song) {
  const frame = document.createElement("iframe")
  frame.src = `https://www.bandlab.com/embed/?id=${song.embed}`
  frame.title = `Play ${song.title}`
  frame.allow = "autoplay"
  $("player").replaceChildren(frame)
}

let shown = ""
function draw(observer: Observer) {
  const now = new Date()
  const up = new Set<string>()
  const sky = $("sky")
  sky.replaceChildren(el("circle", { r: 90, class: "horizon" }),
    el("text", { x: 0, y: -96 }, "N"), el("text", { x: 0, y: 104 }, "S"),
    el("text", { x: 100, y: 4 }, "W"), el("text", { x: -100, y: 4 }, "E"))
  const labels: [number, number][] = []
  for (const [name, body, color] of bodies) {
    const eq = Equator(body, now, observer, true, true)
    const { altitude, azimuth } = Horizon(now, observer, eq.ra, eq.dec, "normal")
    if (altitude > 0 || always.has(name)) up.add(name)
    if (altitude <= 0) continue
    // Centre is straight up, the ring is the horizon. East is on the left, as when looking up.
    const r = 90 - altitude
    const a = (azimuth * Math.PI) / 180
    const x = -r * Math.sin(a), y = -r * Math.cos(a)
    // Put a label under its dot when another label is already in that spot.
    const taken = labels.some(([lx, ly]) => Math.abs(lx - x) < 24 && Math.abs(ly - (y - 6)) < 8)
    const ly = taken ? y + 10 : y - 6
    labels.push([x, ly])
    sky.append(el("circle", { cx: x, cy: y, r: 3.5, fill: color }), el("text", { x, y: ly }, name))
  }
  sky.removeAttribute("hidden")

  const list = songs.filter((song) => song.planets.some((planet) => up.has(planet)))
  const key = list.map((song) => song.slug).join()
  $("status").textContent = list.length
    ? `${list.length} ${list.length === 1 ? "song is" : "songs are"} in your sky right now.`
    : "No planets with music are up right now. Come back later."
  if (key === shown) return
  shown = key
  $("songs").replaceChildren(...list.map((song) => {
    const item = document.createElement("li")
    const button = document.createElement("button")
    button.type = "button"
    button.textContent = `${song.title} · ${song.planets.filter((planet) => up.has(planet)).join(", ")}`
    button.onclick = () => play(song)
    item.append(button)
    return item
  }))
}

let timer: number | undefined
$("look").addEventListener("click", () => {
  if (!navigator.geolocation) return void ($("status").textContent = "This browser cannot share a location, so there is no sky to show.")
  $("status").textContent = "Finding your sky…"
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const observer = new Observer(coords.latitude, coords.longitude, 0)
      $("look").hidden = true
      draw(observer)
      window.clearInterval(timer)
      timer = window.setInterval(() => draw(observer), 60_000)
    },
    () => { $("status").textContent = "Allow location to see your sky, then try again." },
    { timeout: 15_000 },
  )
})
