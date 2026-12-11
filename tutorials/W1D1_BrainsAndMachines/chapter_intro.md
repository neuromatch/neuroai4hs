---
title: "Session 1: Brains and Machines"
kernelspec:
  name: python3
  display_name: Python 3
---

# Session 1: Brains and Machines

Welcome to NeuroAI for High School. Over the coming sessions you will explore how brains and machines take in information, learn from it and make decisions, and what each can learn from the other.

:::{anywidget} ./widgets/title_slide.mjs
{
  "course_title": "NeuroAI for High School",
  "course_highlight": "NeuroAI",
  "session_label": "SESSION 1",
  "session_title": "Brains and Machines",
  "session_highlights": ["Brains", "Machines"],
  "goals_heading": "Learning Goals",
  "goals": [
    "Explain what a model is, using apps you already know.",
    "Describe the brain as a system that takes in information and acts on it.",
    "Compare how brains and machines learn, and when each should be trusted."
  ]
}
:::

## What we will cover today

In this first session we start with machines: what it means for an app like Spotify or TikTok to have a "model" of you. Then we turn to the brain, and finally put the two side by side to see where they are alike, where they differ, and why that matters for building better and safer AI.

## Machines
We behin by defining what exactly we mean when we refer to machines, because we focus on the machine element of AI systems, which is a more specialized system than a general machine.

### What is a Model?

A **model** is a simplified version of something in the real world that helps us make predictions. It takes something in, an **input**, and gives something back, an **output**.

You already use models all the time, even if you don't call them that:

:::{figure} images/everyday_models.svg
:alt: Three everyday models. A weather app takes in today's temperature, wind speed and cloud cover, and outputs tomorrow's forecast. A map app takes in where you are and where you're going, and outputs the fastest route. A phone keyboard takes in the words typed so far, "See you at the…", and outputs a guess at the next word, "station".
:width: 100%

Every model takes in inputs and produces an output.
:::

A model doesn't need to copy every detail of the real world. Think about the New York subway map. On it, Central Park looks almost like a square. In real life it's a long, skinny rectangle: about 2.5 miles from 59th Street to 110th Street, but only three avenue blocks wide. The map also stretches Manhattan wider than it really is, and shrinks Staten Island. That's on purpose. The map gives up being accurate about shapes and distances so that it can be really good at one job: showing you which train to take and where to change. Every model makes trade-offs like this. It keeps what matters for its job and leaves the rest out. 

:::{anywidget} ./widgets/central_park_slide.mjs
{
  "eyebrow": "SESSION 1 · MODELS",
  "title": "Central Park: subway map vs. real life",
  "map_label": "On the subway map",
  "real_label": "In real life",
  "park_name": "Central Park",
  "map_note": "almost a square",
  "street_top": "110th St",
  "street_bottom": "59th St",
  "street_left": "Central Park West",
  "street_right": "5th Ave",
  "scale_label": "½ mile",
  "caption": "Same park, different job: the map keeps what it needs and leaves the rest out."
}
:::

In AI, a model is a rule that turns inputs into outputs, based on a simplified representation of the real system, and it is **learned from examples** instead of written out by hand. If you show it enough examples, it gets better at predicting what the output. *LLMs* are Large Language **Models**, models of how language works. Models don't have to be a certain size or to be useful to be considered a model. 

Let's look at a model you might use every day.

:::{anywidget} ./widgets/music_slide.mjs
{
  "eyebrow": "SESSION 1 · QUICK POLL",
  "question": "Who knows your music taste better, your best friend or Spotify?",
  "question_highlights": ["your best friend", "Spotify"],
  "label_spotify": "Spotify",
  "label_friend": "best friend",
  "how_heading": "How does Spotify choose what to play next?",
  "features": [
    "About you: age, location, device",
    "Your listening history",
    "Your likes, skips and playlists",
    "What similar listeners play"
  ],
  "model_label": "Recommendation model",
  "up_next": "UP NEXT",
  "song_title": "Midnight on the Q Train",
  "song_artist": "The Hudson Lines"
}
:::

Your best friend knows you from years of conversations, shared moments and the songs you've sung together. Spotify's model knows you from data: what you've played, what you've skipped and what people with similar listening habits enjoy. Both are making predictions about you, just in very different ways.

