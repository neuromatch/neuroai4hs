---
title: "Session 3: Learning from Experience"
---

# Learning from Experience

Session 1 showed how differently brains and machines can behave. Session 2 showed how similar they can be. That left us with a question: what's actually true?

Today we look for the answer in how they learn.

:::{anywidget} ./widgets/title_slide.mjs
{
  "course_title": "NeuroAI for High School",
  "course_highlight": "NeuroAI",
  "session_label": "SESSION 3",
  "session_title": "Learning from Experience",
  "session_highlights": ["Learning", "Experience"],
  "goals_heading": "Learning Goals",
  "goals": [
    "Explain how brains and AI systems use mistakes to improve their predictions.",
    "Compare how brains and AI systems learn: what they start with, what they learn from, and what changes.",
    "Evaluate the goal an AI system is given, and who is affected when it misses what people want."
  ]
}
:::

## Guess, miss, adjust

Before we look at brains or machines, try learning something yourself.

:::::{tab-set}
::::{tab-item} Option A: Throwing game
Throw the paper ball into the recycling bin. Choose where to aim, throw, and see where the ball lands. Then try again.

:::{anywidget} ./widgets/throw_game.mjs
{
  "heading": "Hit the bin",
  "instructions": "Move the slider to choose your aim, then throw.",
  "scene_label": "A classroom with a recycling bin in the center",
  "slider_label": "Your aim",
  "aim_left": "left",
  "aim_right": "right",
  "throw_label": "Throw",
  "throw_again_label": "Throw again",
  "reset_label": "Start again",
  "hit_text": "In the bin!",
  "miss_left_text": "The ball landed to the left of the bin.",
  "miss_right_text": "The ball landed to the right of the bin.",
  "surprise_text": "Your aim had been working. What changed?",
  "history_label": "Where your throws landed",
  "row_label": "Throw {n}",
  "key_hit": "hit",
  "key_miss": "miss",
  "fan_label": "fan",
  "fan_on_label": "fan on",
  "fan_off_label": "fan off",
  "done_adapted": "A hidden fan was pushing the ball to the right. You learned to aim left to cancel it out. Then the fan stopped, and your new aim sent the ball too far left.",
  "done_other": "A hidden fan was pushing the ball to the right, and then it stopped. Start again and see whether you can work out how to cancel it."
}
:::

:::{note} Finished the game? Read what happened
:class: dropdown
Each time you chose an aim, you made a guess about where the ball would land. Each miss told you two things: how far off you were, and which way to adjust.

When the fan stopped, players who had learned to aim left missed on the **other** side. That miss is a clue that they had really learned something. They were still expecting the push.

Scientists have seen something similar in real throwing. In one experiment, people threw balls of clay at a target while wearing glasses that shifted everything they saw to one side. At first they missed. After more throws, they hit the target. When the glasses came off, they missed on the opposite side [@martin1996].
:::
::::

::::{tab-item} Option B: Subway wait
You're on a subway platform. The countdown clock is broken, and you've never used this station before. How long will you wait?

Make a guess, see what happens, then guess again for the next train.

:::{anywidget} ./widgets/wait_guess.mjs
{
  "heading": "Guess the wait",
  "instructions": "Move the slider to your guess, then press the button.",
  "slider_label": "Your guess",
  "unit": "minutes",
  "min": 1,
  "max": 20,
  "start": 10,
  "guess_label": "Lock in my guess",
  "reset_label": "Start again",
  "round_label": "Train {n} of {total}",
  "actual_text": "The train took {actual} minutes.",
  "exact_text": "Your guess was exactly right.",
  "off_text": "Your guess was off by {diff}.",
  "chart_label": "Your guesses and the actual waits",
  "key_guess": "Your guess",
  "key_actual": "Actual wait",
  "result_improved": "At first, your guesses were off by about {first} minutes. By the end, they were off by about {last}. You learned how this station works.",
  "result_same": "Your guesses didn't get closer this time. That happens: maybe your first guess was already good, or the waits kept changing.",
  "waits": [9, 6, 10, 7, 8, 8]
}
:::

Your guesses may not have improved every time. The waits weren't always the same, so even a good guess was sometimes a little off.
::::
:::::

Nobody told you the rule. You learned by going around a loop:

1. **Guess.** You predicted what would happen.
2. **Get feedback.** You saw what really happened.
3. **Adjust.** You used the difference to make a better guess.

