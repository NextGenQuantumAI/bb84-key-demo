// BB84 Quantum Key Distribution protocol simulator.
// Bases: '+' (rectilinear: |0>, |1>) and 'x' (diagonal: |+>, |->).

export function randomBit(rng = Math.random) {
  return rng() < 0.5 ? 0 : 1;
}

export function randomBasis(rng = Math.random) {
  return rng() < 0.5 ? '+' : 'x';
}

export function photonSymbol(bit, basis) {
  if (basis === '+') return bit === 0 ? '↑ |0⟩' : '→ |1⟩';
  return bit === 0 ? '↗ |+⟩' : '↘ |-⟩';
}

export function measurePhoton(prepBit, prepBasis, measBasis, rng = Math.random) {
  if (prepBasis === measBasis) {
    return prepBit;
  }
  return randomBit(rng);
}

export function simulateBB84({ length = 16, eveActive = false, eveRate = 1.0, rng = Math.random } = {}) {
  const rows = [];
  const siftedAlice = [];
  const siftedBob = [];
  let errors = 0;

  for (let i = 0; i < length; i++) {
    const aliceBit = randomBit(rng);
    const aliceBasis = randomBasis(rng);

    let channelBit = aliceBit;
    let channelBasis = aliceBasis;
    let eveIntercepted = false;
    let eveBasis = null;
    let eveBit = null;

    if (eveActive && rng() < eveRate) {
      eveIntercepted = true;
      eveBasis = randomBasis(rng);
      eveBit = measurePhoton(aliceBit, aliceBasis, eveBasis, rng);
      channelBit = eveBit;
      channelBasis = eveBasis;
    }

    const bobBasis = randomBasis(rng);
    const bobBit = measurePhoton(channelBit, channelBasis, bobBasis, rng);
    const basesMatch = aliceBasis === bobBasis;
    const bitMatches = aliceBit === bobBit;

    if (basesMatch) {
      siftedAlice.push(aliceBit);
      siftedBob.push(bobBit);
      if (!bitMatches) {
        errors++;
      }
    }

    rows.push({
      index: i + 1,
      aliceBit,
      aliceBasis,
      photon: photonSymbol(aliceBit, aliceBasis),
      eveIntercepted,
      eveBasis,
      eveBit,
      bobBasis,
      bobBit,
      basesMatch,
      bitMatches,
    });
  }

  const siftedLength = siftedAlice.length;
  const qber = siftedLength > 0 ? errors / siftedLength : 0;

  return {
    rows,
    siftedAlice: siftedAlice.join(''),
    siftedBob: siftedBob.join(''),
    siftedLength,
    errors,
    qber,
  };
}