So far, we've mentioned language models and recommendation models. Let's think about another very prominent type of model, image/video models, which take in single or multiple sequences of images and produce outputs. This is a common example in self-driving cars.

## Discussion Question

A self-driving car is a much bigger model. Its inputs are a constant stream of information from cameras and other sensors, and its outputs are decisions: when to brake, when to turn and when to wait. Unlike a song recommendation, a wrong output here could put people in danger.

Think about the question below on your own first, then share your answer with a partner or your group. What would make you feel more comfortable, or less?

:::{anywidget} ./widgets/car_slide.mjs
{
  "eyebrow": "SESSION 1 · DISCUSSION",
  "question": "How comfortable would you feel as a passenger in a self-driving car?",
  "label_sensors": "sensors",
  "label_no_driver": "no driver!",
  "hint": "Hover over a face, or click one to choose",
  "face_labels": [
    "Terrified", "Very scared", "Scared", "Nervous", "Uneasy",
    "Okay", "Calm", "Relaxed", "Very relaxed", "Totally at ease"
  ]
}
:::
---
## Be the Recommendation Model
Spotify's real model is far more complicated, but the basic idea is something you can try yourself. Each song can be described by a few numbers, called features: how fast it is, how happy or sad it sounds, how much energy it has and how danceable it is. Your mood can be described with the same four numbers. The model's job is to find the songs whose numbers are closest to yours.
Move the sliders and watch the ranking change.
:::{anywidget} ./widgets/recommender_slide.mjs
{
"eyebrow": "SESSION 1 · TRY IT",
"title": "Be the recommendation model",
"instructions": "Move the four sliders to describe the music you're in the mood for. The model ranks every song by how close it is to your settings.",
"settings_heading": "Your settings",
"settings_sub": "What do you feel like listening to?",
"compare_heading": "How the model compares",
"compare_sub": "Your settings next to the top song's values. The orange gaps are the differences.",
"legend_you": "You",
"legend_song": "Top song",
"diff_label": "difference:",
"score_label": "Match for the top song:",
"list_heading": "Recommended for you",
"list_sub": "Top 5, ranked by match",
"now_playing": "Now playing:",
"note": "Song values are rough estimates made for this activity, not Spotify's data.",
"features": [
{
"name": "Tempo",
"left": "slow",
"right": "fast",
"start": 50
},
{
"name": "Mood",
"left": "sad",
"right": "happy",
"start": 50
},
{
"name": "Energy",
"left": "chill",
"right": "intense",
"start": 50
},
{
"name": "Danceability",
"left": "just listen",
"right": "can't sit still",
"start": 50
}
],
"songs": [
{
"title": "Espresso",
"artist": "Sabrina Carpenter",
"values": [
55,
80,
70,
85
]
},
{
"title": "Not Like Us",
"artist": "Kendrick Lamar",
"values": [
50,
45,
75,
90
]
},
{
"title": "Birds of a Feather",
"artist": "Billie Eilish",
"values": [
50,
55,
45,
70
]
},
{
"title": "Die With A Smile",
"artist": "Lady Gaga & Bruno Mars",
"values": [
30,
45,
50,
45
]
},
{
"title": "Good Luck, Babe!",
"artist": "Chappell Roan",
"values": [
60,
50,
60,
65
]
},
{
"title": "Kill Bill",
"artist": "SZA",
"values": [
40,
40,
45,
65
]
},
{
"title": "vampire",
"artist": "Olivia Rodrigo",
"values": [
65,
20,
55,
35
]
},
{
"title": "Beautiful Things",
"artist": "Benson Boone",
"values": [
45,
30,
60,
40
]
},
{
"title": "A Bar Song (Tipsy)",
"artist": "Shaboozey",
"values": [
45,
85,
70,
75
]
},
{
"title": "Munch (Feelin' U)",
"artist": "Ice Spice",
"values": [
65,
60,
70,
85
]
},
{
"title": "luther",
"artist": "Kendrick Lamar & SZA",
"values": [
35,
60,
40,
70
]
},
{
"title": "DtMF",
"artist": "Bad Bunny",
"values": [
50,
50,
60,
75
]
},
{
"title": "Flowers",
"artist": "Miley Cyrus",
"values": [
55,
70,
65,
75
]
},
{
"title": "Anxiety",
"artist": "Doechii",
"values": [
50,
40,
65,
80
]
}
]
}
:::
Notice that the model never "listens" to anything. It only compares numbers. It has no idea why you like a song; it just knows which songs are close to your settings. Real recommendation models use many more features, and learn them from millions of listeners, but the idea of measuring how close things are is the same.