The difference between what you expected and what you got is called a **prediction error**. It isn't a failure. It's the information you need to improve.

We'll see this loop again and again today, first in brains and then in machines.

## How brains learn from surprises

In the 1990s, scientists recorded from neurons in monkeys' brains that release a chemical called **dopamine**. The monkeys sometimes received a small drink of juice, which they like. What would the neurons do?

Make your own prediction at each step before you look.

:::{anywidget} ./widgets/juice_experiment.mjs
{
  "eyebrow": "SESSION 3 · BRAINS",
  "title": "The juice experiment",
  "next_label": "Next",
  "back_label": "Back",
  "skip_label": "Show the answer",
  "correct_label": "That's what happened",
  "try_label": "Not this time. Look at what happened:",
  "neuron_label": "One dopamine neuron",
  "light_label": "light",
  "juice_label": "juice",
  "no_juice_label": "no juice",
  "time_label": "time",
  "illustration_note": "This is a drawing based on the published results, not real data.",
  "steps": [
    {
      "scene": "intro",
      "caption": "Each tick is one signal from the neuron. When nothing special is happening, it fires slowly and steadily."
    },
    {
      "scene": "surprise",
      "question": "A drop of juice arrives with no warning. What does the neuron do?",
      "choices": ["Fires more", "Stays the same", "Fires less"],
      "answer": 0,
      "caption": "It fires in a burst. The juice was better than expected: a pleasant surprise."
    },
    {
      "scene": "learned",
      "question": "Now a light comes on before the juice every time, and the monkey has learned this. What does the neuron do when the juice arrives?",
      "choices": ["Fires more", "Stays the same", "Fires less"],
      "answer": 1,
      "caption": "It stays the same. The juice is no longer a surprise. The burst now comes earlier, when the light comes on, because the light is the new good news."
    },
    {
      "scene": "missing",
      "question": "The light comes on, but this time there is no juice. What does the neuron do when the juice should have come?",
      "choices": ["Fires more", "Stays the same", "Fires less"],
      "answer": 2,
      "caption": "It goes quiet at the moment the juice was due. The result was worse than expected."
    },
    {
      "scene": "summary",
      "caption": "Better than expected: a burst. As expected: no change. Worse than expected: a dip. The neuron seems to signal the prediction error, not the juice itself."
    }
  ]
}
:::

Many dopamine neurons behaved this way. They didn't simply react to the juice. They reacted to the **difference** between what was expected and what happened [@schultz1997; @hollerman1998]. This is the same basic idea as the error you just used, with one difference. Your error showed how far off your guess was. This one signals whether things went better or worse than expected.

Why would a brain need this signal? Think back to "neurons that fire together, wire together" from Session 2. That rule can store a pattern, but it can't say whether the result was any good. An error signal can. It tells the brain when its expectations need to change.

There is evidence for this in people, too. When researchers gave volunteers drugs that raised or lowered the effects of dopamine, it changed how well they learned from rewards [@pessiglione2006].

:::{admonition} Brain fact: dopamine is not just a "pleasure chemical"
:class: tip
You may have heard dopamine called the brain's "pleasure chemical". The juice experiment suggests something more interesting. If dopamine simply meant pleasure, these neurons would fire for every drop of juice. Instead, they went quiet about juice the monkey was already expecting.
:::

:::{note} Go deeper: scientists are still debating this
:class: dropdown
The idea that dopamine signals a prediction error has been very influential for more than 25 years, but it isn't the final word.

In 2022, one team argued that dopamine does a different job. They suggested that it helps animals look back and work out what **caused** a reward, rather than predict what comes next [@jeong2022]. Other scientists disagree, and experiments continue.

This is normal in science. A good theory gets tested hard, and sometimes it gets changed. You could say that science learns from prediction errors too.
:::

## How a machine learns from feedback

In Session 1, **you** set the sliders to tell the recommendation model what you wanted to hear. Real apps don't ask you to do that. They have to work it out.

This time, the model controls the sliders. At the start it knows nothing about you, so every slider sits in the middle. Read each song's description, imagine how it sounds, and choose Like or Skip. Watch what happens to the sliders.

