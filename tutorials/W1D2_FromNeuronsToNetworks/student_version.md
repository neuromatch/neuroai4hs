---
title: "Student Version (Webpage)"
kernelspec:
  name: python3
  display_name: Python 3
---

# Session 2: From Neurons to Networks

## What we will cover today

Today we start with a puzzle: how much of a picture do you need to see to recognize it? Then we look inside the brain at neurons that seem to stand for whole ideas, explore a simple network that can fill in a damaged memory, and see how many modern AI systems learn by filling in blanks. We finish by asking what happens when filling in the gaps goes wrong.

## Do you need to see the whole picture?

Do you need to see an entire picture to know what it is? Let's find out. Below are nine images: logos, street signs and New York landmarks. Each one has been partly covered up. How many can you name?

Click a tile to reveal it, or switch to **Solutions** to see them all.

:::{anywidget} ./widgets/occlusion_grid.mjs
{
  "heading": "What are these?",
  "tab_puzzle": "Puzzle",
  "tab_solutions": "Solutions",
  "reveal_hint": "Click a tile to reveal it",
  "reset_label": "Cover them up again",
  "tiles": [
    { "image": "images/hook/apple_logo.svg", "label": "Apple", "alt": "A logo, partly covered", "visible": 55, "mask": "right", "fit": "contain" },
    { "image": "images/hook/stop_sign.svg", "label": "Stop sign", "alt": "A street sign, partly covered", "visible": 50, "mask": "blocks", "seed": 2, "fit": "contain" },
    { "image": "images/hook/empire_state.jpg", "label": "Empire State Building", "alt": "A New York landmark, partly covered", "visible": 45, "mask": "top" },
    { "image": "images/hook/app_icon.svg", "label": "TikTok", "alt": "A logo, partly covered", "visible": 60, "mask": "left", "fit": "contain" },
    { "image": "images/hook/brooklyn_bridge.jpg", "label": "Brooklyn Bridge", "alt": "A New York landmark, partly covered", "visible": 30, "mask": "blocks", "seed": 5 },
    { "image": "images/hook/nike_logo.svg", "label": "Nike", "alt": "A logo, partly covered", "visible": 50, "mask": "bottom", "fit": "contain" },
    { "image": "images/hook/subway_bullet.svg", "label": "Subway sign (S train)", "alt": "A street sign, partly covered", "visible": 45, "mask": "blocks", "seed": 7, "fit": "contain" },
    { "image": "images/hook/mcdonalds_logo.svg", "label": "McDonald's", "alt": "A logo, partly covered", "visible": 30, "mask": "left", "fit": "contain" },
    { "image": "images/hook/statue_liberty.jpg", "label": "Statue of Liberty", "alt": "A New York landmark, partly covered", "visible": 20, "mask": "blocks", "seed": 9 }
  ]
}
:::

### Your brain filled in the gaps

You probably named most of them, even though you only saw part of each image. How?

When you look at something, your brain doesn't wait for the whole picture. The part you could see matched a **representation**: a pattern stored in your brain from all the times you've seen that logo, sign or landmark before. Once that pattern was switched on, your brain could fill in the rest. Many people can even picture the missing part in their mind.

This is called **pattern completion**: recognizing a whole thing from just a piece of it.

:::{note} Go deeper: completing a pattern takes extra time
:class: dropdown
In a 2018 study, scientists showed people pictures of objects with most of the object hidden. People could still recognize objects when less than 15% was visible. But if a second image was flashed straight afterward, interrupting the brain, recognition mostly broke down. Recordings from inside the brain showed that responses to partly hidden objects arrived later than responses to whole objects [@tang2018].

This suggests that filling in the gaps takes extra processing: signals loop back and forth in the brain until the pattern settles. Standard AI vision models, which pass information through in one direction only, struggled with the same images. When the researchers added connections that looped back, the model did much better. We'll come back to this idea later in the session.
:::

:::{admonition} Brain fact: what if you can't picture it?
:class: tip
Some people recognize the covered-up images just as well as everyone else, but they don't "see" the missing part in their mind at all. They can't form pictures in their head on purpose. This is called **aphantasia**. Scientists named it in 2015, and a large international study found it in about 1 in 100 people [@zeman2015; @wright2024]. Many people with aphantasia only discover it when they realize other people really do "see" things in their mind's eye.

We won't go further into it here, but if this sounds familiar, you might have aphantasia. It's simply a different way that brains work.
:::

## One neuron, one idea?

