---
title: "Teacher Version (Slides)"
---

# Teacher Version (Slides)

This is a presenter version of Session 1 for a 45-minute lesson. It follows the same order as the student version, with fewer words on screen and more room for discussion.

**How to use it:** click the slides, or use the arrow keys, to move forward and back. Press the full-screen button (or **F**) to present full-screen, and **Esc** to leave full-screen. Press **N** to show or hide the speaker notes, which include a script you can follow or adapt. The timing guide under the slides shows roughly where you should be in the lesson.

**Slides with steps:** some slides have small dots in their bottom-right corner, one for each step. **Next** and the arrow keys go through every step before moving on to the next slide, so nothing gets skipped.

:::{anywidget} ./widgets/session_slides.mjs
{
  "deck_title": "Session 1: Brains and Machines",
  "next_label": "Next",
  "back_label": "Back",
  "slide_label": "Slide {n} of {total}",
  "notes_label": "Notes",
  "fullscreen_label": "Full screen",
  "exit_fullscreen_label": "Exit full screen",
  "start_label": "Start clock",
  "pause_label": "Pause clock",
  "reset_clock_label": "Reset clock",
  "target_label": "Aim to be here by about {target}.",
  "elapsed_label": "Time so far: {elapsed}",
  "behind_label": "Running behind: consider shortening the next discussion.",
  "ahead_label": "Ahead of time: there's room for more questions.",
  "discuss_heading": "Discuss",
  "open_activity_label": "Open this activity on the Session 1 page",
  "sections": [
    {
      "id": "welcome",
      "name": "Welcome and goals",
      "start": "0:00",
      "minutes": 3
    },
    {
      "id": "model",
      "name": "What is a model?",
      "start": "0:03",
      "minutes": 6
    },
    {
      "id": "recommenders",
      "name": "Recommenders and the car question",
      "start": "0:09",
      "minutes": 8
    },
    {
      "id": "brains",
      "name": "Brains",
      "start": "0:17",
      "minutes": 5
    },
    {
      "id": "illusions",
      "name": "Brains, machines and illusions",
      "start": "0:22",
      "minutes": 6
    },
    {
      "id": "adversarial",
      "name": "Adversarial attacks",
      "start": "0:28",
      "minutes": 5
    },
    {
      "id": "moravec",
      "name": "Moravec's paradox",
      "start": "0:33",
      "minutes": 3
    },
    {
      "id": "ethics",
      "name": "Ethics and the car question revisited",
      "start": "0:36",
      "minutes": 5
    },
    {
      "id": "summary",
      "name": "Summary and what's next",
      "start": "0:41",
      "minutes": 2
    },
    {
      "id": "questions",
      "name": "Questions (spare time)",
      "start": "0:43",
      "minutes": 2
    }
  ],
  "slides": [
    {
      "section": "welcome",
      "target": "0:00",
      "layout": "widget",
      "widget": "title_slide.mjs",
      "data": {
        "course_title": "NeuroAI for High School",
        "course_highlight": "NeuroAI",
        "session_label": "SESSION 1",
        "session_title": "Brains and Machines",
        "session_highlights": [
          "Brains",
          "Machines"
        ],
        "goals_heading": "Learning Goals",
        "goals": [
          "Explain what a model is, using apps you already know.",
          "Describe the brain as a system that takes in information and acts on it.",
          "Compare how brains and machines learn, and when each should be trusted."
        ]
      },
      "notes": "**Say:** Welcome to NeuroAI for High School. Over the coming sessions, we'll explore how brains and machines take in information, learn from it and make decisions, and what each can learn from the other. Here are our three goals for today.\n\n**Do:** Click through the title to the learning goals and read them aloud."
    },
    {
      "section": "welcome",
      "target": "0:02",
      "layout": "points",
      "heading": "Today's plan",
      "points": [
        "Machines: what does it mean for an app to have a \"model\" of you?",
        "Brains: a system that takes in information and acts on it",
        "Side by side: where they're alike, where they differ",
        "Why that matters for building better, safer AI"
      ],
      "art": "recap",
      "notes": "**Say:** We'll start with machines: what it means for an app like Spotify or TikTok to have a model of you. Then we'll turn to the brain. Finally, we'll put the two side by side to see where they are alike, where they differ, and why that matters for building better and safer AI.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "model",
      "target": "0:03",
      "layout": "title",
      "heading": "Machines",
      "subheading": "What is a model?",
      "notes": "**Say:** First, machines. When we talk about AI, the part we really care about is the model, so let's start there.\n\n**Do:** Move straight on."
    },
    {
      "section": "model",
      "target": "0:03",
      "layout": "points",
      "heading": "What is a model?",
      "highlight": [
        "model"
      ],
      "points": [
        "A simplified version of something in the real world",
        "It takes something in: an input",
        "It gives something back: an output",
        "It helps us make predictions"
      ],
      "art": "io",
      "notes": "**Say:** A model is a simplified version of something in the real world that helps us make predictions. It takes something in, an input, and gives something back, an output.\n\n**Do:** Click to reveal each point. Point to the input and output arrows on the drawing."
    },
    {
      "section": "model",
      "target": "0:04",
      "layout": "image",
      "heading": "You already use models",
      "image": "images/everyday_models.svg",
      "alt": "Three everyday models. A weather app takes in today's temperature, wind speed and cloud cover, and outputs tomorrow's forecast. A map app takes in where you are and where you're going, and outputs the fastest route. A phone keyboard takes in the words typed so far, \"See you at the…\", and outputs a guess at the next word, \"station\".",
      "caption": "Every model takes in inputs and produces an output.",
      "notes": "**Say:** You already use models all the time, even if you don't call them that. A weather app takes in today's temperature, wind and cloud cover, and outputs tomorrow's forecast. A map app takes in where you are and where you're going, and outputs the fastest route. Your phone's keyboard takes in what you've typed so far, and guesses the next word.\n\n**Do:** Ask: \"What's one model you've used today? What were its inputs and outputs?\" Take one or two answers."
    },
    {
      "section": "model",
      "target": "0:06",
      "layout": "widget",
      "widget": "central_park_slide.mjs",
      "data": {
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
      },
      "notes": "**Say:** A model doesn't need to copy every detail of the real world. On the New York subway map, Central Park looks almost like a square. In real life it's a long, skinny rectangle: about 2.5 miles long, but only three avenue blocks wide. That's on purpose. The map gives up accurate shapes so it can be really good at one job: showing you which train to take. Every model makes trade-offs like this.\n\n**Do:** Click through. Ask: \"What else does the subway map leave out, and why is that fine?\""
    },
    {
      "section": "model",
      "target": "0:08",
      "layout": "points",
      "heading": "Models in AI",
      "highlight": [
        "learned from examples"
      ],
      "points": [
        "A rule that turns inputs into outputs",
        "Learned from examples, not written out by hand",
        "More examples usually means better predictions",
        "LLMs are Large Language Models: models of language"
      ],
      "art": "io",
      "notes": "**Say:** In AI, a model is a rule that turns inputs into outputs, and it is learned from examples instead of being written out by hand. If you show it enough examples, it gets better at predicting the output. LLMs, like the chatbots you may have used, are Large Language Models: models of how language works.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "recommenders",
      "target": "0:09",
      "layout": "widget",
      "widget": "music_slide.mjs",
      "data": {
        "eyebrow": "SESSION 1 · QUICK POLL",
        "question": "Who knows your music taste better, your best friend or Spotify?",
        "question_highlights": [
          "your best friend",
          "Spotify"
        ],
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
      },
      "notes": "**Say:** Let's look at a model you might use every day. Who knows your music taste better: your best friend, or Spotify? Your best friend knows you from years of conversations and shared moments. Spotify's model knows you from data: what you've played, what you've skipped and what people with similar habits enjoy. Both are making predictions about you, just in very different ways.\n\n**Do:** Take a quick show of hands for each answer before clicking on to how Spotify chooses."
    },
    {
      "section": "recommenders",
      "target": "0:11",
      "layout": "points",
      "heading": "Image and video models",
      "points": [
        "Take in images or video",
        "Used in self-driving cars",
        "Inputs: cameras and sensors. Outputs: brake, turn, wait",
        "A wrong output could put people in danger"
      ],
      "art": "car",
      "notes": "**Say:** So far, we've met language models and recommendation models. Another very important type takes in images or video. A self-driving car is a much bigger model. Its inputs are a constant stream from cameras and other sensors, and its outputs are decisions: when to brake, when to turn and when to wait. Unlike a song recommendation, a wrong output here could put people in danger.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "recommenders",
      "target": "0:12",
      "layout": "widget",
      "widget": "car_slide.mjs",
      "data": {
        "eyebrow": "SESSION 1 · DISCUSSION",
        "question": "How comfortable would you feel as a passenger in a self-driving car?",
        "label_sensors": "sensors",
        "label_no_driver": "no driver!",
        "hint": "Hover over a face, or click one to choose",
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
      },
      "notes": "**Say:** How comfortable would you feel as a passenger in a self-driving car? Think about it on your own first. What would make you feel more comfortable, or less?\n\n**Do:** Give 30 seconds to think alone, then 1 to 2 minutes to share with a partner. Take two or three answers. Ask everyone to remember the face they chose: we'll come back to this question at the end."
    },
    {
      "section": "recommenders",
      "target": "0:14",
      "layout": "points",
      "heading": "Be the recommendation model",
      "points": [
        "Each song is described by a few numbers: features",
        "Tempo, mood, energy and danceability",
        "Your mood can be described the same way",
        "The model finds the songs closest to yours"
      ],
      "art": "features",
      "notes": "**Say:** Spotify's real model is far more complicated, but you can try the basic idea yourself. Each song can be described by a few numbers, called features: how fast it is, how happy or sad it sounds, how much energy it has and how danceable it is. Your mood can be described with the same four numbers. The model's job is to find the songs whose numbers are closest to yours.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "recommenders",
      "target": "0:15",
      "layout": "widget",
      "widget": "recommender_slide.mjs",
      "data": {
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
      },
      "notes": "**Say:** Let's be the model. Tell me what you're in the mood for, and we'll set the sliders.\n\n**Do:** Have the class call out settings for each slider while you, or one student, move them. Watch the ranking change. Try one very different mood."
    },
    {
      "section": "recommenders",
      "target": "0:16",
      "layout": "points",
      "heading": "The model never listens",
      "points": [
        "It only compares numbers",
        "It has no idea why you like a song",
        "Real models use many more features",
        "They learn them from millions of listeners"
      ],
      "art": "features",
      "notes": "**Say:** Notice that the model never listens to anything. It only compares numbers. It has no idea why you like a song; it just knows which songs are close to your settings. Real recommendation models use many more features, and learn them from millions of listeners, but the idea of measuring how close things are is the same.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "brains",
      "target": "0:17",
      "layout": "title",
      "heading": "Brains",
      "subheading": "A system that takes in information and acts on it",
      "notes": "**Say:** Now let's turn to the most powerful information-processing system we know of: your brain.\n\n**Do:** Move straight on."
    },
    {
      "section": "brains",
      "target": "0:17",
      "layout": "widget",
      "widget": "brain_slide.mjs",
      "data": {
        "eyebrow": "SESSION 1 · BRAINS",
        "title": "How your brain works",
        "hint": "Click, or use the arrow keys",
        "steps": [
          {
            "question": "Your brain takes inputs and produces outputs",
            "caption": "Your senses send information in. Your thoughts, decisions and actions come out."
          },
          {
            "question": "It is made of neurons",
            "caption": "Each neuron is a cell that is connected to thousands of others."
          },
          {
            "question": "How a neuron passes on a signal",
            "caption": "When enough signals arrive, the neuron fires and sends a tiny electrical signal on to the next neurons."
          },
          {
            "question": "Learning changes the connections",
            "caption": "Connections that are used a lot become stronger. Others become weaker."
          },
          {
            "question": "Fast and very efficient",
            "caption": "All this happens in a fraction of a second, using about as much power as a dim light bulb."
          },
          {
            "question": "Your brain fills in the gaps",
            "caption": "It predicts what it expects to see, so you can read this sign even with letters missing."
          },
          {
            "question": "…but predictions can go wrong",
            "caption": "Most of the time predictions help. Sometimes they lead you astray, as you'll see next."
          }
        ],
        "text": {
          "brain_label": "Brain",
          "input_labels": [
            "Eyes",
            "Ears",
            "Touch"
          ],
          "output_labels": [
            "Thoughts",
            "Decisions",
            "Actions"
          ],
          "neuron_count_label": "neurons in your brain",
          "receives_label": "receives signals",
          "sends_label": "sends signals on",
          "meter_label": "input",
          "stronger_label": "used a lot: stronger",
          "weaker_label": "hardly used: weaker",
          "speed_label": "a fraction of a second",
          "watts_label": "about 20 watts",
          "gap_word": "NEW YORK",
          "gap_hidden": [
            1,
            5
          ],
          "prediction_label": "your brain predicts the missing letters",
          "teaser_question": "Which line is longer?"
        }
      },
      "notes": "**Say:** Your brain is also a system that takes in inputs and produces outputs. Its inputs come from your senses, and its outputs are your thoughts, decisions and actions. It is made of around 86 billion cells called neurons, each connected to thousands of others. When a neuron receives enough input, it passes a tiny electrical signal on to the next ones. With experience, connections that are used a lot become stronger and others become weaker: that is what learning looks like inside your brain.\n\n**Do:** Click through all seven steps, reading each heading. On the missing-letters step, ask the class to read the sign aloud."
    },
    {
      "section": "brains",
      "target": "0:20",
      "layout": "points",
      "heading": "Your brain",
      "points": [
        "Around 86 billion neurons, each connected to thousands",
        "Used connections get stronger: that's learning",
        "Runs on about 20 watts, like a phone charger",
        "Predicts what it expects and fills in gaps"
      ],
      "art": "brain",
      "notes": "**Say:** Your brain does all this in a fraction of a second, and on very little energy: about 20 watts, the same as a phone charger. That is still around a fifth of all the energy your body uses, even though your brain is only about 2% of your body weight. It also doesn't just record what your senses send it. It constantly predicts what it expects, and uses those predictions to fill in gaps. Most of the time that makes you fast and accurate. Sometimes, as we'll see, it leads you astray.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "illusions",
      "target": "0:22",
      "layout": "points",
      "heading": "Brains and machines: alike",
      "points": [
        "Both take in inputs and produce outputs",
        "Both are networks of huge numbers of simple units",
        "Both learn by strengthening and weakening connections",
        "Both make predictions about the world"
      ],
      "art": "compare",
      "notes": "**Say:** Brains and AI systems have a lot in common. Both take in inputs and produce outputs. Both are built from huge numbers of simple units, neurons or artificial nodes, connected in networks. Both learn from experience by strengthening and weakening connections. And both make predictions about the world.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "illusions",
      "target": "0:23",
      "layout": "points",
      "heading": "…and very different",
      "points": [
        "You can learn a giraffe from one or two pictures",
        "Your brain: about 20 watts. Training big AI: whole data centers",
        "You can use what you know in new situations",
        "They make different kinds of mistakes"
      ],
      "art": "compare",
      "notes": "**Say:** But they are also very different. You can learn what a giraffe is from one or two pictures; an AI model typically needs thousands of examples. Your brain runs on about 20 watts; training a large AI model uses whole data centers. You can use what you know in completely new situations; AI models often struggle with anything that looks different from their training data. And when they get things wrong, they make different kinds of mistakes. Let's explore that with illusions.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "illusions",
      "target": "0:24",
      "layout": "widget",
      "widget": "ambiguous_figures_slide.mjs",
      "data": {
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
      },
      "notes": "**Say:** One picture, two answers. Each of these famous pictures can be seen in two different ways. The pictures never change. What changes is how your brain reads them.\n\n**Do:** For each picture, ask for a show of hands: who saw which one first? Help anyone who can't see the second reading."
    },
    {
      "section": "illusions",
      "target": "0:25",
      "layout": "image",
      "heading": "Which line is longer?",
      "image": "images/muller_lyer.svg",
      "alt": "Two horizontal lines of exactly the same length. The top line has arrowheads at its ends; the bottom line has fins pointing outwards.",
      "caption": "The Müller-Lyer illusion.",
      "notes": "**Say:** Some illusions don't just change what you see: they make you get the answer wrong, even when you know the trick. Which line is longer?\n\n**Do:** Take a show of hands before revealing that the two lines are exactly the same length."
    },
    {
      "section": "illusions",
      "target": "0:26",
      "layout": "image",
      "heading": "Which red circle is bigger?",
      "image": "images/ebbinghaus.svg",
      "alt": "Two red circles of exactly the same size. The left one is surrounded by large black circles; the right one by small black circles.",
      "caption": "The Ebbinghaus illusion.",
      "notes": "**Say:** Which red circle is bigger? In both pictures, the two parts are exactly the same size. Even once you know that, your brain keeps seeing a difference, because it judges size by comparing things with what's around them. AI models that can look at images tend to get these classic illusions right. They have seen these famous pictures many times in their training data, so they've learned the answer that goes with them.\n\n**Do:** Take a show of hands, then reveal the answer."
    },
    {
      "section": "illusions",
      "target": "0:26",
      "layout": "widget",
      "widget": "illusion_change_slide.mjs",
      "data": {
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
        "summary_ai": "Recognizes the familiar set-up and answers from what it learned, even when the picture says otherwise.",
        "summary_caption": "The AI matched a pattern instead of checking what was actually in front of it.",
        "source_note": "Example responses based on research testing AI models that can see images (2024–2025)."
      },
      "notes": "**Say:** But what happens if we change the picture so that the two parts really are different? You would notice straight away. But in research published in 2024, many AI models shown altered versions of famous illusions still answered as if they were looking at the original. They gave the answer they had learned, confidently, even when the difference was obvious.\n\n**Do:** Click through. Pause on the changed pictures and ask the class to answer before revealing what the AI said."
    },
    {
      "section": "illusions",
      "target": "0:27",
      "layout": "points",
      "heading": "Pattern matching",
      "highlight": [
        "pattern matching"
      ],
      "points": [
        "The AI recognized the familiar set-up",
        "It answered from memory",
        "It didn't check what was really in front of it",
        "Your brain uses expectations too, but notices changes"
      ],
      "art": "pattern",
      "notes": "**Say:** This shows an over-dependence on pattern matching. The AI recognized what kind of picture it was looking at and answered from memory, instead of checking what was actually in front of it. Your brain uses expectations too, which is exactly why the classic illusions fool you. But it still pays attention to the real input, and it notices when something has changed.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "adversarial",
      "target": "0:28",
      "layout": "widget",
      "widget": "adversarial_pixels_slide.mjs",
      "data": {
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
      },
      "notes": "**Say:** Another striking difference shows up in adversarial attacks. To a computer, a picture is a grid of numbers. An attack adds a tiny adjustment to those numbers, so small that people can't see it, but it can make the model give an extremely obvious wrong answer.\n\n**Do:** Click through the five steps. On the last one, ask: \"Is it the same picture?\""
    },
    {
      "section": "adversarial",
      "target": "0:30",
      "layout": "widget",
      "widget": "adversarial_examples_slide.mjs",
      "data": {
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
      },
      "notes": "**Say:** Here are some of the most famous examples from research. Each one fooled a well-trained image model, often with very high confidence. An adversarial attack is a small, deliberate change to an input that makes an AI model give the wrong answer.\n\n**Do:** For each example, ask the class what they see before revealing what the AI said."
    },
    {
      "section": "adversarial",
      "target": "0:31",
      "layout": "points",
      "heading": "Brittle",
      "highlight": [
        "Brittle"
      ],
      "points": [
        "Right almost all the time on ordinary pictures",
        "Thrown off by changes no person would fall for",
        "Relies on patterns in numbers, not understanding",
        "Less reliable than it first appears"
      ],
      "art": "pattern",
      "notes": "**Say:** These examples show how brittle AI models can be. A model can be right almost all of the time on ordinary pictures, and still be thrown completely off by a change so small or so odd that no person would be fooled. Because it relies on patterns in the numbers rather than understanding what an object is, someone who knows how the model works can find exactly which tiny details to change. For systems that make real decisions, like cars, that makes them less reliable than they first appear.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "adversarial",
      "target": "0:32",
      "layout": "image",
      "heading": "Tricking a Tesla with tape",
      "image": "images/tesla_tape_sign.svg",
      "alt": "A speed limit sign reading 35, with a small strip of black tape extending the middle of the 3. An arrow labeled \"car camera\" points to a dashboard display reading 85.",
      "caption": "A small piece of tape was enough for the car's camera to read 35 as 85.",
      "notes": "**Say:** In 2020, security researchers at McAfee put one strip of black electrical tape, about 2 inches long, on a 35 mph speed limit sign. People still read it as 35. But the camera system in two 2016 Tesla cars read it as 85 mph, and with cruise control switched on, the car started speeding up. Because AI does so well in the cases we're used to, it's easy to believe it works like our brains. This shows it doesn't.\n\n**Do:** Let the picture sink in. Ask: \"Who would notice the tape? Who would be fooled?\""
    },
    {
      "section": "moravec",
      "target": "0:33",
      "layout": "widget",
      "widget": "moravec_slide.mjs",
      "data": {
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
            "title": "Solve Olympiad math",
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
      },
      "notes": "**Say:** AI models can write essays, make pictures and beat the best chess players in the world, yet a strip of tape can fool them. In 1988, the roboticist Hans Moravec pointed out a related puzzle: it's fairly easy to get computers to do well on intelligence tests or board games, but very hard to give them the seeing and moving skills of a one-year-old. This is now called Moravec's paradox.\n\n**Do:** On the first step, ask everyone to guess which task is hardest for AI before you click."
    },
    {
      "section": "moravec",
      "target": "0:35",
      "layout": "points",
      "heading": "Why would that be?",
      "points": [
        "Chess and long division are new skills for brains",
        "Seeing and moving: refined over hundreds of millions of years",
        "AI learns from text and images, not the physical world",
        "Understanding brains could help build better machines"
      ],
      "art": "compare",
      "notes": "**Say:** The things we find hard, like long division or chess, feel hard because they're new: our brains didn't evolve to do them. The things we find easy, like spotting a friend across a crowded subway platform or catching a ball, rely on brain systems that evolution has refined over hundreds of millions of years. AI came from the opposite direction: it learns from huge amounts of text and images, but has far less experience of the messy, physical world. That's one reason NeuroAI researchers look to the brain.\n\n**Do:** Click to reveal each point. If time allows, mention that since 2024 labs have shown robots folding laundry, but they're still slower and less reliable than a person."
    },
    {
      "section": "ethics",
      "target": "0:36",
      "layout": "points",
      "heading": "Why ethics matters",
      "points": [
        "AI already helps decide loans, jobs and risk in court",
        "COMPAS wrongly labeled Black defendants high risk nearly twice as often",
        "Even builders often can't explain how an answer was reached",
        "Ethics comes first, not after a system is in use"
      ],
      "art": "scale",
      "notes": "**Say:** AI systems already help make decisions that affect people's lives: who gets a loan, which job applications are shortlisted, how risky someone in the justice system is judged to be. In 2016, an investigation of COMPAS, a tool used in US courts to predict whether a person would commit another crime, found that it wrongly labeled Black defendants as high risk nearly twice as often as white defendants. The company disputed the analysis, but because it didn't publish how its scores were calculated, nobody outside could check. For many modern AI systems, even the people who build them can't fully explain how an answer was reached. That's why ethics is a fundamental part of NeuroAI, not something to think about afterward. Laws are starting to respond: the EU's AI Act requires high-risk AI systems to be understandable enough to interpret, and overseen by humans.\n\n**Do:** Click to reveal each point. Keep the focus on how the system and its data produced unfair results. Don't ask students to share personal experiences of the justice system."
    },
    {
      "section": "ethics",
      "target": "0:38",
      "layout": "widget",
      "widget": "car_revisit_slide.mjs",
      "data": {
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
      },
      "notes": "**Say:** Knowing what you know now, would you still feel the same in a self-driving car? Think back to the face you chose earlier.\n\n**Do:** Give 30 seconds for each student to choose a face again."
    },
    {
      "section": "ethics",
      "target": "0:39",
      "layout": "discuss",
      "questions": [
        "Has your rating changed since the start of the session? Why, or why not?",
        "What would a self-driving car company need to show you before you felt comfortable getting in?"
      ],
      "notes": "**Say:** Let's hear some answers.\n\n**Do:** About 2 minutes. Pairs first, then two or three answers for the class. Follow-up prompts: \"Which part of today changed your mind most?\" and \"Would a person driving be any safer? Why?\""
    },
    {
      "section": "summary",
      "target": "0:41",
      "layout": "points",
      "heading": "Today in four points",
      "points": [
        "Brains predict and fill in gaps: fast, but fooled by illusions",
        "Models turn inputs into outputs, learned from examples",
        "AI leans on pattern matching, so tiny changes can fool it",
        "We can't always see how AI decides, so trust raises ethical questions"
      ],
      "art": "recap",
      "notes": "**Say:** Let's sum up. Your brain predicts what to expect and fills in the gaps, which makes it fast but is also why classic illusions fool you. A model turns inputs into outputs, and in AI it's learned from examples. AI models rely heavily on pattern matching, so adversarial attacks can fool them with high confidence. And because we often can't see how an AI system reached its answer, trusting it with important decisions raises ethical questions. NeuroAI uses what we know about brains to help build AI that is better, safer and more human-aligned.\n\n**Do:** Click to reveal each point. Students can find the full summary on the Session 1 page."
    },
    {
      "section": "summary",
      "target": "0:42",
      "layout": "title",
      "heading": "Next time: From Neurons to Networks",
      "subheading": "How brains and AI store and represent information, and how a network can fill in a complete picture from only part of it.",
      "notes": "**Say:** In the next session, From Neurons to Networks, we'll look at how brains and AI systems store and represent information. You'll see how a network can fill in a complete picture from only part of it, and what happens when the information a system learns from is incomplete or unbalanced.\n\n**Do:** Move on to questions."
    },
    {
      "section": "questions",
      "target": "0:43",
      "layout": "title",
      "heading": "Questions?",
      "subheading": "What surprised you most today?",
      "notes": "**Say:** What questions do you have? Or: what surprised you most today?\n\n**Do:** Use the remaining time for questions. If there are none, ask two or three students what surprised them."
    }
  ]
}
:::