:::{anywidget} ./widgets/recommender_trainer.mjs
{
  "mode": "train",
  "eyebrow": "SESSION 3 · TRY IT",
  "title": "Train the recommender",
  "instructions": "The model guesses first. Then you tell it whether it was right.",
  "now_playing": "Now playing",
  "progress_label": "Song {n} of {total}",
  "guess_heading": "The model's guess:",
  "guess_like": "You will like this song.",
  "guess_skip": "You will skip this song.",
  "answer_heading": "Your answer:",
  "like_label": "Like",
  "skip_label": "Skip",
  "result_right": "The guess was right, so the sliders move only a little.",
  "result_wrong": "The guess was wrong, so the sliders move more.",
  "next_label": "Next song",
  "taste_heading": "The model's picture of your taste",
  "key_before": "before",
  "key_after": "after",
  "history_label": "Was the model right?",
  "right_label": "right",
  "wrong_label": "wrong",
  "done_text": "The model got {first} of the first 5 songs right, and {last} of the next 5.",
  "more_label": "Keep going",
  "reset_label": "Start again",
  "note": "These songs are invented. Real recommenders use far more information and more complex rules.",
  "features": [
    { "name": "Tempo", "left": "slow", "right": "fast" },
    { "name": "Mood", "left": "sad", "right": "happy" },
    { "name": "Energy", "left": "chill", "right": "intense" },
    { "name": "Danceability", "left": "just listen", "right": "can't sit still" }
  ],
  "songs": [
    { "title": "Summer on Ninth", "values": [60, 85, 55, 70] },
    { "title": "Rain Delay, Row F", "values": [40, 15, 40, 20] },
    { "title": "Rooftop Sprint", "values": [85, 75, 90, 80] },
    { "title": "Harbor at Low Tide", "values": [20, 40, 15, 20] },
    { "title": "Static on Line Nine", "values": [80, 20, 85, 35] },
    { "title": "Porch Light at Six", "values": [50, 75, 45, 55] },
    { "title": "Neon Crosswalk", "values": [70, 50, 75, 85] },
    { "title": "Slow Orbit Home", "values": [15, 55, 20, 15] },
    { "title": "Corner Store Shuffle", "values": [65, 90, 70, 95] },
    { "title": "Last Stop, Stairs Only", "values": [30, 20, 25, 25] },
    { "title": "Rivet and Rust", "values": [90, 30, 95, 50] },
    { "title": "Paper Lantern Street", "values": [35, 70, 30, 40] },
    { "title": "Hydrant Season", "values": [75, 95, 85, 90] },
    { "title": "Fogged Up Window", "values": [45, 35, 35, 30] }
  ]
}
:::

It's the same loop:

1. **Guess.** The model predicted whether you would like the song.
2. **Get feedback.** You chose Like or Skip.
3. **Adjust.** If you liked the song, the sliders moved toward it. If you skipped it, they moved away. The bigger the surprise, the bigger the move.

The model still never hears a note. It turns your feedback into changes in four numbers. In a large AI model, the numbers that change during learning are called **weights**, and there can be billions of them.

### Discuss

- What did the model get wrong at first? How quickly did it improve?
- What would happen if you answered at random?
- What could this model never learn about you from likes and skips alone?

### The same loop in modern AI

In Session 2, you saw that many AI models learn by filling in the blank. That is this loop too. The model **guesses** the missing word, **checks** it against the real word, and **adjusts** its weights. Then it does it again, billions of times. No person has to press Like or Skip, because the text already contains the answer.

:::{note} Go deeper: how does a model know which way to adjust?
:class: dropdown
Imagine standing on a foggy hillside and trying to reach the bottom. You can't see the valley, but you can feel which way the ground slopes under your feet. So you take a small step downhill, feel the slope again, and repeat.

AI models learn in a similar way. The height of the hill is how wrong the model is. The model works out which small change to its weights would make it a little less wrong, and takes that step. This is called **gradient descent**.

A large model has many layers of weights. To work out how much each weight contributed to the mistake, the error is passed backward through the layers, from the output to the input. This is called **backpropagation**.

Does the brain do this? Probably not in exactly the same way. It's hard to see how real neurons could send such precise error messages backward. But some scientists argue that the brain's many feedback connections could do something similar [@lillicrap2020].
:::

## How brains and machines learn

Brains and machines both go around the loop. But do they learn in the same way? Sort each statement: is it true of brains, of machines, or of both?