## Brains

:::{anywidget} ./widgets/brain_slide.mjs
{
  "eyebrow": "SESSION 1 · BRAINS",
  "title": "How your brain works",
  "hint": "Click, or use the arrow keys",
  "steps": [
    {"question": "Your brain takes inputs and produces outputs", "caption": "Your senses send information in. Your thoughts, decisions and actions come out."},
    {"question": "It is made of neurons", "caption": "Each neuron is a cell that is connected to thousands of others."},
    {"question": "How a neuron passes on a signal", "caption": "When enough signals arrive, the neuron fires and sends a tiny electrical signal on to the next neurons."},
    {"question": "Learning changes the connections", "caption": "Connections that are used a lot become stronger. Others become weaker."},
    {"question": "Fast and very efficient", "caption": "All this happens in a fraction of a second, using about as much power as a dim light bulb."},
    {"question": "Your brain fills in the gaps", "caption": "It predicts what it expects to see, so you can read this sign even with letters missing."},
    {"question": "…but predictions can go wrong", "caption": "Most of the time predictions help. Sometimes they lead you astray, as you'll see next."}
  ],
  "text": {
    "brain_label": "Brain",
    "input_labels": ["Eyes", "Ears", "Touch"],
    "output_labels": ["Thoughts", "Decisions", "Actions"],
    "neuron_count_label": "neurons in your brain",
    "receives_label": "receives signals",
    "sends_label": "sends signals on",
    "meter_label": "input",
    "stronger_label": "used a lot: stronger",
    "weaker_label": "hardly used: weaker",
    "speed_label": "a fraction of a second",
    "watts_label": "about 20 watts",
    "gap_word": "NEW YORK",
    "gap_hidden": [1, 5],
    "prediction_label": "your brain predicts the missing letters",
    "teaser_question": "Which line is longer?"
  }
}
:::

Your brain is also a system that takes in inputs and produces outputs. Its inputs come from your senses, and its outputs are your thoughts, decisions and actions. It is made of around 86 billion cells called neurons, each connected to thousands of others. When a neuron receives enough input, it passes a tiny electrical signal on to the next ones. With experience, connections that are used a lot become stronger and others become weaker: that is what learning looks like inside your brain.

Your brain does all this in a fraction of a second, and on very little energy. It also doesn't just record what your senses send it. It constantly predicts what it expects, and uses those predictions to fill in gaps. Most of the time this makes you fast and accurate. Sometimes, as you'll see below, it leads you astray.

:::{admonition} Brain fact
:class: tip
Your brain runs on about 20 watts, about the same as a phone charger. That is still around a fifth of all the energy your body uses, even though your brain makes up only about 2% of your body weight [@raichle2002].
:::

## Brains & Machines
Brains and AI systems have a lot in common:

- Both take in inputs and produce outputs.
- Both are built from huge numbers of simple units, neurons or artificial "nodes", connected in networks.
- Both learn from experience by strengthening and weakening connections.
- Both make predictions about the world.

But they are also very different:

- You can learn what a giraffe is from one or two pictures. An AI model typically needs thousands of examples.
- Your brain runs on about 20 watts. Training a large AI model uses whole data centers.
- You can use what you know in completely new situations. AI models often struggle with anything that looks different from their training data.
- When they get things wrong, brains and machines make different kinds of mistakes.

We'll explore these differences through visual illusions: pictures that trick both humans and machines, but in different ways.
One picture, two answers.

Click through these famous pictures. Each one can be seen in two different ways.

