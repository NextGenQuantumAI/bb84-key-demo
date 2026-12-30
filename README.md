# BB84 Key Exchange Demo

An interactive browser simulation of the BB84 quantum key distribution protocol.

## Features

- Simulates Alice preparing polarized photon states in `+` (`|0⟩`, `|1⟩`) and `×` (`|+⟩`, `|-⟩`) bases.
- Lets Bob measure in random bases and sift matching bases into a shared key.
- Includes an eavesdropper (Eve) toggle to demonstrate how interception introduces bit errors and raises QBER.

## Run Locally

```bash
git clone https://github.com/NextGenQuantumAI/bb84-key-demo.git
cd bb84-key-demo
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Run Tests

Requires Node.js 18+:

```bash
node --test tests/bb84.test.mjs
```

## License

[MIT](LICENSE)
