# Order.me

A browser-based multi-agent simulation of a garment factory, where agents schedule orders from fabric and staffing through cutting, sewing, finishing, and delivery.

Order.me models customer orders, production planning, staffing, inventory, logistics, deliveries, and agent communication. One Node.js process holds the factory in memory. Every browser tab on that server shares the same world, and the simulation stays paused until you step or run it.

The opening factory has three customer orders, 650 m of fabric, 10 workers, four production stations (cutting, two sewing lines, and finishing), and two delivery trucks. Urgent orders are planned before high- and normal-priority orders.

## Features

- **Contract-net scheduling.** Each order calls for proposals. Stations and trucks offer time slots on a shared blackboard. The coordinator keeps the earliest complete production route, and logistics keeps the earliest delivery, with trip count as the tie-break.
- **Shared resources.** Stores reserve fabric once and issue it when cutting starts. HR staffs stations from the workers present, and that staffing sets each line's effective garments-per-hour rate.
- **Replanning under disruption.** Pausing a station, reducing the workforce, delaying the road, or taking a truck offline recalculates future slots. Work already in progress is kept.
- **Live factory map.** Advance one simulated hour, or 15 minutes at a time, and watch trucks, visiting customers, and message arrows. Random customer arrivals can add a stream of new orders.
- **Order calendar.** A day view and a resource timeline show cutting, sewing, finishing, truck dispatch, customer arrival, and the return to the depot. After a change, **Previous production plan** overlays the reservations that were replaced.
- **Agent messages.** Decisions are logged as typed messages with a conversation id, the `garment-network-v2` ontology, and the `capacity-contract-net` protocol. Replay them one by one.
- **Thirteen teaching scenarios.** On the factory map, **Explore MAS behaviours** opens scripted lessons grouped into communication and teamwork, agent structure and execution, and adaptive and emergent behaviour. A lesson explains each step, highlights the agents involved, and draws message arrows. These demonstrations do not call the factory action API or change orders and resources. Open one directly, for example [http://localhost:3000/#demo=negotiation](http://localhost:3000/#demo=negotiation).
- **Environment demonstrations.** **MAS demonstrations** resets the shared factory, then applies one change: a customer visit, a sewing-line outage, fewer workers, a fabric shortage, a paused fleet, a road delay, an urgent order, a new sewing line, lost sewing capacity, or random arrivals.

## Tech stack

[![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![HTML and CSS](https://img.shields.io/badge/frontend-HTML%2FCSS-e34f26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

The server and the factory engine use Node.js built-in modules only. There are no third-party runtime packages to install. The interface is static HTML, CSS, and browser JavaScript, served by `backend/server.js` with server-sent events for live updates.

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm (included with Node.js)
- A modern browser, such as Chrome, Edge, or Firefox

Check the installed versions:

```bash
node --version
npm --version
```

### Run locally

From the repository root:

```bash
npm start
```

Open <http://localhost:3000>. The process prints `Order.me running at http://localhost:3000` and listens on `127.0.0.1`. Keep the terminal open while using the site. Press `Ctrl+C` to stop the server.

The same command works in Windows PowerShell:

```powershell
npm start
```

### Run on a different port

```bash
PORT=3001 npm start
```

Then open <http://localhost:3001>.

On Windows PowerShell:

```powershell
$env:PORT = 3001
npm start
```

### Test

From the repository root:

```bash
npm test
```

`npm test` runs the Node.js test runner on the factory engine and on the frontend map, routing, road, and behaviour logic.

## Follow an order

The factory starts paused at hour 0 with three orders. To follow the sports jersey order from production to delivery, use these views in sequence.

1. On the **Factory map**, select **Sports jerseys** (`ORD-102`) under **Customer orders**. Its urgent priority puts it ahead of the high- and normal-priority orders when agents reserve capacity.
2. Select **Close profile**, then open **Order calendar** to see when cutting, sewing, and finishing are scheduled. The calendar also shows truck dispatch, arrival at Sports Retail, and return to the depot.
3. Select **Advance 1 hour** to move through the schedule, or **Run simulation** for automatic progression. On the map, **Next step (+15 min)** follows a truck in smaller increments.
4. Open **Agent messages**. Use **Previous** and **Next** to inspect individual messages.

To add your own order, select **Place customer order**, enter the quantity, destination, priority, and due hour, then select **Send customer to reception**. Advance time until the visitor reaches reception and submits the order. For a stream of new orders, enable **Random customer arrivals** on the map.

## See how agents handle an outage

### Explore the 13 MAS behaviours on the map

Under **Live network**, select a button in **Explore MAS behaviours**. Each button opens a separate scripted teaching scenario with its definition, a step explanation, highlighted agents, message arrows, and changing agent statuses.

Use **Play scenario**, **Next step**, or **Replay from start** to follow the example. **Back to behaviours** or Escape closes it. Changing views also exits. A running shared factory continues in the background. These examples illustrate the concepts. Their outcomes are scripted, rather than calculated by the production engine.

### Change the shared factory environment

Each scenario under **MAS demonstrations** resets the shared factory before applying its change. Select **Production line outage** to pause sewing line A. In **Order calendar**, enable **Previous production plan** to compare the original reservations with the work reassigned to sewing line B. Return to **MAS demonstrations** to inspect the shared capacity notice board.

**Reset**, or a server restart, restores the three starting orders.

## Project structure

```text
backend/
  engine.js          Factory agents, scheduling, planning, and world state
  engine.test.js     Backend regression tests
  server.js          HTTP server, JSON actions, and server-sent events
frontend/
  index.html         Browser page
  app.js             Browser state, map, calendar, and message rendering
  behaviour-ui.js    Teaching-scenario controls on the factory map
  behaviours.js      Thirteen scripted multi-agent behaviour lessons
  behaviours.test.js Behaviour scenario tests
  routing.js         Message-route calculations
  routing.test.js    Routing tests
  roads.js           Road geometry and truck movement
  roads.test.js      Road tests
  map.test.js        Map and scenario rendering tests
  style.css          Website styles
  assets/            Map artwork (network atlas, visitor, backdrop)
package.json         Scripts (`npm start`, `npm test`) and the Node.js requirement
LICENSE              MIT License
```

The map artwork in `frontend/assets/` is drawn by the page. `network-atlas.png` is the agent sprite sheet, `customer-visitor.png` is the visiting customer, and `atmosphere-bg.jpg` is the page backdrop.

## Troubleshooting

### Port 3000 is already in use

Start the server on another port as shown in [Run on a different port](#run-on-a-different-port).

### Node.js is not found

Install Node.js 20 or newer, open a new terminal, and confirm `node --version` works.

### The page cannot connect

Make sure `npm start` is still running, then open the exact address printed in the terminal.

## Author

[Arosh Wijesinghe](https://github.com/aroshwijesinghe), AI undergraduate at the University of Moratuwa, Sri Lanka.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Arosh Wijesinghe.