:::{anywidget} ./widgets/ambiguous_figures_slide.mjs
{
  "eyebrow": "SESSION 1 · ILLUSIONS",
  "title": "One picture, two answers",
  "placeholder_tag": "PLACEHOLDER",
  "duck_question": "Duck or rabbit?",
  "duck_prompt": "What do you see first? Can you see the other one?",
  "duck_label_a": "duck's beak",
  "duck_label_b": "rabbit's ears",
  "duck_caption": "The same lines are a duck's beak or a rabbit's ears. Your brain picks one reading at a time.",
  "duck_image": "https://commons.wikimedia.org/wiki/Special:FilePath/Kaninchen_und_Ente.png",
  "vase_question": "A vase, or two faces?",
  "vase_prompt": "Look at the black shape. Now look at the white shapes on either side.",
  "vase_label_a": "vase",
  "vase_label_b": "two faces",
  "vase_caption": "Your brain decides what is the object and what is the background, and it can switch.",
  "vase_image": "https://commons.wikimedia.org/wiki/Special:FilePath/Cup_or_faces_paradox.svg",
  "lady_question": "A young woman, or an old woman?",
  "lady_prompt": "Some people see a young woman looking away. Others see an old woman looking down.",
  "lady_placeholder": "Add image: “My Wife and My Mother-in-Law”, W. E. Hill, 1915 (public domain).",
  "lady_caption": "The young woman's chin is the old woman's nose. The young woman's necklace is the old woman's mouth.",
  "lady_image": "https://commons.wikimedia.org/wiki/Special:FilePath/My_Wife_and_My_Mother-In-Law_(Hill).svg",
  "lady_label_a": "young woman",
  "lady_label_b": "old woman",
  "final_question": "What's going on?",
  "final_caption": "The pictures never change. What changes is how your brain reads them."
}
:::
---
## Classic illusions
Some illusions don't just change what you see: they make you get the answer wrong, even when you know the trick.
In the Müller-Lyer illusion, which line is longer?

:::{figure} images/muller_lyer.svg
:alt: Two horizontal lines of exactly the same length. The top line has arrowheads at its ends; the bottom line has fins pointing outwards.
:width: 80%

The Müller-Lyer illusion. Most people see the bottom line as longer.
:::
​
In the Ebbinghaus illusion, which red circle is bigger?

:::{figure} images/ebbinghaus.svg
:alt: Two red circles of exactly the same size. The left one is surrounded by large black circles; the right one by small black circles.
:width: 80%

The Ebbinghaus illusion. Most people see the red circle on the right as bigger.
:::

In both pictures, the two parts are exactly the same size. Even once you know that, your brain keeps seeing a difference, because it judges size by comparing things with what's around them.
AI models that can look at images tend to get these classic illusions "right". They have seen these famous pictures, and descriptions of them, many times in their training data, so they have learned the pattern and the answer that goes with it: the lines are the same length, and the circles are the same size.

## When the illusion changes
But what happens if we change the picture so that the two parts really are different?

:::{anywidget} ./widgets/illusion_change_slide.mjs
{
"eyebrow": "SESSION 1 · ILLUSIONS",
"title": "What happens when the illusion changes?",
"ai_label": "AI model",
"human_label": "You",
"wrong_label": "WRONG",
"right_label": "RIGHT",
"ml_question": "The classic version",
"ml_caption": "These two lines really are the same length. Both people and AI models know this one.",
"ml_changed_question": "Now we make the top line longer",
"ml_changed_caption": "The top line is now much longer than the bottom one.",
"ai_ml": "Both lines are exactly the same length. This is the Müller-Lyer illusion.",
"human_ml": "The top line is clearly longer now.",
"eb_question": "The classic version",
"eb_caption": "These two red circles really are the same size.",
"eb_changed_question": "Now we make the right circle bigger",
"eb_changed_caption": "The red circle on the right is now several times bigger.",
"ai_eb": "The two red circles are the same size. This is the Ebbinghaus illusion.",
"human_eb": "The one on the right is obviously way bigger!",
"summary_question": "Same picture, different kinds of mistake",
"summary_human": "Fooled by the classic illusion, but notices straight away when the picture actually changes.",
"summary_ai": "Recognises the familiar set-up and answers from what it learned, even when the picture says otherwise.",
"summary_caption": "The AI matched a pattern instead of checking what was actually in front of it.",
"source_note": "Example responses based on research testing AI models that can see images (2024–2025)."
}
:::
You would notice the change straight away. But in research published in 2024, many AI models shown altered versions of famous illusions still answered as if they were looking at the original [@ullman2024]. They recognized the familiar set-up and gave the answer they had learned, confidently, even when the difference was obvious.
This shows an over-dependence on pattern matching. The AI recognized what kind of picture it was looking at and answered from memory, instead of checking what was actually in front of it. Your brain uses expectations too, which is exactly why the classic illusions fool you. But it still pays attention to the real input, and it notices when something has changed.