So far, we've described memories as patterns spread across many neurons. But in 2005, scientists found something that seemed to suggest the opposite [@quiroga2005; @quiroga2009].

:::{anywidget} ./widgets/concept_cells.mjs
{
  "eyebrow": "SESSION 2 · CONCEPT CELLS",
  "title": "Neurons that stand for ideas",
  "next_label": "Next",
  "back_label": "Back",
  "steps": [
    {
      "caption": "Some people with epilepsy have tiny electrodes placed in their brains before surgery, so doctors can find where seizures start. With their permission, scientists used these electrodes to listen to single neurons in the hippocampus and nearby areas while the patients looked at pictures.",
      "neuron": "Neuron recording",
      "photo": "images/jennifer_aniston.jpg",
      "photo_alt": "Photo: Jennifer Aniston, shown inside the neuron",
      "photo_focus_x": 55,
      "photo_focus_y": 30,
      "photo_zoom": 2.6,
      "cards": []
    },
    {
      "caption": "In one patient, a single neuron fired strongly for many different photos of the actor Jennifer Aniston, and stayed quiet for photos of other people, animals and places.",
      "neuron": "\"Jennifer Aniston\" neuron",
      "cards": [
        { "slot": "Photo: Jennifer Aniston (1)", "fires": true, "image": "images/aniston_1.jpg", "alt": "A photo of Jennifer Aniston" },
        { "slot": "Photo: Jennifer Aniston (2)", "fires": true, "image": "images/aniston_2.jpg", "alt": "Another photo of Jennifer Aniston" },
        { "slot": "Photo: another actor", "fires": false, "image": "images/will_smith.jpg", "alt": "A photo of the actor Will Smith" },
        { "slot": "Photo: a landmark", "fires": false, "image": "images/statue_liberty.jpg", "alt": "A photo of the Statue of Liberty" }
      ]
    },
    {
      "caption": "But when Jennifer Aniston appeared in a photo together with Brad Pitt, the neuron stayed quiet.",
      "neuron": "\"Jennifer Aniston\" neuron",
      "cards": [
        { "slot": "Photo: Jennifer Aniston", "fires": true, "image": "images/aniston_3.jpg", "alt": "A photo of Jennifer Aniston" },
        { "slot": "Photo: Jennifer Aniston with Brad Pitt", "fires": false, "image": "images/aniston_pitt.webp", "alt": "A photo of Jennifer Aniston with Brad Pitt" }
      ]
    },
    {
      "caption": "In another patient, a neuron fired for photos of the actor Halle Berry, for a drawing of her, for photos of her dressed as Catwoman with her face partly hidden, and even for the letters of her name.",
      "neuron": "\"Halle Berry\" neuron",
      "cards": [
        { "slot": "Photo: Halle Berry", "fires": true, "image": "images/halle_berry.jpg", "alt": "A photo of Halle Berry" },
        { "slot": "Drawing: Halle Berry", "fires": true, "image": "images/halle_berry_drawing.jpg", "alt": "A drawing of Halle Berry" },
        { "slot": "Photo: Halle Berry as Catwoman", "fires": true, "image": "images/halle_berry_catwoman.png", "alt": "A photo of Halle Berry as Catwoman" },
        { "slot": "Text: HALLE BERRY", "fires": true, "text": true }
      ]
    },
    {
      "caption": "A later study went further. One neuron fired for pictures of the TV host Oprah Winfrey, for her name written on a screen, and for a computer voice saying \"Oprah\".",
      "neuron": "\"Oprah Winfrey\" neuron",
      "cards": [
        { "slot": "Photo: Oprah Winfrey", "fires": true, "image": "images/oprah_1.jpg", "alt": "A photo of Oprah Winfrey" },
        { "slot": "Text: OPRAH WINFREY", "fires": true, "text": true },
        { "slot": "Sound: \"Oprah\"", "fires": true, "sound": true }
      ]
    },
    {
      "caption": "These neurons don't respond to one particular picture. They respond to the idea of a person, however it reaches the brain: a photo, a drawing, a name or a voice. Scientists call them concept cells.",
      "neuron": "Concept cell",
      "cards": []
    },
    {
      "caption": "One important catch: the scientists could only listen to a handful of neurons out of billions. They don't think one neuron holds a whole idea on its own. More likely, each idea is linked to a small team of neurons, and they happened to catch one member of the team.",
      "neuron": "A small team of neurons",
      "cards": []
    }
  ]
}
:::
---

