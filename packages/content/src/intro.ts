/**
 * The way in (gameplay/onboarding.md): the landing page, the short tour, and switching on the message view.
 * Plain modern voice (D2). The tour explains the game, never a networking idea (P-9).
 */

import { regions } from "./floors";

/** The landing page (ONB-01..04, 0010, 0044). It says plainly that Wirelight teaches networking. */
export const landing = {
  name: "Wirelight",
  headline: "Learn how computer networks really work, by bringing one back to life.",
  /** Who you are and what you do, in one line, under the headline (0130). */
  premise: "You're a repair robot in a ruined palace that is really a computer network. Fix it, one room at a time.",
  facts: ["Real Linux commands", "No experience needed", "Free, in your browser"],
  explore: "Enter the palace",
  /** Returning players: `Continue: <room title>` (0044). */
  continuePrefix: "Continue",
  /** A link to a room: `Play <room title>` (0044). */
  playPrefix: "Play",
  skip: "Skip intro",
  /** On a phone or a tablet without a keyboard: what Wirelight needs, in place of the way in. */
  phone: {
    title: "Made for a computer",
    body: "Wirelight is played with a keyboard on a bigger screen: you type real commands and watch the messages move through the rooms. Open this page on a laptop or desktop computer to play.",
  },
  enter: "Enter",
  enterHint: "to begin",
  more: "What is Wirelight?",
  /** Search engines and shared links (0131): the page's title and description. */
  seo: {
    title: "Wirelight: learn computer networking by playing a free browser game",
    description:
      "A free browser game for complete beginners. Fix a ruined computer network room by room with real Linux commands (ip, ping, ip route, tcpdump) and watch every message move. No install, no account.",
  },
  /** What it is and who it's for: the first thing under the fold (0131). */
  about: {
    title: "What is Wirelight?",
    body: [
      "Wirelight is a free game that teaches how computer networks really work, from the very beginning. You play a repair robot in a ruined palace, and the palace is a real network: machines, cables, switches and routers that have stopped passing messages.",
      "You see every message as a small light moving through the rooms, so you can watch exactly where it goes and where it gets stuck. Then you fix the problem with the same commands people type on real Linux machines, and the room comes back to life.",
    ],
    forTitle: "Who it's for",
    for: [
      "Complete beginners who have never opened a terminal",
      "Students starting a networking, Linux or cybersecurity course",
      "Anyone who has wondered what actually happens when a computer sends a message",
    ],
  },
  /** Pictures from the game, with what each shows (the README's screenshots). */
  shots: {
    title: "See it in action",
    items: [
      {
        src: "/shots/room-prologue.jpg",
        alt: "The Prologue: the robot's first room, with one cable to the kitchen",
        caption: "Your first room: one cable, one machine at the other end. Press Send and wait for an answer.",
      },
      {
        src: "/shots/room-unplugged.jpg",
        alt: "A room where messages have stopped arriving, and the player looks at the cable",
        caption: "Messages have stopped arriving. Find out what broke and get them through again.",
      },
      {
        src: "/shots/room-storm.jpg",
        alt: "A switch room flooded with copies of the same message",
        caption: "The halls are flooded with copies of the same message. Find the loop and stop the flood.",
      },
      {
        src: "/shots/room-arp.jpg",
        alt: "Wrapping a packet in a frame by hand",
        caption: "Do the network's job by hand: find who has an address and wrap the packet yourself.",
      },
      {
        src: "/shots/room-routers-terminal.jpg",
        alt: "A router room with the terminal open: ping says the network is unreachable",
        caption: "Real commands, real output: ping says the network is unreachable until you add the route.",
      },
      {
        src: "/shots/map.jpg",
        alt: "The map: machines, cables and moving messages seen from above",
        caption: "The map shows the whole network from above, with every message moving between machines.",
      },
    ],
  },
  /** A real session (output captured from Linux, packages/shell/test/golden): broken, fixed, working. */
  terminal: {
    title: "Real commands, real output",
    intro:
      "The terminal in Wirelight behaves like the one on a real Linux machine. What you learn here works on any Linux computer, server or router.",
    prompt: "root@left:~#",
    lines: [
      { command: "ping -c 1 10.0.2.20" },
      { output: "ping: connect: Network is unreachable" },
      { command: "ip route add default via 10.0.1.1" },
      { command: "ping -c 1 10.0.2.20" },
      {
        output:
          "PING 10.0.2.20 (10.0.2.20) 56(84) bytes of data.\n64 bytes from 10.0.2.20: icmp_seq=1 ttl=63 time=0.412 ms\n\n--- 10.0.2.20 ping statistics ---\n1 packets transmitted, 1 received, 0% packet loss, time 0ms",
      },
    ],
    commandsTitle: "Commands you'll use",
    commands: [
      "ip link",
      "ip addr",
      "ip route",
      "ip neigh",
      "ping",
      "traceroute",
      "tcpdump",
      "bridge fdb",
      "dhclient",
      "sysctl",
    ],
  },
  how: {
    title: "How it works",
    steps: [
      {
        title: "A network in ruins",
        body: "In the Palace of a Thousand Doors, every room is a machine, every doorway is where a cable plugs in, and every corridor is a cable. In each room, something has stopped the messages.",
      },
      {
        title: "Watch the messages",
        body: "You can see every message as a small light moving through the rooms. Catch one and open it to read what's inside.",
      },
      {
        title: "Fix it for real",
        body: "Each room is broken in a way real networks break. You fix it with the same commands people use on real Linux machines, and the room comes back to life.",
      },
    ],
  },
  learn: {
    title: "What you'll learn",
    intro: "Each part of the palace teaches one part of how networks work, from the very beginning.",
    regions: [
      {
        name: regions[1]?.name ?? "",
        body: "Cables, network interfaces and MAC addresses: how machines are joined, and how a message finds the right one.",
      },
      { name: regions[2]?.name ?? "", body: "Switches: how many machines share one network, and what goes wrong." },
      {
        name: regions[3]?.name ?? "",
        body: "IP addresses, subnets and DHCP: how machines find each other by address, and how they get one.",
      },
      { name: regions[4]?.name ?? "", body: "Routers and routing: how messages cross from one network to another." },
      {
        name: "And further in",
        body: "Many routers and finding the path, ports and connections, names and the web, and the edges of the network. More floors are on the way.",
      },
    ],
  },
  /** Questions a first-time visitor asks (0131); also given to search engines as an FAQ. */
  faq: {
    title: "Questions",
    items: [
      {
        q: "Do I need to know anything about networks or Linux?",
        a: "No. The game starts with a single cable between two machines and teaches every idea before you need it, one new idea per room. Real terms like IP address or router come once you've seen what they do.",
      },
      {
        q: "Is it really free?",
        a: "Yes. No ads, no account and nothing to buy. Wirelight is open source under the MIT licence.",
      },
      {
        q: "Do I need to install anything?",
        a: "No. It runs in your browser. The commands run inside the game's own simulated network, built to behave like real Linux, so nothing on your computer changes.",
      },
      {
        q: "Can I play on a phone?",
        a: "Not yet. You type commands, so you need a keyboard and a laptop or desktop screen.",
      },
      {
        q: "How big is it?",
        a: "Version 1 has four regions, ten floors and 40 rooms, plus a secret room in each region. Play at your own pace: your progress is saved in your browser.",
      },
      {
        q: "What if I get stuck?",
        a: "Every room has hints that go from a gentle nudge to the full answer. There's no score, no timer and no way to lose: a mistake just shows you what happened and why.",
      },
    ],
  },
  footer: {
    feedback: "Share feedback",
    source: "Open source on GitHub",
    sourceUrl: "https://github.com/alsoankit/wirelight",
    credits: "Credits",
    creditsUrl: "https://github.com/alsoankit/wirelight/blob/main/CREDITS.md",
    licence: "MIT licence",
  },
  closing: "No score, no timer and no way to lose. Trying things is how you learn here.",
};