## Adversarial Attacks
Another striking difference between how AI models and the human brain recognize what's in an image is captured in the concept of adversarial attacks. These attacks add a slight adjustment to the image values which is virtually imperceptible to humans. However, the addition of this almost-invisible change can cause the model to predict some extremely obvious errors. Let's take a look at a few of them now.

:::{anywidget} ./widgets/adversarial_pixels_slide.mjs
{
  "eyebrow": "SESSION 1 · ADVERSARIAL ATTACKS",
  "title": "How a computer sees a picture",
  "label_image": "What you see",
  "label_numbers": "What the computer sees",
  "human_label": "You",
  "ai_label": "AI model",
  "human_says": "It's exactly the same picture.",
  "ai_says": "Whoa! That's a gibbon!",
  "hint": "Click, or use the arrow keys",
  "steps": [
    {
      "question": "Here is a tiny picture of a panda",
      "caption": "It is only 10 pixels wide and 10 pixels tall."
    },
    {
      "question": "To a computer, a picture is a grid of numbers",
      "caption": "Each pixel is one number, from 0 (black) to 255 (white)."
    },
    {
      "question": "Now add a tiny adjustment to every pixel",
      "caption": "Each adjustment is small: somewhere between −3 and +3."
    },
    {
      "question": "The numbers change, but the picture doesn't seem to",
      "caption": "The numbers outlined in orange have changed. The picture on the left has changed by exactly the same amounts."
    },
    {
      "question": "Same picture?",
      "caption": "Real attacks choose every tiny change on purpose, to push the model towards one particular wrong answer."
    }
  ],
  "pixel_rows": [
    ".BB....BB.",
    "BBWWWWWWBB",
    ".WWWWWWWW.",
    "WWBBWWBBWW",
    "WBBWWWWBBW",
    "WWBWWWWBWW",
    "WWWWBBWWWW",
    ".WWWWWWWW.",
    "..WWBBWW..",
    "...WWWW..."
  ]
}
:::

Now let's look at some of the most famous examples from research [@goodfellow2015; @nguyen2015; @brown2017; @athalye2018; @eykholt2018]. Each one fooled a well-trained image model, often with very high confidence.

:::{anywidget} ./widgets/adversarial_examples_slide.mjs
{
  "eyebrow": "SESSION 1 · ADVERSARIAL ATTACKS",
  "title": "Famous adversarial attacks",
  "hint": "Click, or use the arrow keys",
  "text": {
    "ai_says": "AI:",
    "confident": "confident",
    "person_sees": "A person still sees:",
    "summary_question": "So what is an adversarial attack?",
    "summary_term": "adversarial attack",
    "summary_definition": "An adversarial attack is a small, deliberate change to an input that makes an AI model give the wrong answer.",
    "summary_points": [
      "The change is tiny, or looks harmless, to a person.",
      "It is not random: it is carefully designed to fool the model.",
      "The model is often more confident in its wrong answer than it was in the right one."
    ]
  },
  "examples": [
    {
      "question": "What does the AI see?",
      "before_drawing": "panda",
      "before_image": "",
      "before_label": "panda",
      "before_conf": "57.7%",
      "caption": "The model is fairly sure this is a panda.",
      "question_after": "Add a tiny, carefully chosen change",
      "change_label": "tiny change (made visible)",
      "change_kind": "noise",
      "after_image": "",
      "after_label": "gibbon",
      "after_conf": "99.3%",
      "human_sees": "a panda",
      "caption_after": "The change is too small for people to see, but now the model is almost certain it is a gibbon.",
      "source": "Goodfellow, Shlens & Szegedy (2015)"
    },
    {
      "question": "What do you see?",
      "before_drawing": "static",
      "before_image": "",
      "before_label": "",
      "before_conf": "",
      "caption": "Just static, like an old TV with no signal.",
      "question_after": "What does the AI see?",
      "change_label": "",
      "change_kind": "none",
      "after_image": "",
      "after_label": "lion",
      "after_conf": "near 100%",
      "human_sees": "static",
      "caption_after": "Patterns like this were generated specially to fool the model.",
      "source": "Nguyen, Yosinski & Clune (2015)"
    },
    {
      "question": "What does the AI see?",
      "before_drawing": "banana",
      "before_image": "",
      "before_label": "banana",
      "before_conf": "97%",
      "caption": "A photo of a banana on a table.",
      "question_after": "Put a small sticker next to it",
      "change_label": "a printed sticker",
      "change_kind": "sticker",
      "after_image": "",
      "after_label": "toaster",
      "after_conf": "99%",
      "human_sees": "a banana and a sticker",
      "caption_after": "This sticker is easy to see, but nobody would mistake the banana for a toaster.",
      "source": "Brown et al. (2017)"
    },
    {
      "question": "What does the AI see?",
      "before_drawing": "turtle",
      "before_image": "",
      "before_label": "turtle",
      "before_conf": "",
      "caption": "A 3D-printed model turtle.",
      "question_after": "Change the pattern on its shell slightly",
      "change_label": "a slightly different shell pattern",
      "change_kind": "texture",
      "after_image": "",
      "after_label": "rifle",
      "after_conf": "",
      "human_sees": "a turtle",
      "caption_after": "Photographed from almost any angle, the model said the new turtle was a rifle.",
      "source": "Athalye et al. (2018)"
    },
    {
      "question": "What does the AI see?",
      "before_drawing": "stop",
      "before_image": "",
      "before_label": "stop sign",
      "before_conf": "",
      "caption": "A real stop sign, photographed from different distances and angles.",
      "question_after": "Add four black and white stickers",
      "change_label": "stickers that look like graffiti",
      "change_kind": "stickers",
      "after_image": "",
      "after_label": "speed limit 45",
      "after_conf": "",
      "human_sees": "a stop sign",
      "caption_after": "In the lab tests, the model read the sign as “Speed Limit 45” in every photo.",
      "source": "Eykholt et al. (2018)"
    }
  ]
}
:::
---
### What does this show?

