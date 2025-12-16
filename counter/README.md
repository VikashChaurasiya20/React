# React Counter App

This is a simple interactive counter application built using [React](https://react.dev/) and [Vite](https://vitejs.dev/).

## Purpose

The primary purpose of this project is to demonstrate the fundamentals of state management in React. It serves as a practical example for understanding:
- **React Hooks**: specifically the `useState` hook for managing component state.
- **Event Handling**: Handling `onClick` events for user interactions.
- **Conditional Logic**: Implementing constraints within state updates (e.g., minimum and maximum limits).

## What I Did

I implemented a functional React component that maintains a numeric counter state. 
- Created state using `useState`.
- Wrote functions to handle incrementing, decrementing, and resetting the value.
- Added logic to prevent the counter from going below 0 or above 20.
- Designed a simple UI with buttons to interact with the counter.

## Key Features & Advantages

- **Range Constraints**: The counter is smartly constrained between **0 and 20**. It will not go negative or exceed the set maximum, preventing invalid states.
- **Reset Functionality**: Includes a dedicated button to instantly reset the counter to zero.
- **Performance**: Built with Vite for extremely fast development and production build performance.
- **Simplicity**: A clean, distraction-free interface to focus on the core functionality.

## How to Run

1. Clone the repository.
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
