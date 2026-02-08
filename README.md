

# Smart Elevator ETA Simulation

## Overview

This project is a front-end simulation of a **smart destination-based elevator system**, inspired by real cruise ship elevators.  
Instead of traditional up/down buttons, users select their destination deck and are assigned an elevator along with an estimated time of arrival (ETA).

This project focuses on **logic, user experience, and real-world assumptions**, rather than being a full elevator control system.

---

## Features

- Touch-style deck selection using a button grid
- Automatic elevator assignment (A–D for demo purposes)
- Dynamic ETA calculation
- Traffic simulation (Low / Medium / High)
- UI inspired by real cruise ship elevator panels
- Smooth screen transitions between selection and results

---

## How It Works

1. The user selects a destination deck.
2. The system assigns an available elevator.
3. The ETA is calculated based on:
   - Distance between decks
   - Average travel time per deck
   - Simulated stop delays
   - Traffic conditions
   - Random variance to prevent predictable results

---

## ETA Logic

The estimated time of arrival is calculated using:

- Average seconds per deck traveled
- Stop delays influenced by traffic levels
- Random variance to simulate real-world unpredictability

Traffic levels affect waiting time as follows:

- **Low Traffic** → Faster ETA
- **Medium Traffic** → Moderate delay
- **High Traffic** → Longer wait

---

## Traffic Simulation

Traffic levels are randomly generated to reflect changing passenger flow throughout the ship, similar to peak and off-peak travel times experienced on cruise ships.

---

## Limitations & Assumptions

- Elevator availability is simulated and randomized
- No real-time elevator tracking
- Elevator count is simplified for demo purposes
- This is a conceptual simulation, not a production control system

---

## Future Improvements

- Track elevator positions persistently instead of randomizing
- Add queue handling for multiple requests
- Improve ETA accuracy using historical averages
- Enhance UI animations and accessibility
- Support real-time updates

---

## Technologies Used

- HTML
- CSS
- Vanilla JavaScript
