---
title: "Teacher Version (Slides)"
---

# Teacher Version (Slides)

This is a presenter version of Session 2 for a 45-minute lesson. It follows the same order as the student version, with fewer words on screen and more room for discussion.

**How to use it:** click the slides, or use the arrow keys, to move forward and back. Press the full-screen button (or **F**) to present full-screen, and **Esc** to leave full-screen. Press **N** to show or hide the speaker notes, which include a script you can follow or adapt. The timing guide under the slides shows roughly where you should be in the lesson.

**Slides with steps:** some slides have small dots in their bottom-right corner, one for each step. **Next** and the arrow keys go through every step before moving on to the next slide, so nothing gets skipped.

:::{anywidget} ./widgets/session_slides.mjs
{
  "deck_title": "Session 2: From Neurons to Networks",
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
  "open_activity_label": "Open this activity on the Session 2 page",
  "sections": [
    {
      "id": "welcome",
      "name": "Welcome and goals",
      "start": "0:00",
      "minutes": 3
    },
    {
      "id": "picture",
      "name": "Do you need the whole picture?",
      "start": "0:03",
      "minutes": 7
    },
    {
      "id": "concepts",
      "name": "Concept cells",
      "start": "0:10",
      "minutes": 7
    },
    {
      "id": "together",
      "name": "Putting the two ideas together",
      "start": "0:17",
      "minutes": 3
    },
    {
      "id": "hopfield",
      "name": "Hopfield networks",
      "start": "0:20",
      "minutes": 10
    },
    {
      "id": "blank",
      "name": "Fill in the blank",
      "start": "0:30",
      "minutes": 2
    },
    {
      "id": "dense",
      "name": "Dense and sparse",
      "start": "0:32",
      "minutes": 3
    },
    {
      "id": "ethics",
      "name": "Ethics: filling in the gaps",
      "start": "0:35",
      "minutes": 7
    },
    {
      "id": "recap",
      "name": "Recap and what's next",
      "start": "0:42",
      "minutes": 2
    },
    {
      "id": "questions",
      "name": "Questions (spare time)",
      "start": "0:44",
      "minutes": 1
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
        "session_label": "SESSION 2",
        "session_title": "From Neurons to Networks",
        "session_highlights": [
          "Neurons",
          "Networks"
        ],
        "goals_heading": "Learning Goals",
        "goals": [
          "Explain how brains and AI systems store information as patterns.",
          "Describe how a network can recognize a whole picture from just part of it.",
          "Compare dense and sparse ways of representing ideas."
        ]
      },
      "notes": "**Say:** Welcome back. Last time, we saw how differently brains and machines can behave. Today we go a layer deeper, and look inside both: at single neurons, and at networks of them. Here are our three goals.\n\n**Do:** Click through the title to the learning goals and read them aloud."
    },
    {
      "section": "welcome",
      "target": "0:02",
      "layout": "points",
      "heading": "Today's plan",
      "points": [
        "Do you need to see the whole picture?",
        "Neurons that stand for ideas",
        "A network that fills in the gaps",
        "When filling in the gaps goes wrong"
      ],
      "art": "recap",
      "notes": "**Say:** We'll start with a puzzle about how much of a picture you really need to see. Then we'll meet neurons that seem to stand for whole ideas, and a simple network that can fill in a damaged memory. We'll finish by asking what happens when an AI system fills in the gaps unfairly.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "picture",
      "target": "0:03",
      "layout": "title",
      "heading": "Do you need to see the whole picture?",
      "subheading": "Nine images, each partly covered up. How many can you name?",
      "notes": "**Say:** Do you need to see an entire picture to know what it is? Let's find out.\n\n**Do:** Move straight on."
    },
    {
      "section": "picture",
      "target": "0:03",
      "layout": "widget",
      "widget": "occlusion_grid.mjs",
      "data": {
        "heading": "What are these?",
        "tab_puzzle": "Puzzle",
        "tab_solutions": "Solutions",
        "reveal_hint": "Click a tile to reveal it",
        "reset_label": "Cover them up again",
        "tiles": [
          {
            "image": "images/hook/apple_logo.svg",
            "label": "Apple",
            "alt": "A logo, partly covered",
            "visible": 55,
            "mask": "right",
            "fit": "contain"
          },
          {
            "image": "images/hook/stop_sign.svg",
            "label": "Stop sign",
            "alt": "A street sign, partly covered",
            "visible": 50,
            "mask": "blocks",
            "seed": 2,
            "fit": "contain"
          },
          {
            "image": "images/hook/empire_state.jpg",
            "label": "Empire State Building",
            "alt": "A New York landmark, partly covered",
            "visible": 45,
            "mask": "top"
          },
          {
            "image": "images/hook/app_icon.svg",
            "label": "TikTok",
            "alt": "A logo, partly covered",
            "visible": 60,
            "mask": "left",
            "fit": "contain"
          },
          {
            "image": "images/hook/brooklyn_bridge.jpg",
            "label": "Brooklyn Bridge",
            "alt": "A New York landmark, partly covered",
            "visible": 30,
            "mask": "blocks",
            "seed": 5
          },
          {
            "image": "images/hook/nike_logo.svg",
            "label": "Nike",
            "alt": "A logo, partly covered",
            "visible": 50,
            "mask": "bottom",
            "fit": "contain"
          },
          {
            "image": "images/hook/subway_bullet.svg",
            "label": "Subway sign (S train)",
            "alt": "A street sign, partly covered",
            "visible": 45,
            "mask": "blocks",
            "seed": 7,
            "fit": "contain"
          },
          {
            "image": "images/hook/mcdonalds_logo.svg",
            "label": "McDonald's",
            "alt": "A logo, partly covered",
            "visible": 30,
            "mask": "left",
            "fit": "contain"
          },
          {
            "image": "images/hook/statue_liberty.jpg",
            "label": "Statue of Liberty",
            "alt": "A New York landmark, partly covered",
            "visible": 20,
            "mask": "blocks",
            "seed": 9
          }
        ]
      },
      "notes": "**Say:** Here are nine images: logos, street signs and New York landmarks. Each one has been partly covered up. How many can you name?\n\n**Do:** Let students call out or write their guesses before you reveal each tile. Then switch to Solutions. Ask which tiles were hardest and why. Expect the most-hidden tiles to be hardest, but some will still be recognized: a strongly stored image needs very little input."
    },
    {
      "section": "picture",
      "target": "0:06",
      "layout": "points",
      "heading": "Your brain filled in the gaps",
      "highlight": [
        "representation",
        "pattern completion"
      ],
      "points": [
        "The part you saw matched a stored pattern",
        "That stored pattern is a representation",
        "Once it switched on, your brain filled in the rest",
        "This is called pattern completion"
      ],
      "art": "pattern",
      "notes": "**Say:** You probably named most of them, even though you only saw part of each image. When you look at something, your brain doesn't wait for the whole picture. The part you could see matched a representation: a pattern stored in your brain from all the times you've seen that logo, sign or landmark before. Once that pattern was switched on, your brain could fill in the rest. Many people can even picture the missing part in their mind. This is called pattern completion: recognizing a whole thing from just a piece of it.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "picture",
      "target": "0:08",
      "layout": "points",
      "heading": "Filling in takes extra time",
      "points": [
        "People recognized objects with less than 15% visible",
        "Interrupted straight afterward, recognition mostly broke down",
        "Signals loop back and forth until the pattern settles",
        "AI models did better with connections that looped back"
      ],
      "art": "brain",
      "notes": "**Say:** In a 2018 study, scientists showed people pictures of objects with most of the object hidden. People could still recognize objects when less than 15% was visible. But if a second image was flashed straight afterward, interrupting the brain, recognition mostly broke down. This suggests that filling in the gaps takes extra processing: signals loop back and forth in the brain until the pattern settles. Standard AI vision models struggled with the same images, and did much better when the researchers added connections that looped back. We'll come back to that idea later.\n\n**Do:** Click to reveal each point. If short of time, skip this slide."
    },
    {
      "section": "picture",
      "target": "0:09",
      "layout": "points",
      "heading": "Brain fact: aphantasia",
      "highlight": [
        "aphantasia"
      ],
      "points": [
        "Some people recognize the images without picturing the missing part",
        "They can't form pictures in their head on purpose",
        "Named in 2015, it affects about 1 in 100 people",
        "It's simply a different way that brains work"
      ],
      "art": "brain",
      "notes": "**Say:** Some people recognize the covered-up images just as well as everyone else, but they don't \"see\" the missing part in their mind at all. This is called aphantasia. Scientists named it in 2015, and a large international study found it in about 1 in 100 people. Many people only discover it when they realize other people really do \"see\" things in their mind's eye. If this sounds familiar, you might have aphantasia. It's simply a different way that brains work.\n\n**Do:** Keep it light and non-diagnostic. Some students may realize for the first time that they don't form mental images. Present it as normal variation, not a problem."
    },
    {
      "section": "concepts",
      "target": "0:10",
      "layout": "title",
      "heading": "One neuron, one idea?",
      "subheading": "So far: memories as patterns spread across many neurons",
      "notes": "**Say:** So far, we've described memories as patterns spread across many neurons. But in 2005, scientists found something that seemed to suggest the opposite.\n\n**Do:** Move straight on."
    },
    {
      "section": "concepts",
      "target": "0:11",
      "layout": "widget",
      "widget": "concept_cells.mjs",
      "data": {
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
              {
                "slot": "Photo: Jennifer Aniston (1)",
                "fires": true,
                "image": "images/aniston_1.jpg",
                "alt": "A photo of Jennifer Aniston"
              },
              {
                "slot": "Photo: Jennifer Aniston (2)",
                "fires": true,
                "image": "images/aniston_2.jpg",
                "alt": "Another photo of Jennifer Aniston"
              },
              {
                "slot": "Photo: another actor",
                "fires": false,
                "image": "images/will_smith.jpg",
                "alt": "A photo of the actor Will Smith"
              },
              {
                "slot": "Photo: a landmark",
                "fires": false,
                "image": "images/statue_liberty.jpg",
                "alt": "A photo of the Statue of Liberty"
              }
            ]
          },
          {
            "caption": "But when Jennifer Aniston appeared in a photo together with Brad Pitt, the neuron stayed quiet.",
            "neuron": "\"Jennifer Aniston\" neuron",
            "cards": [
              {
                "slot": "Photo: Jennifer Aniston",
                "fires": true,
                "image": "images/aniston_3.jpg",
                "alt": "A photo of Jennifer Aniston"
              },
              {
                "slot": "Photo: Jennifer Aniston with Brad Pitt",
                "fires": false,
                "image": "images/aniston_pitt.webp",
                "alt": "A photo of Jennifer Aniston with Brad Pitt"
              }
            ]
          },
          {
            "caption": "In another patient, a neuron fired for photos of the actor Halle Berry, for a drawing of her, for photos of her dressed as Catwoman with her face partly hidden, and even for the letters of her name.",
            "neuron": "\"Halle Berry\" neuron",
            "cards": [
              {
                "slot": "Photo: Halle Berry",
                "fires": true,
                "image": "images/halle_berry.jpg",
                "alt": "A photo of Halle Berry"
              },
              {
                "slot": "Drawing: Halle Berry",
                "fires": true,
                "image": "images/halle_berry_drawing.jpg",
                "alt": "A drawing of Halle Berry"
              },
              {
                "slot": "Photo: Halle Berry as Catwoman",
                "fires": true,
                "image": "images/halle_berry_catwoman.png",
                "alt": "A photo of Halle Berry as Catwoman"
              },
              {
                "slot": "Text: HALLE BERRY",
                "fires": true,
                "text": true
              }
            ]
          },
          {
            "caption": "A later study went further. One neuron fired for pictures of the TV host Oprah Winfrey, for her name written on a screen, and for a computer voice saying \"Oprah\".",
            "neuron": "\"Oprah Winfrey\" neuron",
            "cards": [
              {
                "slot": "Photo: Oprah Winfrey",
                "fires": true,
                "image": "images/oprah_1.jpg",
                "alt": "A photo of Oprah Winfrey"
              },
              {
                "slot": "Text: OPRAH WINFREY",
                "fires": true,
                "text": true
              },
              {
                "slot": "Sound: \"Oprah\"",
                "fires": true,
                "sound": true
              }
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
      },
      "notes": "**Say:** Some people with epilepsy have tiny electrodes placed in their brains before surgery, so doctors can find where seizures start. With their permission, scientists used these electrodes to listen to single neurons while the patients looked at pictures. One neuron fired for many different photos of Jennifer Aniston, and stayed quiet for other people, animals and places. Another fired for Halle Berry: her photos, a drawing of her, her dressed as Catwoman, and even the letters of her name.\n\n**Do:** Click through the steps. Before each reveal, ask: \"Will the neuron fire for this one?\" For background if asked: the Halle Berry neuron was recorded in the right anterior hippocampus, the Jennifer Aniston neuron in the left posterior hippocampus. The patients had drug-resistant epilepsy and electrodes implanted for clinical reasons."
    },
    {
      "section": "concepts",
      "target": "0:15",
      "layout": "points",
      "heading": "Concept cells",
      "highlight": [
        "Concept cells"
      ],
      "points": [
        "They respond to the idea of a person, not one picture",
        "A photo, a drawing, a name or a voice",
        "Scientists heard only a handful of neurons out of billions",
        "More likely: a small team of neurons for each idea"
      ],
      "art": "brain",
      "notes": "**Say:** These neurons don't respond to one particular picture. They respond to the idea of a person, however it reaches the brain. Scientists call them concept cells. But there's an important catch: the scientists could only listen to a handful of neurons out of billions. They don't think one neuron holds a whole idea on its own. More likely, each idea is linked to a small team of neurons, and they happened to catch one member of the team.\n\n**Do:** Click to reveal each point. If students are curious, mention the \"grandmother cell\" debate from the student version."
    },
    {
      "section": "together",
      "target": "0:17",
      "layout": "image",
      "heading": "Putting the two ideas together",
      "image": "images/visual_to_hippocampus.svg",
      "alt": "Two side views of a cartoon brain. Left: a pair of eyes, with arrows running along the base of the brain to the visual areas at the back, which are shaded blue and dotted with many active neurons. Right: the same brain drawn as if see-through, with the hippocampus marked as a curved yellow shape deep inside. An arrow runs from the visual areas to the hippocampus, a small group of neurons on it is lit up, and icons of a person, a place and a logo show what that group can stand for.",
      "caption": "Many neurons in the visual areas handle the small pieces of what you see. Further along, a small group of neurons in the hippocampus stands for the idea itself.",
      "notes": "**Say:** So which is it: are memories spread across many neurons, or does one neuron stand for one idea? The answer is probably both, working at different stages. When you first see something, your brain breaks it into lots of small pieces, such as edges, colors and shapes, handled by many neurons in the visual areas at the back of your brain. Further along, in areas like the hippocampus, those patterns link up to a much smaller group of neurons that stand for the idea itself: a person, a place or a logo.\n\n**Do:** Point to the two stages on the picture."
    },
    {
      "section": "together",
      "target": "0:19",
      "layout": "points",
      "heading": "A sparse code",
      "highlight": [
        "sparse"
      ],
      "points": [
        "Not one neuron per idea",
        "Not every neuron for every idea",
        "A small team of neurons for each one",
        "A slice of a landmark can switch on its whole concept"
      ],
      "art": "compare",
      "notes": "**Say:** That small group responds however you meet the idea: a photo, a drawing or a name. So when you saw just a slice of a landmark, the pieces you could see were enough to switch on its concept, and the concept helped your brain fill in the rest. Scientists call this kind of code sparse. It isn't one neuron per idea, and it isn't every neuron for every idea. It's a small team of neurons for each one.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "hopfield",
      "target": "0:20",
      "layout": "title",
      "heading": "How could a network fill in the gaps?",
      "subheading": "The Hopfield network, 1982",
      "notes": "**Say:** Scientists have been building simple computer models of pattern completion since the 1980s. One of the best known is the Hopfield network, invented by the physicist John Hopfield in 1982. In 2024, he shared the Nobel Prize in Physics for this kind of work. You don't need any background in AI to understand it: it's just a grid of squares that can be on or off, and connections between them.\n\n**Do:** Move straight on."
    },
    {
      "section": "hopfield",
      "target": "0:21",
      "layout": "widget",
      "widget": "hopfield_explainer.mjs",
      "data": {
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
          {
            "show": "grid",
            "caption": "A memory starts as a pattern. Here, it's a smiley face made of 64 squares. Each square is a unit that is either on (dark) or off (light)."
          },
          {
            "show": "connections",
            "caption": "Every unit is connected to every other unit. We've drawn just a few of the connections here, or the picture would be a solid tangle of lines."
          },
          {
            "show": "store",
            "caption": "To store the smiley, the network looks at every pair of units. If two units are both on, or both off, their connection gets stronger: they agree. If one is on and the other is off, their connection becomes negative: they disagree. Neuroscientists sum this up as \"neurons that fire together, wire together.\""
          },
          {
            "show": "damage",
            "caption": "Now we damage the memory by flipping some squares at random. This is like seeing only part of a picture, or a blurry version of it."
          },
          {
            "show": "recall",
            "caption": "To recall, each unit asks its connections for a vote: should I be on or off? It goes with the majority. One unit at a time, the squares flip until the network settles."
          },
          {
            "show": "settled",
            "caption": "The network has filled in the gaps and recovered the smiley. No single unit stored the memory. It lives in the pattern of connections."
          },
          {
            "show": "landscape",
            "caption": "Here's another way to picture it. Each stored memory is like a valley in a landscape. A damaged pattern is like a ball dropped on a hillside: it rolls down into the nearest valley."
          },
          {
            "show": "overload",
            "caption": "But there's a limit. Store too many memories, or memories that look too alike, and the valleys start to merge. Then the ball can roll into the wrong valley, or into a blend of two memories that was never stored."
          }
        ]
      },
      "notes": "**Say:** A memory starts as a pattern: here, a smiley made of 64 squares. Every square is connected to every other. To store it, squares that agree get a stronger connection: neurons that fire together, wire together. Then we damage the memory, and each square takes a vote from its connections until the network settles. The memory doesn't live in any one square. It lives in the pattern of connections.\n\n**Do:** Click through all the steps. On the landscape step, describe the ball rolling into the nearest valley. Pause on the last step: too many, or too similar, memories make the valleys merge."
    },
    {
      "section": "hopfield",
      "target": "0:25",
      "layout": "widget",
      "widget": "hopfield_playground.mjs",
      "data": {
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
        "default_stored": [
          "Smiley",
          "Heart",
          "House"
        ],
        "default_noise": 0,
        "icons": [
          {
            "name": "Smiley",
            "pixels": [
              "..####..",
              ".#....#.",
              "#.#..#.#",
              "#......#",
              "#.#..#.#",
              "#..##..#",
              ".#....#.",
              "..####.."
            ]
          },
          {
            "name": "Frowny",
            "pixels": [
              "..####..",
              ".#....#.",
              "#.#..#.#",
              "#......#",
              "#..##..#",
              "#.#..#.#",
              ".#....#.",
              "..####.."
            ]
          },
          {
            "name": "Heart",
            "pixels": [
              "........",
              ".##..##.",
              "########",
              "########",
              ".######.",
              "..####..",
              "...##...",
              "........"
            ]
          },
          {
            "name": "House",
            "pixels": [
              "...##...",
              "..####..",
              ".######.",
              "########",
              ".#....#.",
              ".#.##.#.",
              ".#.##.#.",
              ".######."
            ]
          },
          {
            "name": "Arrow",
            "pixels": [
              "...#....",
              "..##....",
              ".#######",
              "########",
              ".#######",
              "..##....",
              "...#....",
              "........"
            ]
          },
          {
            "name": "Tree",
            "pixels": [
              "...##...",
              "..####..",
              ".######.",
              "..####..",
              ".######.",
              "########",
              "...##...",
              "...##..."
            ]
          }
        ]
      },
      "notes": "**Say:** Now it's your turn. Pick which pictures the network should remember, damage one, and see if it can recall it. Then try adding more pictures, or pictures that look alike.\n\n**Do:** Let students explore for 3 to 4 minutes, or drive it with the class calling out choices. Prompts: what happens with 20% damage versus 45%? What happens if you store Smiley and Frowny together? What happens if you store all six? Expect failures with similar pictures and with many pictures: that is the point."
    },
    {
      "section": "hopfield",
      "target": "0:29",
      "layout": "points",
      "heading": "What the playground shows",
      "points": [
        "Memories are stored in the connections",
        "To recall, units vote until the network settles",
        "Too many, or too similar, memories make valleys merge",
        "Then it recalls the wrong memory, or a blend"
      ],
      "art": "compare",
      "notes": "**Say:** Let's sum up what you saw. The network stores memories in its connections, and recalls them by letting the units vote until they settle, like a ball rolling into the nearest valley. Store too many memories, or memories that look too alike, and the valleys merge. Then it can recall the wrong memory, or a blend of two memories that was never stored.\n\n**Do:** Click to reveal each point. Students who want the math can open \"Go deeper: the math behind the votes\" in the student version."
    },
    {
      "section": "blank",
      "target": "0:30",
      "layout": "points",
      "heading": "Fill in the blank: how modern AI learns",
      "points": [
        "Shown text or images with pieces hidden",
        "Practices guessing what's missing",
        "A language model predicts the next word, billions of times",
        "It builds its own representations along the way"
      ],
      "art": "io",
      "notes": "**Say:** Filling in gaps isn't just something brains do. It's also how many of today's AI systems learn. Instead of being told the right answer by a person, a model is shown text or images with pieces hidden, and it practices guessing what's missing. A chatbot's language model learns by predicting the next word in billions of sentences. Some image models learn by hiding most of a picture and guessing the rest. After enough practice, the model has built up its own representations of words, objects and ideas.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "blank",
      "target": "0:30",
      "layout": "image",
      "heading": "Filling in pictures: patches",
      "image": "images/fill_in/patches.svg",
      "alt": "A cartoon house in the sunshine is cut into a 4 by 4 grid of patches. The patches are lined up in a row. Most of them are hidden, and a model rebuilds the whole picture.",
      "caption": "The picture is cut into patches and lined up for the model. Most patches are hidden, and the model learns to rebuild them.",
      "notes": "**Say:** Some image models cut a picture into a grid of small squares called patches. During training, they hide most of the patches, up to three-quarters of them, and learn to rebuild the missing ones. Researchers found this works well even when most of the picture is hidden.\n\n**Do:** Walk through the four stages from left to right. Ask: \"How could a model work out what belongs in a hidden patch?\""
    },
    {
      "section": "blank",
      "target": "0:31",
      "layout": "image",
      "heading": "Filling in pictures: diffusion",
      "image": "images/fill_in/diffusion.svg",
      "alt": "Top row: a cartoon house is covered in more and more static until only static is left. Bottom row: starting from pure static, a model removes the static step by step until a new house picture appears.",
      "caption": "Top: during training, static is added a bit at a time. Bottom: to create a new picture, the model starts from static and removes it step by step.",
      "notes": "**Say:** Many AI image generators use a method called diffusion. During training, a picture is covered in random static, a bit at a time, until nothing of the original is left. The model learns to undo one small step of static at a time. To create a brand-new picture, it starts from pure static and removes it step by step. It's like filling in the blanks, where the blank is the whole picture.\n\n**Do:** Point to the top row first, then the bottom row. Point out that the new house has a different door: the model made a new picture, not a copy of one it had seen."
    },
    {
      "section": "blank",
      "target": "0:31",
      "layout": "image",
      "heading": "Filling in words",
      "image": "images/fill_in/language.svg",
      "alt": "Three rows. Top: the sentence \"The dog chased the ball across the park.\" Middle: the same sentence with three words hidden behind question marks. Bottom: a model fills in the missing words: dog, ball and park.",
      "caption": "Some language models learn by filling in hidden words. Chatbots practice a similar task: predicting the next word.",
      "notes": "**Say:** Language models learn the same way. They are shown real text with some words hidden, and they practice predicting what goes in each gap. The models behind chatbots practice a very similar task: predicting the next word. After billions of guesses, a model has built up its own representations of words and ideas.\n\n**Do:** Cover the bottom row, or ask students not to look at it, and have the class fill in the three gaps in the middle row first. Most will get them right, for the same reason the model does: they have seen sentences like this many times."
    },
    {
      "section": "dense",
      "target": "0:32",
      "layout": "points",
      "heading": "Spread out, or a small team?",
      "highlight": [
        "dense",
        "sparse"
      ],
      "points": [
        "Hopfield network: every memory across every unit (dense)",
        "Concept cells: a small team for each idea (sparse)",
        "Real brains probably use both",
        "AI too: dense neurons, but sparse features inside"
      ],
      "art": "compare",
      "notes": "**Say:** We've now seen two ways to store a memory. In a Hopfield network, every memory is spread across every unit: a dense code. Concept cells suggest a small team of neurons for each idea: a sparse code. Real brains probably use both. Interestingly, a part of the hippocampus called CA3 is packed with looping connections, a bit like a Hopfield network. AI shows both at once too. Each artificial neuron in a large model is involved in lots of unrelated things, but researchers have found ways to pull out sparse features: patterns across many neurons that stand for a single concept.\n\n**Do:** Click to reveal each point."
    },
    {
      "section": "dense",
      "target": "0:34",
      "layout": "points",
      "heading": "An AI concept cell?",
      "points": [
        "2024: a feature inside Claude for the Golden Gate Bridge",
        "It responded to text and pictures, in many languages",
        "Turned up, the AI couldn't stop talking about the bridge",
        "Find out more in the Bonus Material"
      ],
      "art": "pattern",
      "notes": "**Say:** In 2024, researchers at the AI company Anthropic found a feature inside their AI model, Claude, that responded to the Golden Gate Bridge, in text and in pictures, in many languages. When they turned that feature up, the AI couldn't stop talking about the bridge. You can find out what happened in the Bonus Material.\n\n**Do:** Click to reveal each point. Point students to the Bonus Material page for homework or extension."
    },
    {
      "section": "ethics",
      "target": "0:35",
      "layout": "title",
      "heading": "Ethics: when filling in the gaps goes wrong",
      "subheading": "Before we start: this section discusses racial bias in AI systems, including systems used by police.",
      "notes": "**Say:** Before we start: this section discusses racial bias in AI systems, including systems used by police.\n\n**Do:** Read the heads-up aloud. Keep the focus on how data and systems produce unfair outcomes, not on any group of people. Don't ask students to share personal experiences of police contact."
    },
    {
      "section": "ethics",
      "target": "0:36",
      "layout": "image",
      "heading": "PULSE, 2020",
      "image": "images/obama_pulse.png",
      "alt": "A pixelated photo of Barack Obama next to the face PULSE generated from it, a white man.",
      "caption": "Left: a pixelated photo of Barack Obama. Right: the face PULSE generated from it.",
      "notes": "**Say:** In 2020, researchers released an AI tool called PULSE that could turn a blurry, pixelated photo of a face into a sharp, detailed one. When people gave it a pixelated photo of Barack Obama, it produced the face of a white man. PULSE didn't actually sharpen the photo. It searched through faces it had learned to generate for one that, when blurred, matched the input. It filled in the gaps, and it could only fill them in with the kinds of faces it had learned from. Its creators said the bias was most likely inherited from the photos used to train it.\n\n**Do:** Let the picture sink in before explaining."
    },
    {
      "section": "ethics",
      "target": "0:37",
      "layout": "points",
      "heading": "How memory leads to bias",
      "points": [
        "An AI can only fill in gaps using the examples it learned from",
        "Too few photos of a group: it fills in with the faces it saw most",
        "Too many photos of a group in a database: more wrong matches",
        "Either way, the data shapes whose faces it gets wrong"
      ],
      "art": "scale",
      "notes": "**Say:** Everything we've learned today helps explain how this happens. An AI system can only fill in gaps using the examples it learned from. Given a blurry face, it looks for the stored faces that fit best. If a group of people is rare in its training data, it has learned very little about their faces, so it fills in the gaps with the kinds of faces it saw most often. That's what happened with PULSE. The opposite problem happens too: police face recognition often searches databases of mug shots, and Black Americans appear in these databases more often than their share of the population would suggest. More photos of a group means more chances of a wrong match, and face recognition has also been found to be less accurate for Black faces. People have been wrongly arrested as a result.\n\n**Do:** Click to reveal each point. If the class used the Hopfield playground, link back to it: a network can only recall the pictures it stored, so a damaged picture it never stored gets turned into one it did."
    },
    {
      "section": "ethics",
      "target": "0:39",
      "layout": "points",
      "heading": "Two things to be clear about",
      "points": [
        "Mug shot databases reflect who gets arrested",
        "Not who commits crimes",
        "These systems don't work exactly like a Hopfield network",
        "Same principle: they fill gaps from what they stored"
      ],
      "art": "scale",
      "notes": "**Say:** It's important to be clear: being over-represented in a mug shot database reflects who gets arrested, not who commits crimes. And PULSE and police face recognition don't work exactly like a Hopfield network. But they share the same principle: a system can only fill in the gaps using what it has already stored.\n\n**Do:** Click to reveal each point. If students ask, over-representation comes from differences in arrest rates, which reflect policing patterns."
    },
    {
      "section": "ethics",
      "target": "0:40",
      "layout": "discuss",
      "questions": [
        "Who should check that AI training data is fair: builders, buyers or someone else?",
        "If face recognition is right 99% of the time, should police use it?",
        "What other system might fill in gaps unfairly because of what it learned from?"
      ],
      "notes": "**Say:** Choose one question. You can answer out loud or in writing.\n\n**Do:** About 2 minutes. Pairs first, then two or three answers for the class. Students can write instead of speaking. If discussion becomes personal or heated, bring it back to the system: \"What in the data or design caused this?\" Follow-up prompt for the 99% question: \"How many people would be wrongly matched if it searched a million faces?\""
    },
    {
      "section": "recap",
      "target": "0:42",
      "layout": "widget",
      "widget": "recap_slides.mjs",
      "data": {
        "eyebrow": "SESSION 2 · RECAP",
        "next_label": "Next",
        "back_label": "Back",
        "slides": [
          {
            "title": "Pattern completion",
            "body": "Your brain can recognize a whole image from just a piece of it, by matching the piece to a stored representation."
          },
          {
            "title": "Concept cells",
            "body": "Some neurons respond to an idea, like a person, however it reaches the brain: a photo, a drawing, a name or a voice. Each idea is probably linked to a small team of neurons."
          },
          {
            "title": "Dense and sparse",
            "body": "Memories can be spread across many units (dense) or held by a small team (sparse). Brains, and AI models, seem to use both."
          },
          {
            "title": "Hopfield networks",
            "body": "Store memories in connections. Recall by letting the units vote until they settle, like a ball rolling into the nearest valley."
          },
          {
            "title": "Fill in the blank",
            "body": "Many modern AI systems learn by guessing what's missing from text and images."
          },
          {
            "title": "Bias",
            "body": "A system can only fill in the gaps using what it has already stored. If its data is unbalanced, its guesses will be too."
          }
        ]
      },
      "notes": "**Say:** Let's recap the six big ideas from today: pattern completion, concept cells, dense and sparse codes, Hopfield networks, filling in the blank, and how all of this can lead to bias.\n\n**Do:** Click through the recap, reading each title. Ask one student to explain one card in their own words."
    },
    {
      "section": "recap",
      "target": "0:43",
      "layout": "title",
      "heading": "So what's actually true?",
      "subheading": "Session 1 showed how differently brains and machines work. Session 2 showed how similar they can be.",
      "notes": "**Say:** Today, brains and machines did some strikingly similar things. Both can recognize a whole pattern from a small piece of it, and both can store memories in the connections between many units. But a similar result doesn't mean the same process is behind it. A calculator and a person can both work out 12 × 12, yet they get there in completely different ways. So here's a question to keep in mind: if Session 1 showed us that brains and machines work so differently, and Session 2 showed us how similar they can be, then what's actually true? We'll dig into this through the rest of the course.\n\n**Do:** Leave the question on screen while students think."
    },
    {
      "section": "questions",
      "target": "0:44",
      "layout": "title",
      "heading": "Questions?",
      "subheading": "What surprised you most today?",
      "notes": "**Say:** What questions do you have? Or: what surprised you most today?\n\n**Do:** Use the remaining time for questions."
    }
  ]
}
:::

% Widgets and images that the slide deck loads. Listing them here makes MyST publish them so the
% deck can find them; the course stylesheet (_static/course.css) hides this block from learners.
% When a slide uses a different widget or image, update this list too.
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
![](images/visual_to_hippocampus.svg)
![](images/fill_in/patches.svg)
![](images/fill_in/diffusion.svg)
![](images/fill_in/language.svg)
![](images/obama_pulse.png)
[session_slides.mjs](widgets/session_slides.mjs)
[title_slide.mjs](widgets/title_slide.mjs)
[occlusion_grid.mjs](widgets/occlusion_grid.mjs)
[concept_cells.mjs](widgets/concept_cells.mjs)
[hopfield_explainer.mjs](widgets/hopfield_explainer.mjs)
[hopfield_playground.mjs](widgets/hopfield_playground.mjs)
[recap_slides.mjs](widgets/recap_slides.mjs)
::::