:::{anywidget} ./widgets/sort_it.mjs
{
  "heading": "Brains, machines or both?",
  "instructions": "Think about most people, and most of today's AI models.",
  "progress_label": "{n} of {total}",
  "labels": { "brains": "Brains", "machines": "Machines", "both": "Both" },
  "correct_label": "Yes:",
  "differ_label": "Good thought, but:",
  "next_label": "Next",
  "reset_label": "Start again",
  "done_text": "Both learn from errors by changing connections. What they start with and what they learn from are very different.",
  "statements": [
    {
      "text": "Uses mistakes to improve its predictions.",
      "answer": "both",
      "reason": "You saw this in the juice experiment and in the recommender."
    },
    {
      "text": "Can often learn something new from just one or two examples.",
      "answer": "brains",
      "reason": "A child can learn what a giraffe is from a picture book. AI models usually need far more examples when they are trained."
    },
    {
      "text": "Usually starts from random numbers.",
      "answer": "machines",
      "reason": "Before training, a new AI model's weights are usually set at random, so its first guesses are meaningless."
    },
    {
      "text": "Starts life with wiring shaped by millions of years of evolution.",
      "answer": "brains",
      "reason": "Babies aren't blank slates. Evolution has already prepared their brains to see, move and learn."
    },
    {
      "text": "Stores what it learns by changing connections.",
      "answer": "both",
      "reason": "Brains change the connections between neurons. AI models change their weights, the numbers that connect artificial neurons."
    },
    {
      "text": "May learn from more text than a person could read in a lifetime.",
      "answer": "machines",
      "reason": "Large language models are trained on enormous collections of text. People learn language from far less."
    }
  ]
}
:::

### Putting it together

::::{tab-set}
:::{tab-item} 🧠 Brains
- **Start with:** wiring shaped by evolution. This may be one reason animals can learn so quickly [@zador2019].
- **Learn from:** often just a few examples, with many kinds of feedback: rewards, surprises, watching others, and being shown or told.
- **What changes:** the connections between neurons.
- **When:** throughout life, while doing other things.
:::
:::{tab-item} 🤖 Machines
- **Start with:** a network designed by people, usually filled with random numbers.
- **Learn from:** often thousands to billions of examples, with feedback that is usually a score. People decide what the score measures.
- **What changes:** numbers called weights.
- **When:** mostly during a separate training phase, before anyone uses the model.
:::
:::{tab-item} 🧠🤖 Both
- Both learn by going around the loop: guess, get feedback, adjust.
- Both store what they learn in connections.
- Both can end up with similar solutions. When scientists compared many AI models, the ones that were better at recognizing objects also tended to be better at predicting activity in a monkey's visual cortex, even though they had never been trained to match a brain [@yamins2014].
:::
::::

So what's actually true? Brains and machines can be **similar** because they improve in a similar way: by reducing their errors, often on similar problems. They can be so **different** because they start from different places, learn from different experiences and are trying to achieve different things.

### Can machines learn from brains?

In Session 1, tiny changes to a picture could fool an AI model but not a person. What if a model could learn partly from a brain?

In 2021, scientists trained an AI model to do two jobs at once: recognize pictures, and predict how neurons in a monkey's visual cortex responded to the same kinds of pictures. The model became better at recognizing distorted pictures, even though it had never seen distorted pictures during training [@safarani2021].

:::{figure} images/brain_cotraining.svg
:alt: A picture is shown to a monkey and to an AI network. Activity recorded from the monkey's visual cortex is used in the network's training. The network has two jobs: name the object, and predict the brain activity.
:width: 90%

The model learns from two kinds of feedback at once: the right answer, and activity recorded from a brain.
:::

:::{note} Go deeper: more AI models that learned from brains
:class: dropdown
**Harder to fool.** In 2023, researchers adjusted AI vision models so that their inner activity looked more like recordings from six monkeys. The models became harder to trick and behaved more like people. But the improvement didn't carry over to kinds of objects that weren't in the brain data [@dapello2023].

**Human brains, too.** In 2025, researchers adjusted speech models using brain scans of people listening to stories. The models became better at understanding meaning [@moussa2025].

**A word of caution.** Better AI doesn't always mean more brain-like AI. In 2023, a team compared 135 vision models and found that the newest and most accurate ones had become **worse** at predicting activity in part of the monkey visual cortex [@linsley2023].
:::

## Ethics: who chooses the goal?

You trained the recommender to find songs you like. But who decided that "songs you like" was the goal?