/**
 * The feedback form (0132): a Tally form, outside the game, opened in a new tab. Its hidden field
 * `room` gets the player's current room from the Menu link, so a report says where it came from.
 */
export const feedbackUrl = "https://tally.so/r/PRlvqQ";

/** The opening (0114): the robot switching back on, a few system lines before the first room. */
export const boot = {
  title: "Repair unit · starting up",
  lines: [
    { label: "Power", state: "restored", tone: "ok" },
    { label: "Motors", state: "ok", tone: "ok" },
    { label: "Memory", state: "damaged", tone: "warn" },
    { label: "Message view", state: "off", tone: "warn" },
    { label: "Terminal", state: "offline", tone: "warn" },
  ],
  skip: "Press any key to skip",
  briefing: {
    title: "Your mission",
    lines: [
      "You are a repair robot, and you've just woken up in a ruined palace.",
      "The palace is really a computer network. Every room is a machine. Every doorway is where a cable plugs in. Every corridor is a cable.",
      "The machines have stopped talking to each other. Your job is to fix the network, one room at a time.",
    ],
  },
} as const;

/** What a tour card spotlights on the real screen. */
export type TourTarget = "door" | "notes" | "plate" | "map" | "menu";

export interface TourCard {
  title: string;
  body: string;
  /** Dimmed screen, this thing lit and pulsing. The card sits beside it. */
  target?: TourTarget;
}

export const tour = {
  cards: [
    {
      title: "Click anything",
      body: "Click anything to look at it closely, like the plate on this doorway. [[Esc]] steps back. Nothing breaks for good, and there's no timer.",
      target: "plate",
    },
    {
      title: "Hints",
      body: "When you're stuck, open Hints. Most of your memory went when you shut down, and it comes back in fragments: each one is a hint about what to do next. The last one gives the full answer.",
      target: "notes",
    },
    {
      title: "The Map",
      body: "This is the Map, a live view of the whole floor. Open it any time with [[G]] or a click.",
      target: "map",
    },
  ] satisfies TourCard[],
  next: "Next",
  back: "Back",
  enter: "Enter the palace",
  fullGuide: "View full Field Guide",
  skip: "Skip intro",
  dontShow: "Don't show this again",
};

/**
 * Choosing your path (ONB-11..13, 0009): asked once, by the game in its own voice (0130), at the end of
 * the briefing; in the first room only if the briefing was missed.
 */
export const pathChoice = {
  ask: "How much do you already know about networks?",
  /** On the briefing when the path is already chosen (Replay intro). */
  start: "Start",
  options: [
    { id: "new", title: "New to networking", line: "I'm curious but know nothing." },
    { id: "little", title: "Know a little", line: "I've heard of IP addresses and routers." },
    { id: "networking", title: "Know networking", line: "I'm comfortable with the concepts." },
  ],
  suggested: "Suggested",
  note: "You can change this anytime in Settings.",
} as const;

/** Switching on the message view (ONB-08..10, 0108): its spoken lines are the Prologue's voice lines P-GIFT-01…03. */
export const sightGift = { accept: "Switch on message view" };