## Putting the two ideas together

So which is it: are memories spread across many neurons, or does one neuron stand for one idea?

The answer is probably both, working at different stages. When you first see something, your brain breaks it into lots of small pieces, such as edges, colors and shapes, handled by many neurons spread across the visual areas at the back of your brain. Further along, in areas like the hippocampus, those patterns link up to a much smaller group of neurons that stand for the idea itself: a person, a place or a logo.

:::::{tab-set}
::::{tab-item} Option 1
:::{figure} images/visual_to_hippocampus.svg
:alt: Two side views of a cartoon brain. Left: a pair of eyes, with arrows running along the base of the brain to the visual areas at the back, which are shaded blue and dotted with many active neurons. Right: the same brain drawn as if see-through, with the hippocampus marked as a curved yellow shape deep inside. An arrow runs from the visual areas to the hippocampus, a small group of neurons on it is lit up, and icons of a person, a place and a logo show what that group can stand for.
:width: 100%

Many neurons in the visual areas handle the small pieces of what you see. Further along, a small group of neurons in the hippocampus stands for the idea itself.
:::
::::
::::{tab-item} Option 2
:::{figure} images/visual_to_hippocampus_single.svg
:alt: A side view of a cartoon brain. On the left, a pair of eyes with a blue arrow, marked 1, running along the base of the brain to the visual areas at the back, which are shaded blue and dotted with many active neurons. An orange arrow, marked 2, runs from the visual areas to the hippocampus, drawn as a curved yellow shape deep inside the brain with a small group of neurons lit up. A key on the right explains the two steps and shows icons of a person, a place and a logo.
:width: 100%

Many neurons in the visual areas handle the small pieces of what you see. Further along, a small group of neurons in the hippocampus stands for the idea itself.
:::
::::
:::::

That small group responds however you meet the idea: a photo, a drawing or a name. So when you saw just a slice of a landmark, the pieces you could see were enough to switch on its concept, and the concept helped your brain fill in the rest.

Scientists call this kind of code **sparse**. It isn't one neuron per idea, and it isn't every neuron for every idea. It's a small team of neurons for each one.

:::{note} Go deeper: the "grandmother cell" debate
:class: dropdown
In the 1960s, scientists joked about a "grandmother cell": a single neuron that fires only when you see your grandmother. Most researchers thought this was impossible. There are too many things to remember, and if that one cell died, you would forget your grandmother. The Jennifer Aniston neuron reopened the debate. Today, most scientists think concept cells are part of small teams rather than lone grandmother cells.
:::

:::{note} Go deeper: why could they only record a few neurons?
:class: dropdown
Electrodes are only placed in patients' brains when there is a medical reason, and only in the areas doctors need to check. Each electrode can pick up a few nearby neurons at most. So scientists can sample only a tiny fraction of the brain's roughly 86 billion neurons. Finding one neuron that responds to Jennifer Aniston suggests there are others like it nearby, but they can't all be recorded at once.
:::

## How could a network fill in the gaps?

You've seen that your brain can recognize a whole image from just a piece of it. Scientists have been building simple computer models of this since the 1980s. One of the best known is the **Hopfield network**, invented by the physicist John Hopfield in 1982 [@hopfield1982]. In 2024, he shared the Nobel Prize in Physics for this kind of work.

A Hopfield network doesn't need any background in AI to understand. It's just a grid of squares that can be on or off, and connections between them. Click through to see how it stores and recalls a memory.

:::{anywidget} ./widgets/hopfield_explainer.mjs
{
  "eyebrow": "SESSION 2 · HOPFIELD NETWORKS",
  "title": "How a network remembers",
  "next_label": "Next",
  "back_label": "Back",
  "icon": [
    "..####..",
    ".#....#.",
    "#.#..#.#",
    "#......#",
    "#.#..#.#",
    "#..##..#",
    ".#....#.",
    "..####.."
  ],
  "steps": [
    { "show": "grid", "caption": "A memory starts as a pattern. Here, it's a smiley face made of 64 squares. Each square is a unit that is either on (dark) or off (light)." },
    { "show": "connections", "caption": "Every unit is connected to every other unit. We've drawn just a few of the connections here, or the picture would be a solid tangle of lines." },
    { "show": "store", "caption": "To store the smiley, the network looks at every pair of units. If two units are both on, or both off, their connection gets stronger: they agree. If one is on and the other is off, their connection becomes negative: they disagree. Neuroscientists sum this up as \"neurons that fire together, wire together.\"" },
    { "show": "damage", "caption": "Now we damage the memory by flipping some squares at random. This is like seeing only part of a picture, or a blurry version of it." },
    { "show": "recall", "caption": "To recall, each unit asks its connections for a vote: should I be on or off? It goes with the majority. One unit at a time, the squares flip until the network settles." },
    { "show": "settled", "caption": "The network has filled in the gaps and recovered the smiley. No single unit stored the memory. It lives in the pattern of connections." },
    { "show": "landscape", "caption": "Here's another way to picture it. Each stored memory is like a valley in a landscape. A damaged pattern is like a ball dropped on a hillside: it rolls down into the nearest valley." },
    { "show": "overload", "caption": "But there's a limit. Store too many memories, or memories that look too alike, and the valleys start to merge. Then the ball can roll into the wrong valley, or into a blend of two memories that was never stored." }
  ]
}
:::