These examples show how **brittle** AI models can be. A model can be right almost all of the time on ordinary pictures, and still be thrown completely off by a change so small or so odd that no person would be fooled. Because the model relies on patterns in the numbers rather than understanding what an object is, someone who knows how the model works can find exactly which tiny details to change. For systems that make real decisions, like cars, that makes them less reliable than they first appear.

#### Tricking a Tesla with tape

In 2020, security researchers at McAfee put a single strip of black electrical tape, about 5 cm (2 inches) long, on a 35 mph speed limit sign. The tape slightly extended the middle of the "3". People still read the sign as 35, but the camera system in two 2016 Tesla cars read it as **85 mph**, and with the cruise control feature switched on, the car started speeding up towards 85 [@oneill2020].

:::{figure} images/tesla_tape_sign.svg
:alt: A speed limit sign reading 35, with a small strip of black tape extending the middle of the 3. An arrow labelled "car camera" points to a dashboard display reading 85.
:width: 80%

An illustration of the McAfee test. A small piece of tape was enough for the car's camera to read 35 as 85.
:::

These examples tell us a lot about the differences between how AI models and brains process information differently. On the surface level, because AI performs so well in cases we're used to seeing, it's easy to believe that AI models work on the same principles as our brains. However, we now know that is not the case. Part of what this course explores is how we can learn from neuroscience to explore how we might be able to make better, safer and more human-aligned AI systems.

## Moravec's Paradox

By now you might have noticed something strange. AI models can write essays, make pictures and beat the best chess players in the world, yet a strip of tape can fool them. In 1988, the roboticist Hans Moravec pointed out a related puzzle: it is fairly easy to get computers to perform like an adult on intelligence tests or board games, but very hard to give them the seeing and moving skills of a one-year-old [@moravec1988]. This is now known as **Moravec's paradox**.