Meet Sam, an invented listener. Sam mostly likes calm songs. Sam also leaves loud, fast songs playing for a long time, even when Sam doesn't like them much. Choose a goal for the recommender, see what it learns to recommend, then try the other one.

:::{anywidget} ./widgets/recommender_trainer.mjs
{
  "mode": "goal",
  "eyebrow": "SESSION 3 · ETHICS",
  "title": "Change the goal",
  "instructions": "Same listener, same songs, same way of learning. Only the goal changes.",
  "goal_heading": "Choose a goal for the recommender:",
  "goal_likes": "Find songs Sam likes",
  "goal_minutes": "Keep Sam listening",
  "taste_heading": "What the model has learned to look for",
  "list_heading": "Top 5 for Sam",
  "liked_label": "Sam likes it",
  "not_liked_label": "Sam doesn't like it",
  "minutes_label": "{minutes} min",
  "summary_text": "Songs Sam likes: {liked} of 5. Listening time: {minutes} minutes.",
  "in_both_label": "in both lists",
  "both_done_text": "The model learned well both times. It did exactly what it was asked to do.",
  "reset_label": "Start again",
  "note": "Sam, the songs and the numbers are invented to show the idea.",
  "features": [
    { "name": "Tempo", "left": "slow", "right": "fast" },
    { "name": "Mood", "left": "sad", "right": "happy" },
    { "name": "Energy", "left": "chill", "right": "intense" },
    { "name": "Danceability", "left": "just listen", "right": "can't sit still" }
  ],
  "songs": [
    { "title": "Summer on Ninth", "values": [60, 85, 55, 70], "liked": false, "minutes": 2 },
    { "title": "Rain Delay, Row F", "values": [40, 15, 40, 20], "liked": true, "minutes": 1 },
    { "title": "Rooftop Sprint", "values": [85, 75, 90, 80], "liked": false, "minutes": 9 },
    { "title": "Harbor at Low Tide", "values": [20, 40, 15, 20], "liked": true, "minutes": 2 },
    { "title": "Static on Line Nine", "values": [80, 20, 85, 35], "liked": false, "minutes": 8 },
    { "title": "Porch Light at Six", "values": [50, 75, 45, 55], "liked": true, "minutes": 3 },
    { "title": "Neon Crosswalk", "values": [70, 50, 75, 85], "liked": true, "minutes": 8 },
    { "title": "Slow Orbit Home", "values": [15, 55, 20, 15], "liked": true, "minutes": 2 },
    { "title": "Corner Store Shuffle", "values": [65, 90, 70, 95], "liked": false, "minutes": 6 },
    { "title": "Last Stop, Stairs Only", "values": [30, 20, 25, 25], "liked": true, "minutes": 2 },
    { "title": "Rivet and Rust", "values": [90, 30, 95, 50], "liked": false, "minutes": 9 },
    { "title": "Paper Lantern Street", "values": [35, 70, 30, 40], "liked": true, "minutes": 3 },
    { "title": "Hydrant Season", "values": [75, 95, 85, 90], "liked": false, "minutes": 7 },
    { "title": "Fogged Up Window", "values": [45, 35, 35, 30], "liked": true, "minutes": 2 }
  ]
}
:::

Nothing was broken. The model learned just as well with both goals. The difference came from the goal that people gave it.

When an AI system's goal matches what people really want, we say it is **aligned**. When it doesn't, it is **misaligned**, and a system that learns well can make the problem worse, because it gets better and better at the wrong thing.

### A race nobody wanted to win

In 2016, researchers trained an AI to play a boat racing game. They wanted it to finish the race. But the game gave points for hitting targets along the way, so points became the AI's goal.

The AI found a quiet lagoon with three targets that kept reappearing. It went around and around, hitting them again and again. It crashed into other boats, caught fire and went the wrong way. It also scored about 20% more points than human players, on average [@clark2016].

:::{figure} images/boat_race.svg
:alt: A boat race course seen from above. A dashed line, labeled "What people wanted", follows the course to the finish line. A solid line, labeled "What scored the most points", shows a boat circling three targets in a lagoon.
:width: 85%

The AI wasn't broken. It found the best way to get what it was told to get.
:::

### Feeds that learn from you

A boat in a video game doesn't hurt anyone. But many social media feeds also learn from feedback, and one common goal is **engagement**: clicks, likes, replies and time spent.