% Widgets and images that the slide deck loads. Listing them here makes MyST publish them so the
% deck can find them; the course stylesheet (_static/course.css) hides this block from learners.
% When a slide uses a different widget or image, update this list too.
::::{div}
:class: widget-images
![](images/everyday_models.svg)
![](images/muller_lyer.svg)
![](images/ebbinghaus.svg)
![](images/tesla_tape_sign.svg)
[title_slide.mjs](widgets/title_slide.mjs)
[central_park_slide.mjs](widgets/central_park_slide.mjs)
[music_slide.mjs](widgets/music_slide.mjs)
[car_slide.mjs](widgets/car_slide.mjs)
[recommender_slide.mjs](widgets/recommender_slide.mjs)
[brain_slide.mjs](widgets/brain_slide.mjs)
[ambiguous_figures_slide.mjs](widgets/ambiguous_figures_slide.mjs)
[illusion_change_slide.mjs](widgets/illusion_change_slide.mjs)
[adversarial_pixels_slide.mjs](widgets/adversarial_pixels_slide.mjs)
[adversarial_examples_slide.mjs](widgets/adversarial_examples_slide.mjs)
[moravec_slide.mjs](widgets/moravec_slide.mjs)
[car_revisit_slide.mjs](widgets/car_revisit_slide.mjs)
::::