:::{anywidget} ./widgets/moravec_slide.mjs
{
  "eyebrow": "SESSION 1 · MORAVEC'S PARADOX",
  "title": "Moravec's paradox",
  "hint": "Click, or use the arrow keys",
  "row_hard": "Takes people years of practice",
  "row_easy": "Most children can learn these",
  "tasks": [
    {
      "row": "hard",
      "icon": "essay",
      "title": "Write an essay",
      "human": "years of school",
      "ai": "AI: easy"
    },
    {
      "row": "hard",
      "icon": "art",
      "title": "Make a picture",
      "human": "years of practice",
      "ai": "AI: easy"
    },
    {
      "row": "hard",
      "icon": "chess",
      "title": "Beat a chess champion",
      "human": "a lifetime of study",
      "ai": "AI: since 1997"
    },
    {
      "row": "hard",
      "icon": "maths",
      "title": "Solve Olympiad maths",
      "human": "only the best students",
      "ai": "AI: yes"
    },
    {
      "row": "easy",
      "icon": "laundry",
      "title": "Fold the laundry",
      "human": "most kids can learn",
      "ai": "AI: struggles"
    },
    {
      "row": "easy",
      "icon": "dishes",
      "title": "Load a dishwasher",
      "human": "most kids can learn",
      "ai": "AI: struggles"
    },
    {
      "row": "easy",
      "icon": "walk",
      "title": "Walk over rocky ground",
      "human": "toddlers learn this",
      "ai": "AI: struggles"
    },
    {
      "row": "easy",
      "icon": "shoelace",
      "title": "Tie your shoelaces",
      "human": "around age 5 or 6",
      "ai": "AI: struggles"
    }
  ],
  "steps": [
    {
      "question": "Which of these tasks is hardest for AI?",
      "caption": "Make a guess before you click."
    },
    {
      "question": "Tasks that take people years to master",
      "caption": "Today's AI systems can do all of these, often in seconds."
    },
    {
      "question": "Tasks that most children can learn",
      "caption": "Robots are improving quickly, but these are still far harder for them than for a child."
    },
    {
      "question": "Moravec's paradox",
      "caption": "This surprised AI researchers, and it is still largely true today."
    },
    {
      "question": "Why would that be?",
      "caption": "Skills that feel effortless to us are the ones evolution has had the longest to perfect."
    }
  ],
  "rule_a_heading": "Hard for people…",
  "rule_a": "Abstract thinking, like logic, maths and chess, takes people years to learn, but is often easy for computers.",
  "rule_b_heading": "…easy for people",
  "rule_b": "Seeing, moving and handling objects feel effortless to us, but are some of the hardest things to build into a machine.",
  "rule_who": "Hans Moravec, roboticist, 1988",
  "timeline_label": "Animals evolving to see, move and grab things",
  "timeline_start": "hundreds of millions of years ago",
  "timeline_end": "today",
  "timeline_body": "Our brains have inherited this long history of perception and movement. We do it all without thinking.",
  "timeline_zoom": "Abstract thought is a new trick: perhaps less than 100,000 years old. At this scale it is the thin red line at the very end."
}
:::
---
### What does this tell us about brains and machines?

Moravec's paradox is another clue that brains and machines solve problems in very different ways. The things we find hard, like long division or chess, feel hard because they are new: our brains did not evolve to do them, so we work through them slowly and consciously. The things we find easy, like spotting a friend across a crowded subway platform or catching a ball, rely on brain systems that evolution has refined over hundreds of millions of years. They work so smoothly that we don't even notice them.

AI has come at the problem from the opposite direction. Computers were built to follow rules and crunch numbers, and modern AI learns from huge amounts of text and images, but it has far less experience of the messy, physical world. This is one reason NeuroAI researchers look to the brain: understanding how brains handle seeing and moving so efficiently could help us build machines that do the same.

:::{note} Go deeper: Moravec's paradox, then and now
:class: dropdown
**Who is Moravec?** Hans Moravec is a robotics researcher who spent most of his career at Carnegie Mellon University. His own work was on robots that could see and find their way around ordinary rooms, which is exactly where the paradox showed up.

**Then.** In 1997, IBM's Deep Blue computer beat the world chess champion, Garry Kasparov. At the same time, the best robots still struggled to cross a cluttered room or pick up an object they had not seen before.

**Now.** Robots are improving quickly. Since 2024, research labs have shown robots folding laundry and clearing tables, but they are still slower and less reliable than a person, and often only work well in settings like the ones they were trained in.

**Why it matters.** If we understood how the brain makes seeing and moving feel so effortless, while using so little energy, we might be able to build machines that handle the physical world as well as a child does.
:::

## Why Ethics Matters in NeuroAI

AI systems already help make decisions that affect people's lives, such as who gets a loan, which job applications are shortlisted, or how risky someone in the justice system is judged to be. In 2016, an investigation of COMPAS, a tool used in US courts to predict whether a person would commit another crime, found that it wrongly labeled Black defendants as high risk nearly twice as often as white defendants [@angwin2016].