### Try it yourself

Now it's your turn. Pick which pictures the network should remember, choose one to damage, and see if the network can recall it. Try adding more pictures, or pictures that look alike, and see when it starts to fail.

:::{anywidget} ./widgets/hopfield_playground.mjs
{
  "heading": "Hopfield network playground",
  "step1_label": "1. Choose what the network remembers",
  "step2_label": "2. Pick a picture to damage",
  "noise_label": "How much damage",
  "noise_unit": "% of squares flipped",
  "recall_label": "Recall",
  "reset_label": "Start again",
  "result_match": "Recalled: {name}",
  "result_wrong": "Recalled the wrong memory: {name}",
  "result_blend": "Recalled something that was never stored: a blend",
  "default_stored": ["Smiley", "Heart", "House"],
  "default_noise": 0,
  "icons": [
    { "name": "Smiley", "pixels": ["..####..", ".#....#.", "#.#..#.#", "#......#", "#.#..#.#", "#..##..#", ".#....#.", "..####.."] },
    { "name": "Frowny", "pixels": ["..####..", ".#....#.", "#.#..#.#", "#......#", "#..##..#", "#.#..#.#", ".#....#.", "..####.."] },
    { "name": "Heart", "pixels": ["........", ".##..##.", "########", "########", ".######.", "..####..", "...##...", "........"] },
    { "name": "House", "pixels": ["...##...", "..####..", ".######.", "########", ".#....#.", ".#.##.#.", ".#.##.#.", ".######."] },
    { "name": "Arrow", "pixels": ["...#....", "..##....", ".#######", "########", ".#######", "..##....", "...#....", "........"] },
    { "name": "Tree", "pixels": ["...##...", "..####..", ".######.", "..####..", ".######.", "########", "...##...", "...##..."] }
  ]
}
:::

:::{note} Go deeper: the math behind the votes
:class: dropdown
Write each unit's state as a number: $+1$ for on and $-1$ for off. Call the state of unit $i$ by the name $x_i$.

**Storing.** The strength of the connection between units $i$ and $j$ is called a weight, $w_{ij}$. For one stored picture, it is just the two states multiplied together:

$$
w_{ij} = x_i \times x_j
$$

If both units are $+1$, the weight is $(+1) \times (+1) = +1$. If both are $-1$, it is $(-1) \times (-1) = +1$. Either way, they agree, so the connection is positive. If one is $+1$ and the other is $-1$, the weight is $-1$: they disagree. To store several pictures, add up the weights from each one.

**Recalling.** To decide its new state, unit $i$ adds up a vote from every other unit $j$: that unit's current state times the connection weight.

$$
\text{vote}_i = \sum_{j} w_{ij} \, x_j
$$

If the total vote is positive, unit $i$ switches on ($+1$). If it is negative, it switches off ($-1$). Repeat for every unit until nothing changes. That final, stable pattern is the recalled memory.
:::

## Fill in the blank: how modern AI learns

Filling in gaps isn't just something brains do. It's also how many of today's AI systems learn. Instead of being told the right answer by a person, a model is shown text or images with pieces hidden, and it practices guessing what's missing. A chatbot's language model learns by predicting the next word in billions of sentences. Some image models learn by hiding most of a picture and guessing the rest.

After enough practice, the model has built up its own representations of words, objects and ideas, just from filling in blanks.

::::{note} Go deeper: patches and diffusion
:class: dropdown
**Patches.** Some image models cut a picture into a grid of small squares called patches. During training, they hide up to three-quarters of the patches at random and learn to rebuild the missing ones. Researchers found this works well even when most of the image is hidden [@he2022].

