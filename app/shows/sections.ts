export type SectionGuess = {
  name: string;
  bars: number;
};

export function suggestSections(buffer: AudioBuffer, tempo: number, beatsPerBar: number): SectionGuess[] | null {
  const beats = Math.max(1, beatsPerBar);
  const barSeconds = (beats * 60) / Math.max(tempo, 1);
  const bars = Math.round(buffer.duration / barSeconds);
  if (bars < 8 || barSeconds <= 0 || buffer.length === 0) return null;
  const energy = barEnergy(buffer, barSeconds, bars);
  const edges = boundaries(energy);
  if (edges.length < 3) return null;
  return nameSpans(edges, energy);
}

function barEnergy(buffer: AudioBuffer, barSeconds: number, bars: number) {
  const rate = buffer.sampleRate;
  const channels = buffer.numberOfChannels;
  const values: number[] = [];
  for (let bar = 0; bar < bars; bar += 1) {
    const start = Math.floor(bar * barSeconds * rate);
    const end = Math.min(buffer.length, Math.floor((bar + 1) * barSeconds * rate));
    if (end - start < 8) {
      values.push(values.at(-1) ?? 0);
      continue;
    }
    const step = Math.max(1, Math.floor((end - start) / 400));
    let sum = 0;
    let counted = 0;
    for (let index = start; index < end; index += step) {
      let sample = 0;
      for (let channel = 0; channel < channels; channel += 1) sample += buffer.getChannelData(channel)[index] ?? 0;
      sample /= channels;
      sum += sample * sample;
      counted += 1;
    }
    values.push(Math.sqrt(sum / Math.max(counted, 1)));
  }
  return values;
}

function boundaries(energy: number[]) {
  const smooth = energy.map((value, index) => {
    const left = energy[Math.max(0, index - 1)];
    const right = energy[Math.min(energy.length - 1, index + 1)];
    return (left + value + right) / 3;
  });
  const jumps: number[] = [];
  for (let index = 1; index < smooth.length; index += 1) jumps.push(Math.abs(smooth[index] - smooth[index - 1]));
  const mean = jumps.reduce((sum, value) => sum + value, 0) / Math.max(jumps.length, 1);
  let variance = 0;
  for (const value of jumps) variance += (value - mean) ** 2;
  const floor = mean + Math.sqrt(variance / Math.max(jumps.length, 1)) * 0.85;
  const picked = [0];
  for (let index = 4; index < jumps.length - 3; index += 1) {
    const value = jumps[index];
    if (value < floor || value < jumps[index - 1] || value < jumps[index + 1]) continue;
    const previous = picked[picked.length - 1];
    if (index - previous < 4) {
      if (value > jumps[previous]) picked[picked.length - 1] = index;
      continue;
    }
    picked.push(index);
  }
  picked.push(energy.length);
  return picked;
}

function nameSpans(edges: number[], energy: number[]) {
  const spans: Array<{ bars: number; mean: number }> = [];
  for (let index = 0; index < edges.length - 1; index += 1) {
    const start = edges[index];
    const end = edges[index + 1];
    const slice = energy.slice(start, end);
    const mean = slice.reduce((sum, value) => sum + value, 0) / Math.max(slice.length, 1);
    spans.push({ bars: end - start, mean });
  }
  const loudest = Math.max(...spans.map((span) => span.mean));
  if (loudest <= 0) return null;
  const chorusLine = loudest * 0.82;
  const named = spans.map((span, index) => {
    const chorus = span.mean >= chorusLine;
    let name = "Verse";
    if (index === 0 && !chorus && span.mean < spans[1].mean) name = "Intro";
    else if (index === spans.length - 1 && !chorus && span.mean <= spans[index - 1].mean) name = "Outro";
    else if (chorus) name = "Chorus";
    else if (
      index > 0 &&
      index < spans.length - 1 &&
      spans[index - 1].mean >= chorusLine &&
      (spans[index + 1]?.mean ?? 0) >= chorusLine
    ) {
      name = "Bridge";
    }
    return { name, bars: span.bars };
  });
  if (!named.some((span) => span.name === "Chorus" || span.name === "Intro")) return null;
  const merged: SectionGuess[] = [];
  for (const span of named) {
    const last = merged.at(-1);
    if (last && last.name === span.name) last.bars += span.bars;
    else merged.push({ name: span.name, bars: span.bars });
  }
  return merged.length > 1 ? merged : null;
}