Before we trust a system to make important decisions, we need to be confident that it will behave fairly and safely, including in situations it has never seen before, like a speed limit sign with tape on it. But for many modern AI systems, even the people who build them cannot fully explain how a particular answer was reached. Understanding what is going on inside these systems is a very hard scientific problem, and it is exactly the kind of problem NeuroAI works on.

That is why ethics is a fundamental part of NeuroAI, not something to think about after a system is already in use. Unfortunately, in the history of AI it has often been the other way around. We will come back to these questions throughout the course.

:::{note} Go deeper: COMPAS and the EU AI Act
:class: dropdown
**The COMPAS investigation.** In 2016, journalists at ProPublica studied COMPAS risk scores. Among people who did *not* go on to commit another crime, Black defendants were nearly twice as likely as white defendants to have been labeled high risk [@angwin2016]. The company that made COMPAS disputed the analysis, but because it did not publish how its scores were calculated, nobody outside the company could check what was causing the difference.

**The EU AI Act.** Laws are starting to respond to problems like this. The European Union's AI Act requires high-risk AI systems to be understandable enough for people to interpret their outputs, and to be overseen by humans [@euaiact2024].
:::

## Discussion Question - Revisited
Knowing what you know now, would you still feel the same level of comfort in a self-driving car? Think back to the score you gave earlier and consider whether you feel any differently now.

:::{anywidget} ./widgets/car_revisit_slide.mjs
{
  "eyebrow": "SESSION 1 · DISCUSSION REVISITED",
  "question": "Knowing what you know now, how comfortable would you feel?",
  "label_sensors": "sensors",
  "label_no_driver": "no driver!",
  "label_tape": "one strip of tape",
  "label_display": "SPEED LIMIT",
  "label_reads": "the car reads: 85",
  "hint": "Has your answer changed? Hover over a face, or click one to choose",
  "face_labels": [
    "Terrified",
    "Very scared",
    "Scared",
    "Nervous",
    "Uneasy",
    "Okay",
    "Calm",
    "Relaxed",
    "Very relaxed",
    "Totally at ease"
  ]
}
:::

**Discuss:** Has your rating changed since the start of the session? Why, or why not? What would a self-driving car company need to show you before you felt comfortable getting in?

## Summary of today

:::::{div}
:class: summary-tabs
::::{tab-set}
:::{tab-item} 🧠 Brains
- Your brain takes in inputs from your senses and produces outputs: your thoughts, decisions and actions.
- It is made of around 86 billion neurons. Connections that are used a lot become stronger, which is how it learns from experience.
- It doesn't just record the world. It predicts what to expect and fills in the gaps, which makes it fast, but is also why classic illusions fool you.
- Seeing and moving feel effortless because evolution has been refining them for hundreds of millions of years.
:::
:::{tab-item} 🤖 Machines
- A **model** turns inputs into outputs using a simplified version of the real world. In AI, models are learned from examples instead of written out by hand.
- A recommendation model compares numbers, called features. It never "listens" to a song; it just finds the songs whose numbers are closest to yours.
- AI models rely heavily on pattern matching. They answered altered illusions from memory, and **adversarial attacks**, tiny deliberate changes, can fool them with high confidence.
- Abstract tasks like chess are easy for AI, while everyday physical tasks like folding laundry are still hard. This is **Moravec's paradox**.
:::
:::{tab-item} 🧠🤖 Brains & Machines
- Both take in inputs, produce outputs, learn from experience and make predictions about the world.
- They make different kinds of mistakes. Brains fall for classic illusions; AI models can be fooled by changes no person would notice.
- We often can't see how an AI system reached its answer, so trusting it with important decisions, such as risk scores in court or driving a car, raises ethical questions.
- NeuroAI uses what we know about brains to help build AI systems that are better, safer and more human-aligned.
:::
::::
:::::

---

## What's next?

In the next session, **From Neurons to Networks**, we will look at how brains and AI systems store and represent information, and how that shapes what they can recognise, remember and understand. You will see how a network can fill in a complete picture from only part of it. We will also look at what happens when the information a system learns from is incomplete or unbalanced, and why that matters for building AI that is fair and reliable.

---
---