In one study, researchers compared Twitter's engagement-based feed with a simple feed that showed the newest posts first. The engagement-based feed showed more angry and divisive posts. When it came to political posts, people didn't prefer the ones it picked for them [@milli2025].

The learning goes both ways. A study of more than one million social media posts found that people adjust how they post based on the likes they get, in a pattern that matches reward learning [@lindstrom2021]. You train the feed, and the feed trains you.

Choosing a better goal isn't simple, though. In the same Twitter study, showing people only what they said they wanted reduced angry content, but it may also have shown them more of what they already agreed with.

### Discuss

Choose one question. You can answer out loud, in writing or by drawing.

- What goal would **you** give a recommender instead? What could go wrong with your goal?
- Who should choose the goal: the company, the user, the government, or someone else?
- A New York law called the SAFE for Kids Act limits personalized feeds for people under 18, unless a parent agrees [@nysafe2026]. It is set to take effect on January 25, 2027. What is one argument for this law, and one against it?

## Recap

:::{anywidget} ./widgets/recap_slides.mjs
{
  "eyebrow": "SESSION 3 · RECAP",
  "next_label": "Next",
  "back_label": "Back",
  "slides": [
    { "art": "loop", "title": "The learning loop", "body": "Guess, get feedback, adjust. The gap between what you expected and what happened is called a prediction error." },
    { "art": "burst", "title": "Brains", "body": "Many dopamine neurons respond to surprises: a burst when things go better than expected, and a dip when they go worse." },
    { "art": "sliders", "title": "Machines", "body": "AI models learn by changing numbers called weights. In general, a bigger error leads to a bigger change." },
    { "art": "compare", "title": "Alike and different", "body": "Both learn from errors by changing connections. They start from different places and learn from different experiences." },
    { "art": "goal", "title": "Alignment", "body": "A system learns to reach the goal people give it. If the goal misses what people want, learning well can make things worse." }
  ]
}
:::

### One last question

Think of something you have gotten better at: a sport, a game, a language, cooking, anything. Write, draw or say:

- What was the **guess**?
- What was the **feedback**?
- What did you **adjust**?

---

## What's next?

Today, every learner in our story made a guess, even when it knew almost nothing. The recommender guessed your taste before you had told it anything at all.

> How sure should you be before you act on a guess? And should an AI system ever say, "I don't know"?

That's where we'll go in the next session.

:::{nma-instructor}
**Timing:** hook 4 minutes, brains 8, machines 13, comparison 7, ethics 10, recap 3. If time is short, shorten "Can machines learn from brains?" to its first paragraph and skip the boat race. Keep the goal switch: the third learning goal depends on it.

**Opening activity:** there are two versions. Use one, not both. The purpose is the same: students feel a prediction error before the page names it.

**Option A, throwing game:** it works well with one student at the controls and the class calling out where to aim. Don't mention the fan. When the surprise miss comes, pause and ask, "What had you learned, and why did it stop working?" Choosing an aim on a screen is more deliberate than a real throw, so treat the clay-throwing study as a similar case, not the same one.

**Option B, subway wait:** the waits vary around 8 minutes, with no pattern to find. If a student's first guess is close to 8, they may not improve. That's a useful moment: there was little error to learn from.

**Juice experiment:** ask for a show of hands before each reveal. In the original study, not every dopamine neuron behaved this way: roughly 55% to 80% did. Avoid calling dopamine a "pleasure chemical" or a "reward chemical".

**Animal research:** some students may be uncomfortable with experiments on monkeys. Acknowledge that this is a real ethical question and that people hold different views on it. You can note that this kind of research needs approval from a review committee. Don't dismiss the concern.

**Train the recommender:** one shared class vote works well on a projector. Otherwise, students can work alone for 5 to 6 minutes. A student who likes every song, or answers at random, will get a poor model. Ask them why.

**Sort it:** some answers can be argued, and that's welcome. For example, people also learn from huge amounts of experience, and some trained AI models can pick up a pattern from a few examples in a prompt. The statements describe how each usually learns.

**Change the goal:** Sam's data was invented to make the two lists differ clearly. Real differences are usually smaller and harder to see.

**Feeds and the New York law:** don't ask students to share their own screen time, accounts or app use. Present the law neutrally and make sure both sides are heard. Supporters point to young people's sleep and mental health. Critics raise free expression, privacy in age checks, and whether the law will work. **Check the law's status before teaching:** it is due to take effect on January 25, 2027.
:::