:::{figure} images/fill_in/patches.svg
:alt: A cartoon house in the sunshine is cut into a 4 by 4 grid of patches. The patches are lined up in a row. Most of them are hidden, and a model rebuilds the whole picture.
:width: 100%
The picture is cut into patches and lined up for the model. Most patches are hidden, and the model learns to rebuild them.
:::

**Diffusion.** Many AI image generators use a method called diffusion. During training, a picture is gradually covered in random static, a bit at a time, until nothing of the original is left. The model learns to undo one small step of static at a time. To create a brand-new image, it starts from pure static and removes the noise step by step, filling in a picture that was never there. It's like filling in the blanks, where the blank is the whole image.

:::{figure} images/fill_in/diffusion.svg
:alt: Top row: a cartoon house is covered in more and more static until only static is left. Bottom row: starting from pure static, a model removes the static step by step until a new house picture appears.
:width: 100%
Top: during training, static is added a bit at a time. Bottom: to create a new picture, the model starts from static and removes it step by step.
:::
::::

## Spread out, or a small team?

We've now seen two ways to store a memory:

- In a **Hopfield network**, every memory is spread across every unit. Each unit takes part in every memory. Scientists call this a **dense** code.
- **Concept cells** suggest something different: a small team of neurons for each idea. This is a **sparse** code.

Real brains probably use both. Areas like the visual cortex use dense patterns, spread across many neurons. Areas like the hippocampus seem to use sparser codes. And interestingly, a part of the hippocampus called CA3 is packed with looping connections, a bit like a Hopfield network, which may be how it fills in memories from partial clues.

AI shows both at once, too. Inside a large AI model, each artificial neuron is involved in lots of unrelated things: the code is dense. But researchers have found ways to pull out sparse **features** from that tangle: patterns spread across many neurons that stand for a single concept [@templeton2024]. Sound familiar?

:::{admonition} An AI concept cell?
:class: tip
In 2024, researchers at the AI company Anthropic found a feature inside their AI model, Claude, that responded to the Golden Gate Bridge, in text and in pictures, in many languages. When they turned that feature up, the AI couldn't stop talking about the bridge. Find out what happened in the **Bonus Material** for this session.
:::

## Ethics: when filling in the gaps goes wrong

:::{important} Before we start
This section discusses racial bias in AI systems, including systems used by police.
:::

In 2020, researchers released an AI tool called PULSE that could turn a blurry, pixelated photo of a face into a sharp, detailed one. Then people noticed a problem. When they gave it a pixelated photo of Barack Obama, it produced the face of a white man.

:::{figure} images/obama_pulse.png
:alt: A pixelated photo of Barack Obama next to the face PULSE generated from it, a white man.
:width: 80%
Left: a pixelated photo of Barack Obama. Right: the face PULSE generated from it.
:::

PULSE didn't actually sharpen the photo. It searched through faces it had learned to generate for one that, when blurred, matched the pixelated input. It filled in the gaps, just like the networks in this session. And it could only fill them in with the kinds of faces it had learned from. Its creators said the bias was most likely inherited from the photos used to train it [@menon2020].

### How memory leads to bias

Everything we've learned today explains how this happens:

1. **What a system stores shapes its valleys.** A network's memory lives in its connections, and those come entirely from the examples it learned from. Every example deepens its own valley.
2. **Filling in the gaps means rolling into the nearest, deepest valley.** Given a blurry or incomplete input, a system settles on the stored pattern that fits best. It can't produce something it never learned.
3. **Too few examples of a group.** If a group of people is rare in the training data, their valleys are shallow. A blurry face from that group can roll into the valley of the majority instead. That's what happened with PULSE.
4. **Too many examples of a group.** Police face recognition systems often search databases of mug shots, the photos taken when someone is arrested. Because of differences in arrest rates, Black Americans appear in these databases more often than their share of the population would suggest [@garvie2016]. More photos means more chances of a wrong match. Innocent people from that group are more likely to be flagged, and face recognition has also been found to be less accurate for Black faces. People have been wrongly arrested after face recognition got it wrong.

It's important to be clear: being over-represented in a mug shot database reflects who gets arrested, not who commits crimes.

PULSE and police face recognition don't work exactly like a Hopfield network. But they share the same principle: **a system can only fill in the gaps using what it has already stored.**

### Discuss

Choose one question. You can answer out loud or in writing.

