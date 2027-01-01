# Two Windows

The room is here. The sky is theirs.

![Two oil paintings of open windows](src/assets/pictures/windows.jpg)

Each window belongs to a room in one city and looks out on the sky of another, as it is right now. A swallow rests on your sill, flies into the distance and, three seconds later, arrives at the other window, on another device, anywhere in the world. The devices never talk to each other.

[Open it](https://danilodemorais.github.io/two-windows/) · [Em português](README.pt-BR.md)

## How it works

- **The flight is a function of time.** Given the two cities and the hour, every device calculates the same wing beat. There is no server, no account and no connection between the screens. Once the page is open, it works in airplane mode.
- **Clocks that are wrong are noticed.** The page compares the clock of the device with the date in the answers of its own web server and corrects it. The pause of almost three seconds between the windows hides what is left.
- **The sky is calculated.** Sun, Moon with its phase, and the brightest stars, looking from one city towards the other. The tests check it against the eclipse of 2 August 2027, among others.
- **The painting is made of strokes.** One shader draws a simple model that nobody sees. Tens of thousands of strokes read their colours and directions from it, stop at its edges and leave relief, which is then lit. WebGL 2, without libraries.
- **The note travels in the link**, after the `#`, which browsers do not send to servers. Anyone with the link can read it.
- **The QR code is written from scratch** and a real reader checks it in the tests.

The clouds, the land and the room are invented. This is not a weather forecast.

## Run it

Node 22.18 or newer.

```bash
npm install
npm run dev          # http://127.0.0.1:4310/two-windows/
npm run serve -- --lan   # also for phones in the same network
npm run check        # types, unit tests, build and tests in a real Chrome
```

| Folder | What is there |
| --- | --- |
| `src/sky` | Sun, Moon, stars and the colours of the hour |
| `src/paint` | Model, strokes, finish and the swallow |
| `src/pair` | Cities, link, clock, QR code and hours to call |
| `src/app` | The page in use |

Code under the [MIT licence](LICENSE). Barlow and Barlow Condensed under the [SIL Open Font License](src/assets/fonts/OFL.txt).
