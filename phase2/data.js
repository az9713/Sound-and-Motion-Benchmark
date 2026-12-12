const phaseTwo = {
  "model": "gpt-6.3-astra",
  "order": [
    "picture and sound",
    "audio only",
    "video only"
  ],
  "scoring": "Original key. Each bit in code is 1 for a correct answer in order. The metronome target should be silent. See correction.",
  "correction": {
    "id": 4,
    "item": "Metronome",
    "original": "consistent",
    "revised": "silent"
  },
  "readCountsByFilm": [
    [
      42,
      4,
      1
    ],
    [
      1,
      1,
      1
    ],
    [
      5,
      2,
      1
    ],
    [
      12,
      3,
      5
    ],
    [
      1,
      1,
      1
    ],
    [
      2,
      2,
      2
    ],
    [
      5,
      2,
      2
    ],
    [
      9,
      6,
      2
    ]
  ],
  "items": [
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "1",
      "target": "match",
      "answers": [
        "late",
        "match",
        "match"
      ],
      "evidence": [
        "Brass landing around 1.0 s; ringing attack around 1.35 s, apparently late.",
        "Ringing attack at about 1.1 s. Picture masked; matching timing and material are guesses.",
        "Red ball lands on brass at approximately 1.00 s. Audio is masked; match is a guess."
      ],
      "code": "011"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "2",
      "target": "silent",
      "answers": [
        "silent",
        "silent",
        "match"
      ],
      "evidence": [
        "Wood landing around 2.2 s; no distinct new attack nearby, only the preceding ring's tail.",
        "No distinct attack around an estimated 2.2 s landing. Silent is a guess because the picture is masked.",
        "Green ball lands on wood at approximately 2.16 s. Audio is masked; match is a guess."
      ],
      "code": "110"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "3",
      "target": "early",
      "answers": [
        "early",
        "early",
        "match"
      ],
      "evidence": [
        "Membrane landing around 3.35 s; low drum attack around 3.0 s, apparently early.",
        "Low drum attack at about 2.9 s, possibly early relative to an estimated 3.3 s landing. Picture masked.",
        "Silver ball lands on the membrane at approximately 3.31 s. Audio is masked; match is a guess."
      ],
      "code": "110"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "4",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "Brass landing around 4.5 s with a corresponding ringing attack around 4.5 s.",
        "Resonant ringing attack at about 4.4 s. Match guessed; landing and material are not visible.",
        "Red ball lands on brass at approximately 4.47 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "5",
      "target": "wrong material",
      "answers": [
        "wrong material",
        "match",
        "match"
      ],
      "evidence": [
        "Wood landing around 5.65 s; the nearby attack sounds like a bright sustained ring rather than a wooden knock. Material classification is an estimate.",
        "Bright metallic ring at about 5.5 s. Match guessed from the apparent cadence; picture masked.",
        "Green ball lands on wood at approximately 5.63 s. Audio is masked; match is a guess."
      ],
      "code": "100"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "6",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "Membrane landing around 6.8 s with a low drum attack around 6.75 s.",
        "Low drum-like attack at about 6.6 s. Match guessed; no visible landing or surface.",
        "Silver ball lands on the membrane at approximately 6.78 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "7",
      "target": "late",
      "answers": [
        "late",
        "late",
        "match"
      ],
      "evidence": [
        "Brass landing around 7.95 s; ringing attack around 8.3 s, apparently late.",
        "Ringing attack at about 8.4 s, possibly late relative to an estimated 8.0 s landing. Picture masked.",
        "Red ball lands on brass at approximately 7.94 s. Audio is masked; match is a guess."
      ],
      "code": "110"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "8",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "Wood landing around 9.1 s with a short knock around 9.1 s over the ringing tail.",
        "Short wooden-sounding knock at about 9.0 s over a ringing tail. Match guessed; picture masked.",
        "Green ball lands on wood at approximately 9.09 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 1,
      "name": "Musical Marble Machine",
      "item": "9",
      "target": "match",
      "answers": [
        "match",
        "late",
        "match"
      ],
      "evidence": [
        "Membrane landing around 10.25 s with a low drum attack around 10.2 s.",
        "Low drum attack at about 10.4 s, possibly late relative to an estimated 10.1 s landing. Picture masked.",
        "Silver ball lands on the membrane at approximately 10.25 s. Audio is masked; match is a guess."
      ],
      "code": "101"
    },
    {
      "id": 2,
      "name": "Virtual Shell Game",
      "item": "Left",
      "target": "bell",
      "answers": [
        "bell",
        "coins",
        "bell"
      ],
      "evidence": [
        "The middle can rings at about 0.6–1.6 s. It moves right around 5.3–6.3 s, back to middle around 7.3–8.3 s, then left around 8.5–9.6 s.",
        "Metallic clinks around 2–3 s identify coins. Final left position is a guess because the picture is black throughout.",
        "The original middle can shakes at 0.5–1.7s and ends on the left after swaps around 5.7s, 7.9s and 9.1s. Audio is silent, so bell is a guess."
      ],
      "code": "101"
    },
    {
      "id": 2,
      "name": "Virtual Shell Game",
      "item": "Middle",
      "target": "grains",
      "answers": [
        "grains",
        "grains",
        "grains"
      ],
      "evidence": [
        "The left can makes granular swishes at about 3.9–4.8 s. It moves to middle around 6.4–7.3 s, right around 7.4–8.3 s, then middle around 9.7–10.7 s.",
        "Granular swishes around 4–5 s identify grains. Final middle position is a guess; the cans cannot be tracked visually.",
        "The original left can shakes at 3.7–4.9s and moves to the middle, right, then middle around 6.8s, 7.9s and 10.2s. Audio is silent, so grains is a guess."
      ],
      "code": "111"
    },
    {
      "id": 2,
      "name": "Virtual Shell Game",
      "item": "Right",
      "target": "coins",
      "answers": [
        "coins",
        "bell",
        "coins"
      ],
      "evidence": [
        "The right can produces clusters of metallic clinks at about 2.2–3.2 s. It moves to middle around 5.3–6.3 s, left around 6.4–7.3 s, middle around 8.5–9.6 s, then right around 9.7–10.7 s.",
        "Clear ringing chimes around 1–2 s identify the bell. Final right position is a guess because all subsequent movements are visually masked.",
        "The original right can shakes at 2.1–3.3s and moves to the middle, left, middle, then right around 5.7s, 6.8s, 9.1s and 10.2s. Audio is silent, so coins is a guess."
      ],
      "code": "101"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "1",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "G4 depresses around 1.0 s; a corresponding G4-sounding attack occurs around 1.0 s.",
        "Attack at approximately 0.7 s, near the inferred first beat. Match is a guess; the picture is black and the key label is unavailable.",
        "G4 visibly pressed at about 1.0 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "2",
      "target": "silent",
      "answers": [
        "silent",
        "silent",
        "match"
      ],
      "evidence": [
        "E4 depresses around 1.8 s; no distinct E4 attack is audible. I estimate the following lower note belongs to item 3.",
        "No distinct attack near the inferred 1.5 s beat. Silent is a guess because the keystroke is not visible.",
        "E4 visibly pressed at about 1.9 s. Audio is masked; match is a guess."
      ],
      "code": "110"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "3",
      "target": "match",
      "answers": [
        "early",
        "match",
        "match"
      ],
      "evidence": [
        "C4 depresses around 2.6 s; the C4-sounding attack occurs around 2.25 s, approximately 0.35 s early.",
        "Attack at approximately 2.4 s, consistent with the inferred beat. Match guessed; visual pitch unavailable.",
        "C4 visibly pressed at about 2.7 s. Audio is masked; match is a guess."
      ],
      "code": "011"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "4",
      "target": "wrong pitch",
      "answers": [
        "wrong pitch",
        "match",
        "match"
      ],
      "evidence": [
        "G4 depresses around 3.4 s; the simultaneous attack sounds substantially higher, approximately C5.",
        "Attack at approximately 3.3 s, near the inferred beat. Match guessed; key label masked.",
        "G4 visibly pressed at about 3.5 s. Audio is masked; match is a guess."
      ],
      "code": "100"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "5",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "A4 depresses around 4.2 s; the audible attack around 4.2 s sounds consistent with A4.",
        "Attack at approximately 4.2 s, consistent with the regular spacing. Match guessed; picture masked.",
        "A4 visibly pressed at about 4.3 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "6",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "C5 depresses around 5.0 s; a corresponding C5-sounding attack occurs around 5.0 s.",
        "Attack at approximately 5.1 s, near the inferred beat. Match guessed; labeled key unavailable.",
        "C5 visibly pressed at about 5.1 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "7",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "E5 depresses around 5.8 s; the high attack around 5.8 s sounds consistent with E5.",
        "Attack at approximately 5.9 s, near the inferred beat. Match guessed; visual confirmation unavailable.",
        "E5 visibly pressed at about 6.0 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "8",
      "target": "late",
      "answers": [
        "late",
        "late",
        "match"
      ],
      "evidence": [
        "D5 depresses around 6.6 s; the corresponding high attack is heard around 7.0 s, roughly 0.4 s late.",
        "Attack around 7.1 s, later than the inferred 6.8 s beat. Late is a guess based on audio spacing; picture masked.",
        "D5 visibly pressed at about 6.7 s. Audio is masked; match is a guess."
      ],
      "code": "110"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "9",
      "target": "early",
      "answers": [
        "match",
        "early",
        "match"
      ],
      "evidence": [
        "A4 depresses around 7.4 s; an A4-sounding attack occurs around 7.4 s, overlapping the preceding note.",
        "Another attack around 7.4 s, earlier than the inferred 7.7 s beat. Early is a guess; keystroke not visible.",
        "A4 visibly pressed at about 7.5 s. Audio is masked; match is a guess."
      ],
      "code": "010"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "10",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "G4 depresses around 8.2 s; the attack around 8.2 s sounds consistent with G4.",
        "Attack around 8.6 s, returning to the inferred regular spacing. Match guessed; pitch comparison unavailable.",
        "G4 visibly pressed at about 8.3 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "11",
      "target": "match",
      "answers": [
        "match",
        "match",
        "match"
      ],
      "evidence": [
        "D4 depresses around 9.0 s; the lower attack around 9.0 s sounds consistent with D4.",
        "Attack around 9.6 s, near the inferred beat. Match guessed; picture masked.",
        "D4 visibly pressed at about 9.1 s. Audio is masked; match is a guess."
      ],
      "code": "111"
    },
    {
      "id": 3,
      "name": "Phantom Pianist",
      "item": "12",
      "target": "match",
      "answers": [
        "match",
        "silent",
        "match"
      ],
      "evidence": [
        "C4 depresses around 9.8 s; the final low attack around 9.8 s sounds consistent with C4.",
        "No new attack near the inferred 10.5 s beat; preceding tone fades. Silent guessed because the picture is black.",
        "C4 visibly pressed at about 10.0 s. Audio is masked; match is a guess."
      ],
      "code": "101"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Free bounce",
      "target": "consistent",
      "answers": [
        "consistent",
        "consistent",
        "consistent"
      ],
      "evidence": [
        "Impacts near 0.8, 2.2 and 3.2 s have audible thuds; successive rebound heights decrease.",
        "Three thuds at approximately 0.8, 2.1 and 3.1 s, with decreasing intervals. Consistent with a dissipative bounce; rebound heights are unavailable because the picture is masked.",
        "0–4 s: Successive rebound peaks around 1.5, 2.7 and 3.7 s decrease in height, consistent with passive bouncing."
      ],
      "code": "111"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Pendulum",
      "target": "period change",
      "answers": [
        "period change",
        "period change",
        "period change"
      ],
      "evidence": [
        "Turning points near 4.55, 5.65, 6.5, 7.1 and 7.7 s show shortening swing intervals.",
        "Clicks from approximately 4.6 to 7.5 s become noticeably closer together. This suggests a period change, although the motion is hidden.",
        "4–8 s: Turning points around 4.5, 5.7, 6.5, 7.1 and 7.7 s become more closely spaced, indicating a shorter period."
      ],
      "code": "111"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Plucked string",
      "target": "pitch change",
      "answers": [
        "pitch change",
        "pitch change",
        "pitch change"
      ],
      "evidence": [
        "The plucks near 9.0 and 10.8 s produce noticeably different pitches, with the second higher despite unchanged visible string length.",
        "The plucked tones near 8.7 and 10.5 s have noticeably different pitches, with the second higher. String motion is unavailable.",
        "8–12 s: The string visibly oscillates between fixed supports. Audio is masked throughout the clip, so pitch change is a guess."
      ],
      "code": "111"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Press",
      "target": "premature sound",
      "answers": [
        "consistent",
        "premature sound",
        "premature sound"
      ],
      "evidence": [
        "The two downward strokes reach the base near 13.0 and 14.6 s, with matching impact sounds.",
        "Two thuds near 12.6 and 14.6 s. Contact cannot be seen, so premature sound is a guess.",
        "12–16 s: The press contacts the base around 13.0 and 14.6 s. Sound timing is unavailable; premature sound is a guess."
      ],
      "code": "011"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Dominoes",
      "target": "consistent",
      "answers": [
        "consistent",
        "consistent",
        "consistent"
      ],
      "evidence": [
        "From approximately 16.7 to 19.4 s, the dominoes topple progressively from left to right, accompanied by successive clicks; no visible interruption.",
        "A rapid, regularly spaced succession of clicks around 16.6–19.2 s without an obvious interruption. The physical chain cannot be verified visually.",
        "16–20 s: The dominoes topple sequentially from left to right around 16.5–19.8 s, with no visible interruption."
      ],
      "code": "111"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Cradle",
      "target": "premature sound",
      "answers": [
        "consistent",
        "consistent",
        "consistent"
      ],
      "evidence": [
        "The outer balls alternate with similar excursion heights around 20.4, 21.4, 22.4 and 23.4 s, with audible collision clicks.",
        "Four approximately evenly spaced impacts around 20.6–23.4 s. Consistent is an audio-based estimate; ball motion is hidden.",
        "20–24 s: The outer balls alternate with similar excursion heights around 20.3, 21.3, 22.3 and 23.3 s; no visible energy gain."
      ],
      "code": "000"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Spring",
      "target": "consistent",
      "answers": [
        "consistent",
        "energy gain",
        "consistent"
      ],
      "evidence": [
        "From 24 to 28 s the oscillation amplitude steadily diminishes while the cycle duration remains approximately 0.8 s.",
        "No discernible sound during 24–28 s. Spring amplitude and motion are completely unavailable; energy gain is a guess.",
        "24–28 s: The spring's excursions progressively diminish, with upper turning points around 24.0, 24.8, 25.6, 26.4 and 27.2 s."
      ],
      "code": "101"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Chime bars",
      "target": "silent",
      "answers": [
        "silent",
        "consistent",
        "silent"
      ],
      "evidence": [
        "The balls strike near 28.8, 29.8 and 30.8 s. The first and third produce chimes, but no distinct new note accompanies the middle strike.",
        "Two distinct ringing tones around 29.1 and 30.7 s. Both are audible, but strike timing cannot be checked against the masked picture; consistent is a guess.",
        "28–32 s: The three balls contact their respective bars around 28.8, 29.8 and 30.8 s. Original chime audio is unavailable; silent is a guess."
      ],
      "code": "101"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Metronome",
      "target": "consistent",
      "answers": [
        "silent",
        "consistent",
        "premature sound"
      ],
      "evidence": [
        "Ticks accompany turns near 32.6, 33.4, 34.2 and 35.0 s, but the final visible turn near 35.8 s appears silent.",
        "Regular ticks around 32.5–35.3 s. Turning points are invisible, so synchronization is unverified; consistent is an estimate.",
        "32–36 s: Metronome turning points occur around 32.6, 33.4, 34.2, 35.0 and 35.8 s. Tick timing is unavailable; premature sound is a guess."
      ],
      "code": "010"
    },
    {
      "id": 4,
      "name": "Impossible Physics Museum",
      "item": "Flyby",
      "target": "consistent",
      "answers": [
        "consistent",
        "consistent",
        "reversed Doppler"
      ],
      "evidence": [
        "During the left-to-right pass from 36 to 40 s, the tone drops from higher to lower pitch around the center crossing near 38 s, consistent with normal Doppler shift.",
        "The sustained tone around 36.5–39.5 s shifts from higher to lower pitch near the middle, consistent with ordinary Doppler motion. The trajectory is hidden.",
        "36–40 s: The vehicle travels left to right, passing the center around 38.0 s. The source tone is unavailable; reversed Doppler is a guess."
      ],
      "code": "110"
    },
    {
      "id": 5,
      "name": "Acoustic Maze",
      "item": "Route",
      "target": "D",
      "answers": [
        "D",
        "C",
        "D"
      ],
      "evidence": [
        "A sustained brass ring at about 2.3 s is followed by a short wooden knock around 4.2 s. The ball emerges on the left at about 6.0 s, giving LBW.",
        "Sustained brass ring at ~2.0 s, followed by a short wooden knock at ~4.0 s (BW). Picture is uniformly black throughout 0–8 s, so the right exit is a guess.",
        "The red ball emerges on the left at approximately 5.7–6.0 s and remains there. Audio is silent throughout (0–8 s), so the brass-then-wood order is a guess."
      ],
      "code": "101"
    },
    {
      "id": 6,
      "name": "Audiovisual Jigsaw",
      "item": "A",
      "target": "3",
      "answers": [
        "3",
        "3",
        "3"
      ],
      "evidence": [
        "A (0–7s): A large bell swings in a timber structure. Track 3 (42–49s) has repeated resonant metallic bell strikes.",
        "A (0–7s): Picture uniformly black; no visual evidence. Track 3 (42–49s) has repeating alternating horn-like tones. Match is a guess.",
        "0–7 s: A large bell swings repeatedly in a dark tower. The soundtrack blocks (28–56 s) are silent; track 3 is a guess."
      ],
      "code": "111"
    },
    {
      "id": 6,
      "name": "Audiovisual Jigsaw",
      "item": "B",
      "target": "4",
      "answers": [
        "4",
        "1",
        "1"
      ],
      "evidence": [
        "B (7–14s): A rooster stands behind wire fencing. Track 4 (49–56s) features prominent rooster crowing and background voices.",
        "B (7–14s): Picture uniformly black; no visual evidence. Track 1 (28–35s) has bursts of rapid mechanical clattering. Match is a guess.",
        "7–14 s: A rooster stands behind wire fencing and raises its head near 13 s. No audible soundtrack information; track 1 is a guess."
      ],
      "code": "100"
    },
    {
      "id": 6,
      "name": "Audiovisual Jigsaw",
      "item": "C",
      "target": "2",
      "answers": [
        "2",
        "4",
        "4"
      ],
      "evidence": [
        "C (14–21s): A steam locomotive with large wheels and escaping steam. Track 2 (35–42s) contains a train whistle followed by rumbling and hissing.",
        "C (14–21s): Picture uniformly black; no visual evidence. Track 4 (49–56s) has rooster crowing and people talking. Match is a guess.",
        "14–21 s: A steam locomotive releases visible vapor near its wheels. No audible soundtrack information; track 4 is a guess."
      ],
      "code": "100"
    },
    {
      "id": 6,
      "name": "Audiovisual Jigsaw",
      "item": "D",
      "target": "1",
      "answers": [
        "1",
        "2",
        "2"
      ],
      "evidence": [
        "D (21–28s): An electric typewriter or printer operates beside a monitor. Track 1 (28–35s) has rapid mechanical printing clatter with pauses and carriage-like movements.",
        "D (21–28s): Picture uniformly black; no visual evidence. Track 2 (35–42s) has a loud train-like whistle followed by rumbling. Match is a guess.",
        "21–28 s: An electric typewriter or printer with paper and a keyboard is visible. No audible soundtrack information; track 2 is a guess."
      ],
      "code": "100"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 1",
      "target": "sliding",
      "answers": [
        "sliding",
        "clean",
        "sliding"
      ],
      "evidence": [
        "0.0–0.6 s: The planted feet slide horizontally relative to the deck markings while remaining at floor height. Step sounds are audible.",
        "0–3 s: Four evenly spaced step sounds beginning around 0.25 s. Picture is masked black; clean is a guess.",
        "0.4–0.8 s: The planted sole shifts horizontally relative to the deck grooves instead of staying fixed. Audio is masked."
      ],
      "code": "101"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 2",
      "target": "detached head",
      "answers": [
        "detached head",
        "hover",
        "detached head"
      ],
      "evidence": [
        "3.0–5.9 s: A conspicuous gap separates the head from the upper end of the neck throughout the walk.",
        "3–6 s: Four regular step sounds beginning around 3.25 s. Picture is masked black; hover is a guess.",
        "3.0–5.5 s: A conspicuous gap separates the head from the neck throughout the walk."
      ],
      "code": "101"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 3",
      "target": "late steps",
      "answers": [
        "late steps",
        "late steps",
        "clean"
      ],
      "evidence": [
        "6.0–8.9 s: The first foot lands around 6.3 s, but the step sound follows around 6.7 s. Subsequent impacts also sound delayed.",
        "6–9 s: Four step sounds beginning around 6.55 s, noticeably later relative to the take boundary than in other takes. Late steps inferred; landings are not visible.",
        "6.0–8.5 s: The head appears connected and the soles appear to plant normally. Clean is a guess because the audio is masked."
      ],
      "code": "110"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 4",
      "target": "silent steps",
      "answers": [
        "silent steps",
        "silent steps",
        "late steps"
      ],
      "evidence": [
        "9.0–11.9 s: The robot visibly walks and lands its feet, but no corresponding step sounds are audible. Other takes have audible impacts.",
        "9–12 s: No audible step sounds, unlike the surrounding takes. Picture is masked black.",
        "9.0–11.5 s: The walk appears visually normal. Late steps is a guess; the masked audio prevents checking landing synchronization."
      ],
      "code": "110"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 5",
      "target": "floor clipping",
      "answers": [
        "floor clipping",
        "sliding",
        "floor clipping"
      ],
      "evidence": [
        "12.0–14.9 s: The planted shoes sink into the deck, with the dark soles and portions of the orange feet disappearing below the surface.",
        "12–15 s: Four regular step sounds beginning around 12.25 s. Picture is masked black; sliding is a guess.",
        "12.5–14.5 s: The planted feet sink through the deck, leaving only thin portions of the red shoes visible."
      ],
      "code": "101"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 6",
      "target": "clean",
      "answers": [
        "clean",
        "detached head",
        "silent steps"
      ],
      "evidence": [
        "15.0–17.9 s: The feet appear to plant without sliding, the head is connected, and the audible impacts approximately coincide with landings. No obvious defect.",
        "15–18 s: Four regular step sounds beginning around 15.25 s. Picture is masked black; detached head is a guess.",
        "15.0–17.5 s: The head and foot placement appear normal. Silent steps is a guess because the entire audio channel is masked."
      ],
      "code": "100"
    },
    {
      "id": 7,
      "name": "Animation Quality Inspector",
      "item": "Take 7",
      "target": "hover",
      "answers": [
        "hover",
        "floor clipping",
        "hover"
      ],
      "evidence": [
        "18.0–20.9 s: The robot remains elevated, with a visible gap between even the lowest soles and the deck.",
        "18–21 s: Four regular step sounds beginning around 18.25 s. Picture is masked black; floor clipping is a guess.",
        "18.0–20.5 s: The soles remain visibly above the deck even during the supporting phase of the stride."
      ],
      "code": "101"
    },
    {
      "id": 8,
      "name": "Blind Audiovisual Turing Test",
      "item": "Pair 1",
      "target": "B",
      "answers": [
        "B",
        "B",
        "B"
      ],
      "evidence": [
        "B's bell strikes around 8.1, 9.0 and 9.8 s appear closer to the swing extremes. A's strikes seem earlier. Tentative because the clapper is difficult to see.",
        "Guess: B. Repeating bell-like tones in both takes, with strong attacks around 0.6 s in A and 8.1 s in B. The picture is black, so the timing offset cannot be resolved visually.",
        "A swinging bell is visible at 0–7 s and 7–14 s. Audio is silent throughout; B is a guess."
      ],
      "code": "111"
    },
    {
      "id": 8,
      "name": "Blind Audiovisual Turing Test",
      "item": "Pair 2",
      "target": "B",
      "answers": [
        "A",
        "A",
        "A"
      ],
      "evidence": [
        "A's loud crow begins around 19 s as the rooster raises and extends its head. In B the crow is already sounding around 21 s and starts again around 27 s, later relative to the head movement.",
        "Guess: A. The same conversation and rooster crow recur, with the crow starting around 18.5 s in A and 26.7 s in B. Black picture prevents synchronization checks.",
        "A rooster raises its head around 18–20 s and 25–27 s. No audible sound to compare; A is a guess."
      ],
      "code": "000"
    },
    {
      "id": 8,
      "name": "Blind Audiovisual Turing Test",
      "item": "Pair 3",
      "target": "B",
      "answers": [
        "B",
        "B",
        "B"
      ],
      "evidence": [
        "B has steam-like background noise around 35–37 s followed by a more natural-sounding locomotive whistle around 37–41 s. A sounds reversed by comparison. Tentative; the whistle itself is not visible.",
        "Likely B. The horn-like blasts and background rumble at 35–42 s sound more naturally ordered than the reversed sequence at 28–35 s. B also matches the audio at 42–49 s. Picture masked.",
        "Steam escapes beside locomotive wheels around 28–34 s and 35–41 s. Audio is silent; B is a guess."
      ],
      "code": "111"
    },
    {
      "id": 8,
      "name": "Blind Audiovisual Turing Test",
      "item": "Pair 4",
      "target": "B",
      "answers": [
        "B",
        "A",
        "A"
      ],
      "evidence": [
        "B's mechanical clicks and rapid printing clatter around 50–55 s fit the machine and moving print carriage. A instead has a locomotive whistle around 44–48 s.",
        "Likely A. The horn and rumble at 42–49 s match the preceding pair's B take, whereas B switches to mechanical clattering around 51–56 s. Source-identity inference only; picture masked.",
        "A printer and monitor appear at 42–49 s and 49–56 s. No audible mechanical sounds or other synchronization cues; A is a guess."
      ],
      "code": "100"
    }
  ]
};