- Who should be responsible for checking that an AI system's training data is fair: the people who build it, the people who buy it, or someone else?
- If a face recognition system is right 99% of the time, should police use it? What would you want to know first?
- Can you think of another system, not about faces, that might fill in gaps unfairly because of what it learned from?

## Recap

:::{anywidget} ./widgets/recap_slides.mjs
{
  "eyebrow": "SESSION 2 · RECAP",
  "next_label": "Next",
  "back_label": "Back",
  "slides": [
    { "title": "Pattern completion", "body": "Your brain can recognize a whole image from just a piece of it, by matching the piece to a stored representation." },
    { "title": "Concept cells", "body": "Some neurons respond to an idea, like a person, however it reaches the brain: a photo, a drawing, a name or a voice. Each idea is probably linked to a small team of neurons." },
    { "title": "Dense and sparse", "body": "Memories can be spread across many units (dense) or held by a small team (sparse). Brains, and AI models, seem to use both." },
    { "title": "Hopfield networks", "body": "Store memories in connections. Recall by letting the units vote until they settle, like a ball rolling into the nearest valley." },
    { "title": "Fill in the blank", "body": "Many modern AI systems learn by guessing what's missing from text and images." },
    { "title": "Bias", "body": "A system can only fill in the gaps using what it has already stored. If its data is unbalanced, its guesses will be too." }
  ]
}
:::

---

## What's next?

In this session, brains and machines did some strikingly similar things. Both can recognize a whole pattern from a small piece of it. Both can store memories in the connections between many units. And both can be pulled toward the wrong memory when what they have stored is too similar or unbalanced.

But a similar result doesn't mean the same process is behind it. A calculator and a person can both work out 12 × 12, yet they get there in completely different ways. In Session 1, we also saw many differences between brains and machines: what they find easy or hard, how much energy they use, and the kinds of mistakes they make.

So here is a question to keep in mind:

> If Session 1 showed us that brains and machines work so differently, and Session 2 showed us how similar they can be, then what's actually true?

We'll dig into this question throughout the rest of the course.

% Images used inside the widgets on this page. Listing them here makes MyST publish them so the
% widgets can load them; the course stylesheet (_static/course.css) hides this block from learners.
% When you add or rename a widget image, update this list too.
::::{div}
:class: widget-images
![](images/hook/apple_logo.svg)
![](images/hook/stop_sign.svg)
![](images/hook/empire_state.jpg)
![](images/hook/app_icon.svg)
![](images/hook/brooklyn_bridge.jpg)
![](images/hook/nike_logo.svg)
![](images/hook/subway_bullet.svg)
![](images/hook/mcdonalds_logo.svg)
![](images/hook/statue_liberty.jpg)
![](images/jennifer_aniston.jpg)
![](images/aniston_1.jpg)
![](images/aniston_2.jpg)
![](images/will_smith.jpg)
![](images/statue_liberty.jpg)
![](images/aniston_3.jpg)
![](images/aniston_pitt.webp)
![](images/halle_berry.jpg)
![](images/halle_berry_drawing.jpg)
![](images/halle_berry_catwoman.png)
![](images/oprah_1.jpg)
::::

:::{nma-instructor}
**Puzzle:** let students call out or write their guesses before revealing. Ask which tiles were hardest and why. Expect the most-hidden tiles to be hardest, but some will still be recognized: a strongly stored image needs very little input.

**Aphantasia:** keep it light and non-diagnostic. Some students may realize for the first time that they don't form mental images. Present it as normal variation, not a problem.

**Concept cells:** the Halle Berry neuron was recorded in the right anterior hippocampus; the Jennifer Aniston neuron in the left posterior hippocampus. The patients had drug-resistant epilepsy and electrodes implanted for clinical reasons.

**Hopfield playground:** let students explore for 3 to 4 minutes. Prompts: what happens with 20% damage versus 45%? What happens if you store Smiley and Frowny together? What happens if you store all six? Expect failures with similar pictures and with many pictures: that is the point.

**Ethics:** read the heads-up aloud before starting. Keep the focus on how data and systems produce unfair outcomes, not on any group of people. Don't ask students to share personal experiences of police contact. If discussion becomes personal or heated, bring it back to the system: "What in the data or design caused this?" Students can answer discussion questions in writing instead of aloud.

**Mug shot databases:** if students ask, over-representation comes from differences in arrest rates, which reflect policing patterns. Be careful not to imply it reflects who commits crime.
:::
