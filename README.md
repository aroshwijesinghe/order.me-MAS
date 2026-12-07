# Order.me Garment Network Simulation

Order.me is a browser-based multi-agent simulation of a garment factory. It models customer orders, production planning, staffing, inventory, logistics, deliveries, and agent communication.

## Prerequisites

- Node.js 20 or newer
- npm (included with Node.js)
- A modern browser, such as Chrome, Edge, or Firefox

Check the installed versions:

```powershell
node --version
npm --version
```

## Run locally

1. Open PowerShell in the repository root.
2. Start the web server:

```powershell
npm start
```

3. Open <http://localhost:3000> in a browser.

Keep the terminal open while using the website. Press `Ctrl+C` to stop the server.

The project uses Node.js built-in modules. There are no third-party runtime packages to install.

## Run on a different port

Set the `PORT` environment variable before starting the server:

```powershell
$env:PORT = 3001
npm start
```

Then open <http://localhost:3001>.

To start on another port on macOS or Linux:

```bash
PORT=3001 npm start
```

## Test

From the repository root, run:

```powershell
npm test
```

The test command checks the factory engine and frontend scheduling, routing, and road logic.

## Follow an order

The factory starts paused at hour 0 with three orders. To follow the sports jersey order from production to delivery, use these views in sequence.

1. On the **Factory map**, select **Sports jerseys** (`ORD-102`) under **Customer orders** to inspect the order. Its urgent priority puts it ahead of the high- and normal-priority orders when agents reserve capacity.
2. Select **Close profile**, then open **Order calendar** to see when cutting, sewing, and finishing are scheduled. The calendar also shows truck dispatch, arrival at Sports Retail, and return to the depot.
3. Select **Advance 1 hour** to move through the schedule, or **Run simulation** for automatic progression. On the map, **Next step (+15 min)** lets you follow a truck in smaller increments.
4. Open **Agent messages** to review the decisions behind the schedule. Use **Previous** and **Next** to inspect individual messages.

To add your own order, select **Place customer order**, enter the quantity, destination, priority, and due hour, then select **Send customer to reception**. Advance time until the visitor reaches reception and submits the order. For a stream of new orders, enable **Random customer arrivals** on the map.

## See how agents handle an outage

### Explore the 13 MAS behaviours on the map

Under **Live network**, select a button in **Explore MAS behaviours**. The buttons are grouped into communication and teamwork, agent structure and execution, and adaptive and emergent behaviour. Each opens a separate scripted teaching scenario with its definition, step explanation, highlighted agents, message arrows, and changing agent statuses.

Use **Play scenario**, **Next step**, or **Replay from start** to follow the example. **Back to behaviours** or Escape closes it; changing views also exits. Demonstrations never call the factory action API or change its orders and resources. A running shared factory continues in the background. These examples illustrate the concepts; their outcomes are scripted rather than calculated by the production engine.

Direct links are supported, for example `http://localhost:3000/#demo=negotiation`.

### Change the shared factory environment

Each scenario under **MAS demonstrations** resets the shared factory before applying its change. Select **Production line outage** to pause sewing line A. In **Order calendar**, enable **Previous production plan** to compare the original reservations with the work reassigned to sewing line B. Return to **MAS demonstrations** to inspect the shared capacity notice board.

All browser tabs connected to the same server share one in-memory factory. **Reset** or a server restart restores the three starting orders.

## Project structure

```text
backend/
  engine.js       Factory agents, scheduling, planning, and world state
  engine.test.js  Backend regression tests
  server.js       HTTP server and API
frontend/
  index.html      Browser page
  app.js          Browser state and rendering
  routing.js      Message-route calculations
  roads.js        Road geometry and truck movement
  style.css       Website styles
  assets/         Local illustration assets
package.json      Project scripts and Node.js requirement
```

## Troubleshooting

### Port 3000 is already in use

Start the server on another port as shown in [Run on a different port](#run-on-a-different-port).

### Node.js is not found

Install Node.js 20 or newer, open a new terminal, and confirm `node --version` works.

### The page cannot connect

Make sure `npm start` is still running, then open the exact address printed in the terminal.
