// Isolated, scripted teaching scenarios. Never read or mutate the shared Factory.
const step = (title, detail, links, changes) => ({ title, detail, links, changes });
export const groups = ['Communication & teamwork', 'Agent structure & execution', 'Adaptive & emergent behaviour'];
export const scenarios = [
  { id:'communication', group:0, name:'Communication', definition:'Agents exchange information through peer-to-peer messages, broadcasting and a shared blackboard.', steps:[
    step('Peer-to-peer request','The customer asks the manager for 100 uniforms.', [['Customer','Manager']], {Customer:'100 uniforms requested',Manager:'Request received'}),
    step('Broadcast availability request','The manager sends the same capacity request to both sewing agents.', [['Manager','A'],['Manager','B']], {A:'Capacity requested',B:'Capacity requested'}),
    step('Publish on the blackboard','Both lines publish their free capacity on a shared board.', [['A','Board'],['B','Board']], {Board:'A: 60 · B: 40 garments'}),
    step('Read shared knowledge','The coordinator reads the board without asking either line directly.', [['Board','Coordinator']], {Coordinator:'100 garments available'})
  ]},
  { id:'coordination', group:0, name:'Coordination', definition:'Agents organize tasks and resources, synchronize actions and satisfy system-wide requirements.', steps:[
    step('Identify dependencies','Sewing must wait for cutting; dispatch must wait for finishing.', [['Manager','Coordinator']], {Coordinator:'Cut → sew → finish → dispatch'}),
    step('Reserve separate work slots','The coordinator assigns 60 garments to A and 40 to B, with no double booking.', [['Coordinator','A'],['Coordinator','B']], {A:'60 garments reserved',B:'40 garments reserved'}),
    step('Release material once','Stores reserves exactly 100 units for the combined allocation.', [['Coordinator','Stores']], {Stores:'100 reserved · 0 double allocated'}),
    step('Synchronize the handoff','Dispatch accepts a pickup only after both sewing jobs finish.', [['A','Logistics'],['B','Logistics']], {A:'60 complete',B:'40 complete',Logistics:'Pickup ready: 100 garments'})
  ]},
  { id:'negotiation', group:0, name:'Negotiation', definition:'Agents bargain and relax constraints to resolve conflicts and reach an agreement.', steps:[
    step('Request a tight deadline','The customer requests 100 garments by hour 4.', [['Customer','A']], {Customer:'Deadline H4',A:'Checking request'}),
    step('Counteroffer','Line A cannot meet H4 and offers H6 instead.', [['A','Customer']], {A:'Offer: H6',Customer:'H6 exceeds deadline'}),
    step('Relax both constraints','The customer accepts H5. A asks B to take 40 garments to meet it.', [['Customer','A'],['A','B']], {Customer:'Deadline relaxed to H5',A:'60 garments by H5',B:'Offer: 40 by H5'}),
    step('Accept the compromise','Both agents commit to the revised deadline.', [['B','A'],['A','Customer']], {Customer:'Accepted H5',A:'Contract accepted',B:'Contract accepted'})
  ]},
  { id:'interaction', group:1, name:'Multiple interacting agents', definition:'Agents collectively solve problems beyond any individual agent’s knowledge or capabilities.', steps:[
    step('One agent cannot fulfil the order','The manager knows the request but cannot supply fabric, sew or deliver.', [['Customer','Manager']], {Manager:'Needs specialist agents'}),
    step('Combine specialist capabilities','Stores supplies material and the production coordinator allocates work.', [['Manager','Stores'],['Stores','Coordinator']], {Stores:'100 units supplied',Coordinator:'Production allocated'}),
    step('Produce through interaction','Sewing agents report finished garments to dispatch.', [['Coordinator','A'],['A','Logistics']], {A:'100 garments finished',Logistics:'Ready to deliver'}),
    step('Complete the collective goal','The customer receives a result that no single agent could provide alone.', [['Logistics','Customer']], {Customer:'100 uniforms received',Manager:'Collective goal achieved'})
  ]},
  { id:'coupling', group:1, name:'Loose coupling', definition:'Connections are flexible: agents can join or disconnect while other agents continue.', steps:[
    step('Two registered lines','A and B advertise capacity to the shared board.', [['A','Board'],['B','Board']], {A:'Registered',B:'Registered',Board:'2 available lines'}),
    step('A disconnects','A leaves the network. B remains available and retains its own work.', [['B','Board']], {A:'Disconnected',B:'Still operating',Board:'1 available line'}),
    step('A new line joins','Line C registers independently and advertises 50 garments of capacity.', [['C','Board']], {C:'Joined · capacity 50',Board:'B + C available'}),
    step('Discover the replacement','The coordinator discovers C through the board and assigns new work.', [['Board','Coordinator'],['Coordinator','C']], {C:'New work accepted',Coordinator:'Connected to B + C'})
  ]},
  { id:'distributed', group:1, name:'Distributed resources and decisions', definition:'Resources, knowledge and decision-making are spread across agents.', steps:[
    step('Ask local specialists','An order requests material, production and transport independently.', [['Customer','Stores'],['Customer','A'],['Customer','Logistics']], {Stores:'Own inventory: 120',A:'Own capacity: 80',Logistics:'Own fleet: 1 truck'}),
    step('Inventory decides locally','Stores reserves 80 units using its inventory knowledge.', [['Stores','Customer']], {Stores:'80 reserved · 40 remaining'}),
    step('Production decides locally','A selects H2–H4 from its own calendar.', [['A','Customer']], {A:'Local slot selected: H2–H4'}),
    step('Transport decides locally','Dispatch selects H5 from its own fleet availability; no agent owns every resource.', [['Logistics','Customer']], {Logistics:'Local pickup: H5',Customer:'Three local decisions combined'})
  ]},
  { id:'parallel', group:1, name:'Parallel processing', definition:'Multiple agents perform tasks simultaneously rather than waiting for one another.', steps:[
    step('Split independent work','Two separate batches are ready for sewing at H2.', [['Coordinator','A'],['Coordinator','B']], {A:'Batch 1 ready',B:'Batch 2 ready'}),
    step('H2: both lines start','A and B work at the same simulated time.', [['A','Board'],['B','Board']], {A:'H2 · 0/50 sewn',B:'H2 · 0/50 sewn',Board:'2 concurrent jobs'}),
    step('H3: simultaneous progress','Both batches advance together, while Stores prepares the next batch.', [['A','Board'],['B','Board'],['Stores','Coordinator']], {A:'H3 · 25/50 sewn',B:'H3 · 25/50 sewn',Stores:'Next batch prepared'}),
    step('H4: both finish','Two 2-hour tasks finish in 2 hours elapsed, versus 4 hours sequentially in this example.', [['A','Logistics'],['B','Logistics']], {A:'H4 · 50/50 complete',B:'H4 · 50/50 complete',Logistics:'100 ready · 2 hours elapsed'})
  ]},
  { id:'cooperation', group:0, name:'Cooperation or competition', definition:'Agents may pursue a shared goal or compete to achieve their individual goals.', steps:[
    step('Compete for a contract','The customer will award one contract for 100 garments. A and B each want to win it.', [['Coordinator','A'],['Coordinator','B']], {A:'Seeking contract',B:'Seeking contract'}),
    step('Submit competing bids','A bids 600 for a batch of 60 and B bids 360 for a batch of 40. Both bids fall short of the required quantity.', [['A','Coordinator'],['B','Coordinator']], {A:'Bid: 60 for 600',B:'Bid: 40 for 360'}),
    step('Find a shared opportunity','Neither can fulfil 100 alone. They agree to split the order.', [['A','B'],['B','A']], {A:'Cooperate: take 60',B:'Cooperate: take 40'}),
    step('Deliver the common goal','Combined capacity fulfils the customer order while each line receives work.', [['A','Customer'],['B','Customer']], {Customer:'100 garments fulfilled',A:'60 supplied',B:'40 supplied'})
  ]},
  { id:'knowledge', group:1, name:'Knowledge-guided behaviour', definition:'Agents use their knowledge and domain rules to guide decisions.', steps:[
    step('A specialist order arrives','The customer requests delicate silk garments.', [['Customer','Coordinator']], {Customer:'Silk order',Coordinator:'Must select suitable equipment'}),
    step('Consult shared knowledge','The board records a rule: silk requires a fine-needle machine.', [['Coordinator','Board']], {Board:'Rule: silk → fine needle'}),
    step('Evaluate capabilities','A has heavy-duty equipment; B advertises a fine-needle machine.', [['A','Coordinator'],['B','Coordinator']], {A:'Heavy needle · unsuitable',B:'Fine needle · suitable'}),
    step('Choose using the rule','The coordinator assigns silk to B because its capability matches the rule.', [['Coordinator','B']], {B:'Silk order accepted',Coordinator:'Rule satisfied'})
  ]},
  { id:'adaptation', group:2, name:'Adaptation', definition:'The system adjusts its decisions when environmental conditions change.', steps:[
    step('Original plan','Line A is scheduled to make 100 garments by H4.', [['Coordinator','A']], {A:'100 garments planned',Customer:'Expected H4'}),
    step('Machine failure','A reports a fault after completing 40 garments.', [['A','Coordinator']], {A:'Fault · 40 complete',Coordinator:'60 remaining'}),
    step('Revise the allocation','The coordinator transfers the remaining 60 to B.', [['Coordinator','B']], {B:'Recovery job: 60 garments'}),
    step('Update the commitment','B finishes the recovery work and the customer receives a revised H6 commitment.', [['B','Coordinator'],['Coordinator','Customer']], {B:'60 complete',Customer:'Revised completion H6',Coordinator:'100 total · recovered'})
  ]},
  { id:'organization', group:2, name:'Self-organization', definition:'Agents reorganize their working relationships through local interaction.', steps:[
    step('An existing work relationship','A supplies sewing work to dispatch; B is idle.', [['A','Logistics']], {A:'Assigned to dispatch',B:'Idle'}),
    step('A becomes unavailable','Dispatch detects that its sewing partner is unavailable.', [['A','Logistics']], {A:'Unavailable',Logistics:'Needs a new partner'}),
    step('Peers discover one another','B advertises availability; dispatch reads the board and contacts B directly.', [['B','Board'],['Board','Logistics'],['Logistics','B']], {B:'Available to partner',Logistics:'New partner discovered'}),
    step('A new relationship forms','B and dispatch agree directly, without a manager assigning the partnership.', [['B','Logistics']], {B:'Partnered with dispatch',Logistics:'A → dispatch replaced by B → dispatch'})
  ]},
  { id:'emergence', group:2, name:'Emergent behaviour', definition:'Local decisions can produce a pattern across the network that no individual agent planned.', steps:[
    step('Each order follows one local rule','Six orders arrive together. Each reads the posted queues and chooses the shorter line. A tie goes to A. The board refreshes once per minute.', [['A','Board'],['B','Board']], {A:'0 orders waiting',B:'0 orders waiting',Board:'Posted queues: A 0 | B 0'}),
    step('A queue forms at A','All six read the same 0?0 snapshot before it refreshes, so all choose A. A completes one order before the next update.', [['Board','Customer'],['Customer','A']], {A:'5 waiting after serving 1',B:'0 waiting',Board:'Posted queues: A 5 | B 0'}),
    step('The next wave swings to B','Six more orders see B empty and all choose it. During that minute each line finishes one order.', [['Board','Customer'],['Customer','B']], {A:'4 waiting',B:'5 waiting',Board:'Posted queues: A 4 | B 5'}),
    step('The crowd swings back','The next six choose A together. Each order only tried to shorten its own wait, yet the whole factory shows alternating waves of congestion.', [['Board','Customer'],['Customer','A']], {A:'10 waiting before service',B:'5 waiting',Board:'Arrival waves: A, then B, then A'})
  ]},
  { id:'butterfly', group:2, name:'Butterfly effect', definition:'A small local change can cascade into a much larger consequence elsewhere in the network.', steps:[
    step('Two nearly identical mornings','At 08:00 the last express slot goes to the first batch marked ready. With an intact needle, A finishes 200 school jerseys at 07:59 and B finishes 20 samples at 08:00.', [['A','Logistics'],['B','Logistics']], {A:'Baseline: jerseys 07:59',B:'Samples 08:00',Logistics:'Baseline: jerseys go express',Customer:'Baseline: jerseys today'}),
    step('Change one needle','Run the same morning again. A spends two minutes replacing a bent needle. B works exactly as before.', [['A','Board'],['B','Board']], {A:'Jerseys ready 08:01',B:'Samples ready 08:00',Board:'First ready: B instead of A'}),
    step('The booking flips','At 08:00 dispatch awards the only express slot to B. When A reports ready one minute later, its jerseys go on the next morning manifest.', [['B','Logistics'],['A','Logistics']], {Logistics:'Today: samples | Tomorrow: jerseys',A:'200 jerseys held overnight',B:'20 samples sent today'}),
    step('At the school that afternoon','In the first run, 200 jerseys arrive before the tournament. In the second, the same 200 players start without them. Two minutes at one sewing machine changed which customer got the express delivery.', [['Logistics','Customer']], {Customer:'Tournament starts: 0 of 200 jerseys',Board:'Intact needle: 200 | Bent needle: 0'})
  ]}
];

export const agents = [
  ['Manager','Operations manager',14,21,1], ['Stores','Stores',14,69,3],
  ['Coordinator','Coordinator',37,21,4], ['Board','Shared blackboard',37,69,5],
  ['A','Sewing A',61,21,9], ['B','Sewing B',61,69,9],
  ['Logistics','Dispatch',85,69,6], ['Customer','Customer',85,21,11],
  ['C','Sewing C',61,45,9]
];

export function frameAt(scenario, index) {
  const statuses = Object.fromEntries(agents.map(([id]) => [id, id === 'C' ? 'Not registered' : 'Ready']));
  for (const frame of scenario.steps.slice(0, index + 1)) Object.assign(statuses, frame.changes);
  return { ...scenario.steps[index], statuses };
}
